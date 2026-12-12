import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import { SYSTEM_BLUEPRINTS } from '../data/portfolioData';

function getNodeCenter(node) {
  return {
    cx: node.x + node.w / 2,
    cy: node.y + node.h / 2,
  };
}

export function ArchitectureBlueprint({
  initialBlueprintId = 'codesystem',
  allowSwitching = true,
  onInspectProject,
}) {
  const [activeId, setActiveId] = useState(initialBlueprintId);

  const blueprint =
    SYSTEM_BLUEPRINTS.find((b) => b.id === activeId) ?? SYSTEM_BLUEPRINTS[0];

  const [selectedNodeByBlueprint, setSelectedNodeByBlueprint] = useState({
    codesystem: 'spring',
    infoquest: 'dynamo',
    'bank-portfolio': 'procs',
  });

  const activeNodeId =
    selectedNodeByBlueprint[blueprint.id] ?? blueprint.nodes[0].id;
  const activeNode =
    blueprint.nodes.find((n) => n.id === activeNodeId) ?? blueprint.nodes[0];

  const handleSelectNode = (nodeId) => {
    setSelectedNodeByBlueprint((prev) => ({
      ...prev,
      [blueprint.id]: nodeId,
    }));
  };

  return (
    <div
      data-testid="architecture-blueprint"
      className="flex h-full flex-col justify-between rounded-[28px] border border-[#E5E5EA] bg-white p-6 shadow-[0_16px_40px_-28px_rgba(0,0,0,0.12)] sm:p-8"
    >
      {/* Blueprint Header & Switcher */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <p className="text-xs font-medium text-[#6E6E73]">
            Interactive System Schematic
          </p>
          <h3 className="mt-0.5 font-display text-2xl font-semibold tracking-[-0.02em] text-[#1D1D1F] whitespace-nowrap">
            {blueprint.title}
          </h3>
        </div>

        {allowSwitching && (
          <div
            role="tablist"
            aria-label="System architecture selector"
            className="inline-flex shrink-0 self-start rounded-full bg-[#F5F5F7] p-1"
          >
            {SYSTEM_BLUEPRINTS.map((item) => {
              const isSelected = item.id === blueprint.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveId(item.id)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#0071E3] ${
                    isSelected
                      ? 'bg-white text-[#1D1D1F] shadow-sm font-semibold'
                      : 'text-[#515154] hover:text-[#1D1D1F]'
                  }`}
                >
                  {item.shortName}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Crisp Daylight SVG Architectural Canvas */}
      <div className="my-5 overflow-hidden rounded-[20px] border border-[#E5E5EA] bg-[#FAFAFC] p-3">
        <svg
          viewBox="0 0 564 236"
          role="img"
          aria-label={`Architecture diagram for ${blueprint.title}`}
          className="h-auto w-full select-none"
        >
          <defs>
            <pattern
              id={`grid-${blueprint.id}`}
              width="20"
              height="20"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 20 0 L 0 0 0 20"
                fill="none"
                stroke="#ECEEF2"
                strokeWidth="0.8"
              />
            </pattern>
            <marker
              id={`arrow-${blueprint.id}`}
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#AEAEB2" />
            </marker>
            <marker
              id={`arrow-active-${blueprint.id}`}
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#0071E3" />
            </marker>
          </defs>

          <rect
            width="564"
            height="236"
            fill={`url(#grid-${blueprint.id})`}
            rx="10"
          />

          {/* Connection Edges */}
          {blueprint.edges.map((edge) => {
            const source = blueprint.nodes.find((n) => n.id === edge.from);
            const target = blueprint.nodes.find((n) => n.id === edge.to);
            if (!source || !target) return null;

            const s = getNodeCenter(source);
            const t = getNodeCenter(target);
            const isConnectedToActive =
              edge.from === activeNode.id || edge.to === activeNode.id;

            const startX =
              s.cx < t.cx ? source.x + source.w : s.cx > t.cx ? source.x : s.cx;
            const startY =
              Math.abs(s.cx - t.cx) < 10
                ? s.cy < t.cy
                  ? source.y + source.h
                  : source.y
                : s.cy;
            const endX =
              s.cx < t.cx ? target.x - 4 : s.cx > t.cx ? target.x + target.w + 4 : t.cx;
            const endY =
              Math.abs(s.cx - t.cx) < 10
                ? s.cy < t.cy
                  ? target.y - 4
                  : target.y + target.h + 4
                : t.cy;

            const midX = (startX + endX) / 2;
            const midY = (startY + endY) / 2;

            return (
              <g key={`${edge.from}-${edge.to}`}>
                <line
                  x1={startX}
                  y1={startY}
                  x2={endX}
                  y2={endY}
                  stroke={isConnectedToActive ? '#0071E3' : '#C7C7CC'}
                  strokeWidth={isConnectedToActive ? 1.85 : 1.25}
                  strokeDasharray={isConnectedToActive ? undefined : '4 3'}
                  markerEnd={
                    isConnectedToActive
                      ? `url(#arrow-active-${blueprint.id})`
                      : `url(#arrow-${blueprint.id})`
                  }
                />
                {edge.label && (
                  <g>
                    <rect
                      x={midX - 28}
                      y={midY - 9}
                      width="56"
                      height="18"
                      rx="5"
                      fill="#FAFAFC"
                    />
                    <text
                      x={midX}
                      y={midY + 3.5}
                      textAnchor="middle"
                      fontSize="9.5"
                      fontFamily="IBM Plex Mono, monospace"
                      fill={isConnectedToActive ? '#0071E3' : '#6E6E73'}
                    >
                      {edge.label}
                    </text>
                  </g>
                )}
              </g>
            );
          })}

          {/* Interactive Architecture Nodes */}
          {blueprint.nodes.map((node) => {
            const isSelected = node.id === activeNode.id;
            return (
              <g
                key={node.id}
                onClick={() => handleSelectNode(node.id)}
                className="cursor-pointer"
              >
                <rect
                  x={node.x}
                  y={node.y}
                  width={node.w}
                  height={node.h}
                  rx="10"
                  fill={isSelected ? '#EEF6FF' : '#FFFFFF'}
                  stroke={isSelected ? '#0071E3' : '#D2D2D7'}
                  strokeWidth={isSelected ? 1.75 : 1}
                />
                <text
                  x={node.x + 11}
                  y={node.y + 22}
                  fontSize="11.5"
                  fontWeight="600"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                  fill="#1D1D1F"
                >
                  {node.label}
                </text>
                <text
                  x={node.x + 11}
                  y={node.y + 39}
                  fontSize="9.5"
                  fontFamily="IBM Plex Mono, monospace"
                  fill={isSelected ? '#0071E3' : '#6E6E73'}
                >
                  {node.layer}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Accessible Node Selector Buttons */}
      <div className="mb-4 flex flex-wrap gap-2" aria-label="Select architecture component">
        {blueprint.nodes.map((node) => {
          const isSelected = node.id === activeNode.id;
          return (
            <button
              key={node.id}
              type="button"
              onClick={() => handleSelectNode(node.id)}
              aria-pressed={isSelected}
              className={`rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#0071E3] ${
                isSelected
                  ? 'bg-[#0071E3] text-white font-semibold'
                  : 'bg-[#F5F5F7] text-[#424245] hover:bg-[#E8E8ED] hover:text-[#1D1D1F]'
              }`}
            >
              {node.label}
            </button>
          );
        })}
      </div>

      {/* Active Node Inspection Panel */}
      <div
        data-testid="blueprint-inspector"
        className="border-t border-[#E8E8ED] pt-4"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#6E6E73]">
            <span className="font-semibold text-[#1D1D1F]">{activeNode.label}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-tabular text-[#0071E3]">{activeNode.tech}</span>
          </div>

          {onInspectProject && (
            <button
              type="button"
              onClick={() => onInspectProject(blueprint.projectId)}
              className="inline-flex items-center gap-1 text-xs font-medium text-[#0071E3] transition-colors hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0071E3] whitespace-nowrap shrink-0 cursor-pointer"
            >
              Full case study
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
        <p className="mt-1.5 text-sm leading-relaxed text-[#424245]">
          {activeNode.detail}
        </p>
      </div>
    </div>
  );
}
