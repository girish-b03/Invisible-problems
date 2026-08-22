import React from "react";
import { RandomLetterSwap } from "./random-letter-swap";

const links = ["Live Auditor", "Barrier Map", "Community"];

export default function RandomLetterSwapNav({
  activeTab = "audit",
  onTabChange = () => {},
  className = ""
}) {
  return (
    <div className={`flex items-center justify-center ${className}`}>
      <nav className="flex items-center gap-1 bg-white/[0.04] p-1.5 rounded-2xl border border-white/[0.08] backdrop-blur-2xl shadow-inner">
        {links.map((link) => {
          const tabId = link === "Live Auditor" ? "audit" : link === "Barrier Map" ? "map" : "dashboard";
          const isActive = activeTab === tabId;
          return (
            <button
              key={link}
              onClick={() => onTabChange(tabId)}
              className={`cursor-pointer px-4 py-2 rounded-xl text-xs font-semibold transition-all duration-300 ${
                isActive
                  ? "bg-gradient-to-r from-sky-500 to-indigo-500 text-white shadow-lg shadow-sky-500/30 border border-white/25"
                  : "text-slate-400 hover:text-white hover:bg-white/[0.05]"
              }`}
            >
              <RandomLetterSwap
                className="font-semibold"
                label={link}
                staggerDuration={0.025}
                transition={{ duration: 0.6, type: "spring" }}
              />
            </button>
          );
        })}
      </nav>
    </div>
  );
}
