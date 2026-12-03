import React from "react";
import { X, MapPin, Phone, Clock, ExternalLink, Sparkles, Building2 } from "lucide-react";
import { OutletLocation } from "../types/adminTypes";

interface OutletsModalProps {
  isOpen: boolean;
  onClose: () => void;
  outlets: OutletLocation[];
  onOpenAdmin?: () => void;
}

export const OutletsModal: React.FC<OutletsModalProps> = ({
  isOpen,
  onClose,
  outlets,
  onOpenAdmin,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 animate-fadeIn">
      <div className="relative w-full max-w-xl max-h-[90vh] bg-[#FFFCF5] rounded-3xl shadow-2xl flex flex-col border-2 border-[#D99B8D] overflow-hidden">
        {/* Header */}
        <div className="bg-[#DC2626] text-white p-4 flex items-center justify-between border-b-2 border-[#B91C1C] flex-shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 bg-[#F3C64E] rounded-2xl flex items-center justify-center text-[#38221D] font-black shadow-xs">
              <MapPin className="w-6 h-6 text-[#38221D]" />
            </div>
            <div>
              <h3 className="font-black text-base sm:text-lg leading-tight">Dwazi Outlets &amp; Locations</h3>
              <p className="text-xs text-[#FFF5DC]">
                Find your nearest Dwazi French Fries Co. branch
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full bg-[#B91C1C] hover:bg-[#DC2626] text-white transition active:scale-95 cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Banner */}
        <div className="bg-[#FFF5DC] px-4 py-2 text-xs font-extrabold text-[#38221D] flex items-center justify-between border-b border-[#D99B8D]">
          <span className="flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-[#DC2626]" />
            Expanding rapidly across cities!
          </span>
          <span className="text-[11px] bg-[#DC2626] text-white px-2 py-0.5 rounded-full font-black">
            {outlets.length} {outlets.length === 1 ? "Outlet" : "Outlets"}
          </span>
        </div>

        {/* Outlets List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#FFF5DC]/40">
          {outlets.map((outlet) => (
            <div
              key={outlet.id}
              className={`bg-[#FFFCF5] rounded-2xl p-4 border transition-all shadow-2xs relative ${
                outlet.isPrimary ? "border-[#DC2626] ring-2 ring-[#DC2626]/30" : "border-[#D99B8D]"
              }`}
            >
              <div className="flex items-start justify-between gap-2 mb-2">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-base">📍</span>
                    <h4 className="font-black text-[#38221D] text-sm sm:text-base leading-tight">
                      {outlet.name}
                    </h4>
                  </div>
                  {outlet.isPrimary && (
                    <span className="inline-block text-[10px] font-black uppercase bg-[#DC2626] text-white px-2 py-0.5 rounded-full mb-1.5">
                      Primary Flagship Store
                    </span>
                  )}
                  {outlet.status === "coming_soon" && (
                    <span className="inline-block text-[10px] font-black uppercase bg-[#F3C64E] text-[#38221D] px-2 py-0.5 rounded-full mb-1.5">
                      🚀 Opening Soon
                    </span>
                  )}
                  {outlet.status === "closed" && (
                    <span className="inline-block text-[10px] font-black uppercase bg-stone-500 text-white px-2 py-0.5 rounded-full mb-1.5">
                      Temporarily Closed
                    </span>
                  )}
                </div>
              </div>

              <div className="space-y-1.5 text-xs text-[#38221D]/80 font-medium">
                <div className="flex items-start gap-2">
                  <Building2 className="w-4 h-4 text-[#DC2626] shrink-0 mt-0.5" />
                  <span>{outlet.address}, {outlet.city}</span>
                </div>

                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#C83C27] shrink-0" />
                  <span>{outlet.operatingHours}</span>
                </div>

                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-emerald-700 shrink-0" />
                  <a href={`tel:${outlet.phone}`} className="hover:underline font-bold text-[#38221D]">
                    {outlet.phone}
                  </a>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-3 pt-2 border-t border-[#D99B8D]/30 flex items-center justify-between">
                <a
                  href={outlet.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 bg-[#DC2626] hover:bg-[#B91C1C] text-white text-xs font-bold rounded-xl flex items-center gap-1.5 shadow-2xs transition active:scale-95 border border-[#B91C1C]"
                >
                  <span>Open Directions / Google Map</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>

                <span className="text-[11px] font-bold text-[#38221D]/60">
                  {outlet.status === "open" ? "🟢 Open for Orders" : "⏳ Coming Soon"}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="p-3 bg-[#FFF5DC] border-t border-[#D99B8D] flex items-center justify-between shrink-0">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-[#FFFCF5] hover:bg-[#FFF5DC] text-[#38221D] font-bold rounded-xl text-xs transition active:scale-95 cursor-pointer border border-[#D99B8D]"
          >
            Close
          </button>

          {onOpenAdmin && (
            <button
              onClick={() => {
                onClose();
                onOpenAdmin();
              }}
              className="text-xs font-bold text-[#DC2626] hover:text-[#B91C1C] underline cursor-pointer"
            >
              🔒 Owner Portal (Add/Edit Outlets)
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
