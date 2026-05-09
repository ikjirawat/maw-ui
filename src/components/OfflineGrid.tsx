import { memo, useState } from "react";
import { AgentAvatar } from "./AgentAvatar";
import { agentColor, oracleTraits } from "../lib/constants";
import type { SleepingAgent } from "../lib/types";

interface OfflineGridProps {
  sleepingAgents: SleepingAgent[];
}

function OfflineCard({ agent }: { agent: SleepingAgent }) {
  const [hovered, setHovered] = useState(false);
  const displayName = agent.name.replace(/-oracle$/, "").replace(/-/g, " ");
  const traits = oracleTraits(agent.name);
  const accent = traits?.color || agentColor(agent.name);

  return (
    <div
      className="relative flex flex-col items-center gap-1 cursor-default"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ opacity: 0.45, filter: "grayscale(0.6)" }}
    >
      <svg width={100} height={85} viewBox="-55 -55 110 88" style={{ overflow: "visible" }}>
        <AgentAvatar
          name={agent.name}
          target={`offline:${agent.name}`}
          status="idle"
          preview=""
          accent="#666"
          sleeping
          onClick={() => {}}
        />
      </svg>
      <span
        className="text-[11px] font-bold tracking-wide truncate max-w-[100px] text-center"
        style={{ color: "#64748b" }}
      >
        {displayName}
      </span>

      {hovered && (
        <div
          className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 z-30 px-4 py-2.5 rounded-xl border whitespace-nowrap pointer-events-none"
          style={{
            background: "rgba(8,8,16,0.95)",
            borderColor: `${accent}44`,
            boxShadow: `0 0 20px ${accent}25, 0 4px 12px rgba(0,0,0,0.5)`,
          }}
        >
          <div className="text-sm font-bold" style={{ color: accent }}>{displayName}</div>
          <div className="text-xs text-white/70 mt-0.5">sleeping</div>
          <div className="text-[10px] text-white/40 mt-0.5">{agent.node}</div>
          <div
            className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0"
            style={{
              borderLeft: "6px solid transparent",
              borderRight: "6px solid transparent",
              borderTop: "6px solid rgba(8,8,16,0.95)",
            }}
          />
        </div>
      )}
    </div>
  );
}

export const OfflineGrid = memo(function OfflineGrid({ sleepingAgents }: OfflineGridProps) {
  if (sleepingAgents.length === 0) return null;

  return (
    <div className="max-w-[1200px] mx-auto px-6 pb-12">
      <div className="flex items-center gap-3 mb-4 px-1">
        <span className="text-[10px] text-white/30 tracking-widest uppercase">Offline</span>
        <div className="flex-1 h-px bg-white/5" />
        <span className="text-[10px] text-white/30 tabular-nums">{sleepingAgents.length}</span>
      </div>
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-4">
        {sleepingAgents.map((agent) => (
          <OfflineCard key={agent.name} agent={agent} />
        ))}
      </div>
    </div>
  );
});
