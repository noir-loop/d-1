import React from "react";
import { X, ZoomIn, Download, ExternalLink } from "lucide-react";

interface PhysicalMenuModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PhysicalMenuModal: React.FC<PhysicalMenuModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-4xl max-h-[92vh] bg-[#FFFCF5] rounded-2xl overflow-hidden shadow-2xl flex flex-col border-2 border-[#D99B8D]">
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-3 bg-[#DC2626] text-white">
          <div className="flex items-center gap-2">
            <span className="text-xl">📜</span>
            <div>
              <h3 className="font-bold text-base sm:text-lg leading-tight">Official Physical Menu Card</h3>
              <p className="text-xs text-[#FFF5DC]">Dwazi French Fries Co. • Original Menu</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full bg-[#B91C1C] hover:bg-[#DC2626] text-white transition-colors cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Image Container with Scroll/Zoom */}
        <div className="flex-1 overflow-auto p-2 bg-[#FFF5DC] flex items-center justify-center">
          <img
            src="/assets/aistudio/diazi-menu-card.webp"
            alt="Dwazi French Fries Co. Menu Card"
            width={427}
            height={835}
            className="max-w-full h-auto object-contain rounded-lg shadow-md border border-[#D99B8D]"
          />
        </div>

        {/* Footer */}
        <div className="px-4 py-2.5 bg-[#FFF5DC] border-t border-[#D99B8D] flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-[#38221D]">
          <span>✨ 81+ Custom Fries Combinations • Speciality Toasties • Cold Coffee &amp; Frappe</span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 bg-[#DC2626] hover:bg-[#B91C1C] text-white rounded-xl font-bold transition-all shadow cursor-pointer border border-[#B91C1C]"
          >
            Back to Interactive Kiosk
          </button>
        </div>
      </div>
    </div>
  );
};
