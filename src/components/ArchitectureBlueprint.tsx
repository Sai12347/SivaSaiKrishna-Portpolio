import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import {
  SYSTEM_BLUEPRINTS,
  type ArchitectureNode,
  type SystemBlueprint,
} from '../data/portfolioData';

interface ArchitectureBlueprintProps {
  initialBlueprintId?: string;
  allowSwitching?: boolean;
  onInspectProject?: (projectId: string) => void;
}

function getNodeCenter(node: ArchitectureNode) {
  return {
    cx: node.x + node.w / 2,
    cy: node.y + node.h / 2,
  };
}

export function ArchitectureBlueprint({
  initialBlueprintId = 'codesystem',
  allowSwitching = true,
  onInspectProject,
}: ArchitectureBlueprintProps) {
  const [activeId, setActiveId] = useState<string>(initialBlueprintId);

  const blueprint: SystemBlueprint =
    SYSTEM_BLUEPRINTS.find((b) => b.id === activeId) ?? SYSTEM_BLUEPRINTS[0];

  const [selectedNodeByBlueprint, setSelectedNodeByBlueprint] = useState<
    Record<string, string>
  >({
    codesystem: 'spring',
    infoquest: 'dynamo',
    'bank-portfolio': 'procs',
  });

  const activeNodeId =
    selectedNodeByBlueprint[blueprint.id] ?? blueprint.nodes[0].id;
  const activeNode =
    blueprint.nodes.find((n) => n.id === activeNodeId) ?? blueprint.nodes[0];

  const handleSelectNode = (nodeId: string) => {
    setSelectedNodeByBlueprint((prev) => ({
      ...prev,
      [blueprint.id]: nodeId,
    }));
  };

  return (
    <div
      data-testid="architecture-blueprint"
      className="flex h-full flex-col justify-between rounded-2xl border border-[#232833] bg-[#0D1016] p-5 sm:p-6"
    >
      {/* Blueprint Header & Switcher */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <p className="text-xs font-medium text-[#9AA1B2]">
            Interactive System Schematic
          </p>
          {allowSwitching ? (
            <h2 className="font-display text-2xl font-semibold tracking-tight text-[#F5F4F0] whitespace-nowrap">
              {blueprint.title}
            </h2>
          ) : (
            <h3 className="font-display text-2xl font-semibold tracking-tight text-[#F5F4F0] whitespace-nowrap">
              {blueprint.title}
            </h3>
          )}
        </div>

        {allowSwitching && (
          <div
            role="tablist"
            aria-label="System architecture selector"
            className="inline-flex shrink-0 self-start rounded-lg border border-[#1E222B] bg-[#080A0E] p-1"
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
                  className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#F2B705] ${
                    isSelected
                      ? 'bg-[#1D222E] text-[#F5F4F0]'
                      : 'text-[#8E95A5] hover:text-[#F5F4F0]'
                  }`}
                >
                  {item.shortName}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Dark Cinema SVG Architectural Canvas */}
      <div className="my-4 overflow-hidden rounded-xl border border-[#1D212B] bg-[#07090D] p-3">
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
                stroke="#151922"
                strokeWidth="0.75"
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
              <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#4B5565" />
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
              <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="#F2B705" />
            </marker>
          </defs>

          <rect
            width="564"
            height="236"
            fill={`url(#grid-${blueprint.id})`}
            rx="8"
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
                  stroke={isConnectedToActive ? '#F2B705' : '#323A4A'}
                  strokeWidth={isConnectedToActive ? 1.8 : 1.25}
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
                      rx="4"
                      fill="#07090D"
                    />
                    <text
                      x={midX}
                      y={midY + 3.5}
                      textAnchor="middle"
                      fontSize="9.5"
                      fontFamily="IBM Plex Mono, monospace"
                      fill={isConnectedToActive ? '#F2B705' : '#8E95A5'}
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
                  rx="8"
                  fill={isSelected ? '#1A170D' : '#10141C'}
                  stroke={isSelected ? '#F2B705' : '#282F3D'}
                  strokeWidth={isSelected ? 1.75 : 1}
                />
                <text
                  x={node.x + 11}
                  y={node.y + 22}
                  fontSize="11.5"
                  fontWeight="600"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                  fill={isSelected ? '#FEF3C7' : '#F5F4F0'}
                >
                  {node.label}
                </text>
                <text
                  x={node.x + 11}
                  y={node.y + 39}
                  fontSize="9.5"
                  fontFamily="IBM Plex Mono, monospace"
                  fill={isSelected ? '#F2B705' : '#8E95A5'}
                >
                  {node.layer}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Accessible Node Selector Buttons */}
      <div className="mb-3 flex flex-wrap gap-1.5" aria-label="Select architecture component">
        {blueprint.nodes.map((node) => {
          const isSelected = node.id === activeNode.id;
          return (
            <button
              key={node.id}
              type="button"
              onClick={() => handleSelectNode(node.id)}
              aria-pressed={isSelected}
              className={`rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#F2B705] ${
                isSelected
                  ? 'bg-[#F2B705] text-[#090A0D] font-semibold'
                  : 'bg-[#141821] text-[#B4B9C5] hover:bg-[#1D222E] hover:text-[#F5F4F0]'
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
        className="border-t border-[#1E222B] pt-3.5"
      >
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#9AA1B2]">
            <span className="font-semibold text-[#F5F4F0]">{activeNode.label}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-tabular text-[#F2B705]">{activeNode.tech}</span>
          </div>

          {onInspectProject && (
            <button
              type="button"
              onClick={() => onInspectProject(blueprint.projectId)}
              className="inline-flex items-center gap-1 text-xs font-medium text-[#F5F4F0] transition-colors hover:text-[#F2B705] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F2B705] whitespace-nowrap shrink-0 cursor-pointer"
            >
              Full case study
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
        <p className="mt-1.5 text-sm leading-relaxed text-[#B4B9C5]">
          {activeNode.detail}
        </p>
      </div>
    </div>
  );
}
