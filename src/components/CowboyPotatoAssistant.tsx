import React from "react";

interface PotatoChefAssistantProps {
  onClick: () => void;
}

export const CowboyPotatoAssistant: React.FC<PotatoChefAssistantProps> = ({ onClick }) => {
  return (
    <div className="fixed bottom-4 left-3 z-40 flex flex-col items-start pointer-events-none select-none">
      {/* Potato Chef Mascot with Floating Bob & Gentle Hover Motion */}
      <div
        onClick={onClick}
        className="pointer-events-auto relative cursor-pointer filter drop-shadow-[0_4px_12px_rgba(56,34,29,0.16)] mascot-float hover:-translate-y-2.5 hover:scale-110 hover:rotate-2 hover:drop-shadow-[0_8px_18px_rgba(220,38,38,0.28)] active:scale-95 transition-all duration-300 touch-manipulation group"
        title="Chef Spud - Dwazi Menu Assistant"
      >
        <img
          alt="Potato Chef Mascot"
          width={280}
          height={266}
          className="w-18 sm:w-22 aspect-[280/266] h-auto object-contain transition-transform duration-300 group-hover:scale-105"
          decoding="async"
          fetchPriority="low"
          src="/assets/aistudio/diazi-mascot.webp"
        />
      </div>
    </div>
  );
};
