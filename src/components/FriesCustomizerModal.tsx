import React, { useState, useEffect } from "react";
import { X, ArrowRight, ArrowLeft, Check, Sparkles, Plus, Minus, Flame, ChefHat } from "lucide-react";
import {
  FRY_SIZES,
  FRY_FLAVOURS,
  FRY_SAUCES,
  FrySize,
  FryFlavour,
  FrySauce,
  CustomFryOrder,
} from "../data/menuData";

interface FriesCustomizerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSaveToCounterSlip: (order: CustomFryOrder) => void;
  frySizes?: FrySize[];
  fryFlavours?: FryFlavour[];
  frySauces?: FrySauce[];
  initialConfig?: {
    sizeId?: string;
    flavourId?: string;
    sauceId?: string;
  };
}

export const FriesCustomizerModal: React.FC<FriesCustomizerModalProps> = ({
  isOpen,
  onClose,
  onSaveToCounterSlip,
  frySizes = FRY_SIZES,
  fryFlavours = FRY_FLAVOURS,
  frySauces = FRY_SAUCES,
  initialConfig,
}) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);

  // Selections
  const [selectedSize, setSelectedSize] = useState<FrySize>(frySizes[1] || FRY_SIZES[1]); // Default Large (129)
  const [selectedFlavour, setSelectedFlavour] = useState<FryFlavour>(fryFlavours[0] || FRY_FLAVOURS[0]); // Default Peri-Peri
  const [selectedSauces, setSelectedSauces] = useState<FrySauce[]>([
    frySauces[0] || FRY_SAUCES[0],
    frySauces[1] || FRY_SAUCES[1],
  ]); // Default 2 free sauces
  const [specialInstructions, setSpecialInstructions] = useState("");
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (!isOpen) return;
    setStep(1);
    setQuantity(1);
    setSpecialInstructions("");

    const matchedSize = initialConfig?.sizeId
      ? frySizes.find((item) => item.id === initialConfig.sizeId)
      : frySizes.find((item) => item.id === selectedSize.id);
    if (matchedSize) setSelectedSize(matchedSize);

    const matchedFlavour = initialConfig?.flavourId
      ? fryFlavours.find((item) => item.id === initialConfig.flavourId)
      : fryFlavours.find((item) => item.id === selectedFlavour.id);
    if (matchedFlavour) setSelectedFlavour(matchedFlavour);

    if (initialConfig?.sauceId) {
      const sc = frySauces.find((item) => item.id === initialConfig.sauceId);
      if (sc) {
        const secondSauce = frySauces.find((item) => item.id !== sc.id) || frySauces[1] || FRY_SAUCES[1];
        setSelectedSauces([sc, secondSauce]);
      }
    }
  }, [initialConfig, isOpen, frySizes, fryFlavours, frySauces]);

  // Phone back button / history handling for step-by-step navigation
  useEffect(() => {
    if (!isOpen) return;

    window.history.pushState({ dwaziFryModal: true, step: 1 }, "");

    const handlePopState = () => {
      setStep((currentStep) => {
        if (currentStep > 1) {
          window.history.pushState({ dwaziFryModal: true, step: currentStep - 1 }, "");
          return (currentStep - 1) as 1 | 2 | 3;
        }
        onClose();
        return 1;
      });
    };

    window.addEventListener("popstate", handlePopState);
    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const unitPrice = selectedSize.price;
  const totalPrice = unitPrice * quantity;

  const handleNextStep = () => {
    if (step < 3) {
      const next = (step + 1) as 1 | 2 | 3;
      setStep(next);
      window.history.pushState({ dwaziFryModal: true, step: next }, "");
    } else {
      const customOrder: CustomFryOrder = {
        id: `fries-${Date.now()}`,
        size: selectedSize,
        flavour: selectedFlavour,
        sauces: selectedSauces,
        specialInstructions,
        quantity,
        totalPrice,
      };
      onSaveToCounterSlip(customOrder);
      onClose();
    }
  };

  const handlePrevStep = () => {
    if (step > 1) {
      setStep((prev) => (prev - 1) as 1 | 2 | 3);
    }
  };

  const toggleSauceSelection = (sauce: FrySauce) => {
    if (selectedSauces.some((s) => s.id === sauce.id)) {
      // Allow deselecting if more than 1, or keep at least 1
      if (selectedSauces.length > 1) {
        setSelectedSauces(selectedSauces.filter((s) => s.id !== sauce.id));
      }
    } else {
      if (selectedSauces.length < 2) {
        setSelectedSauces([...selectedSauces, sauce]);
      } else {
        // Replace the second sauce if already 2 selected
        setSelectedSauces([selectedSauces[0], sauce]);
      }
    }
  };

  const quickNotes = [
    "Extra Crispy 🔥",
    "Less Salt 🧂",
    "Sauce on the side 🥣",
    "Super Hot ♨️",
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-xs animate-fadeIn">
      <div className="relative w-full max-w-lg bg-[#FFFCF5] rounded-3xl border-2 border-[#D99B8D] shadow-2xl flex flex-col overflow-hidden max-h-[92vh]">
        {/* Header */}
        <div className="bg-[#DC2626] text-white px-5 py-3 flex items-center justify-between border-b-2 border-[#B91C1C] flex-shrink-0">
          <div className="flex items-center gap-2">
            <span className="text-xl">🍟</span>
            <div>
              <h2 className="text-base sm:text-lg font-black tracking-tight leading-tight">
                Build Your Own Fries in 3 Steps
              </h2>
              <p className="text-[11px] text-[#FFF5DC]">
                MacD-style 3-Step Customization (81+ Combinations)
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full bg-[#B91C1C] hover:bg-[#DC2626] text-white transition active:scale-95 cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 3-Step Indicator Bar */}
        <div className="bg-[#FFF5DC] px-4 py-2.5 border-b border-[#D99B8D] flex items-center justify-between flex-shrink-0 gap-2">
          {[
            { num: 1, title: "Step 1: Size", price: `₹${selectedSize.price}` },
            { num: 2, title: "Step 2: 1 Flavour", chosen: selectedFlavour.name },
            { num: 3, title: "Step 3: 2 Sauces", chosen: `${selectedSauces.length}/2 Sauces` },
          ].map((st) => (
            <button
              key={st.num}
              onClick={() => {
                if (st.num <= step) setStep(st.num as any);
              }}
              className={`flex-1 py-1.5 px-2 rounded-xl text-xs font-black transition text-center border cursor-pointer ${
                step === st.num
                  ? "bg-[#DC2626] text-white border-[#B91C1C] shadow-xs"
                  : step > st.num
                  ? "bg-[#F3C64E] text-[#38221D] border-[#F3C64E] font-bold"
                  : "bg-[#FFFCF5] text-[#38221D]/60 border-[#D99B8D]/60 font-medium"
              }`}
            >
              <div className="text-[10px] uppercase opacity-90">Step {st.num}</div>
              <div className="truncate text-xs">{st.num === 1 ? st.price : st.chosen || st.title}</div>
            </button>
          ))}
        </div>

        {/* Live Chosen Summary Bar */}
        <div className="bg-[#FFFCF5] px-4 py-2 border-b border-[#D99B8D]/50 flex items-center justify-between text-xs font-bold text-[#38221D] flex-shrink-0">
          <div className="flex items-center gap-2 truncate">
            <span className="text-[#DC2626]">Selected:</span>
            <span className="bg-[#FFF5DC] px-2 py-0.5 rounded border border-[#D99B8D]">
              {selectedSize.name} (₹{selectedSize.price})
            </span>
            {step >= 2 && (
              <span className="bg-[#FFF5DC] px-2 py-0.5 rounded border border-[#D99B8D]">
                🔥 {selectedFlavour.name}
              </span>
            )}
            {step >= 3 && (
              <span className="bg-[#FFF5DC] px-2 py-0.5 rounded border border-[#D99B8D]">
                🥣 {selectedSauces.map(s => s.name).join(", ")}
              </span>
            )}
          </div>
          <span className="text-sm font-black text-[#DC2626] flex-shrink-0">₹{totalPrice}</span>
        </div>

        {/* Body Steps */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {/* STEP 1: PICK SIZE */}
          {step === 1 && (
            <div className="space-y-3">
              <div className="text-center sm:text-left">
                <h3 className="text-sm font-black text-[#38221D] uppercase tracking-wide">
                  Step 1: Pick Your Favourite Size
                </h3>
                <p className="text-xs text-[#38221D]/70 font-medium">
                  Each size includes 1 free flavour and 2 free sauces.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {frySizes.map((size) => {
                  const isSelected = selectedSize.id === size.id;
                  return (
                    <button
                      key={size.id}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`p-3.5 rounded-2xl border-2 text-left transition flex flex-col justify-between active:scale-95 cursor-pointer ${
                        isSelected
                          ? "bg-[#FFF5DC] border-[#DC2626] shadow-sm ring-2 ring-[#DC2626]"
                          : "bg-[#FFFCF5] border-[#D99B8D] hover:bg-[#FFF5DC]/50"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[10px] font-black uppercase text-[#DC2626] tracking-wider">
                          {size.tagline}
                        </span>
                        {isSelected && <Check className="w-4 h-4 text-[#DC2626]" />}
                      </div>

                      <div className="text-base font-black text-[#38221D] leading-tight">
                        {size.name}
                      </div>
                      <div className="text-[11px] text-[#38221D]/60 font-semibold mb-2">
                        {size.serves}
                      </div>

                      <div className="pt-2 border-t border-[#D99B8D]/30 flex items-center justify-between">
                        <span className="text-lg font-black text-[#DC2626]">₹{size.price}</span>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md ${
                          isSelected ? "bg-[#DC2626] text-white" : "bg-[#FFF5DC] text-[#38221D]"
                        }`}>
                          {isSelected ? "Chosen Size" : "Select"}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 2: PICK 1 FREE FLAVOUR */}
          {step === 2 && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-black text-[#38221D] uppercase tracking-wide">
                    Step 2: Pick Your 1 Free Flavour
                  </h3>
                  <p className="text-xs text-[#38221D]/70 font-medium">
                    Tossed hot into your {selectedSize.name} fries.
                  </p>
                </div>
                <span className="bg-[#FFF5DC] text-[#DC2626] text-[10px] font-black px-2 py-0.5 rounded-full border border-[#D99B8D]">
                  1 Free Included
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {fryFlavours.map((flavour) => {
                  const isSelected = selectedFlavour.id === flavour.id;
                  return (
                    <button
                      key={flavour.id}
                      type="button"
                      onClick={() => setSelectedFlavour(flavour)}
                      className={`p-3 rounded-2xl border-2 text-left transition flex items-center justify-between active:scale-95 cursor-pointer ${
                        isSelected
                          ? "bg-[#FFF5DC] border-[#DC2626] shadow-sm ring-2 ring-[#DC2626]"
                          : "bg-[#FFFCF5] border-[#D99B8D] hover:bg-[#FFF5DC]/50"
                      }`}
                    >
                      <div className="pr-2">
                        <div className="flex items-center gap-1.5 mb-0.5">
                          <span className="text-xs font-black text-[#38221D]">{flavour.name}</span>
                          <span className="text-[9px] font-extrabold uppercase bg-[#F3C64E] text-[#38221D] px-1.5 py-0.2 rounded">
                            {flavour.tag}
                          </span>
                        </div>
                        <p className="text-[11px] text-[#38221D]/70 font-medium line-clamp-1 leading-tight">
                          {flavour.description}
                        </p>
                      </div>

                      <div className="flex items-center gap-1.5 flex-shrink-0">
                        {flavour.spiceLevel > 0 ? (
                          <div className="flex text-[#C83C27]">
                            {Array.from({ length: flavour.spiceLevel }).map((_, i) => (
                              <Flame key={i} className="w-3 h-3 fill-[#C83C27]" />
                            ))}
                          </div>
                        ) : (
                          <span className="text-[10px] text-emerald-700 font-bold bg-[#FFF5DC] px-1 rounded">Mild</span>
                        )}
                        {isSelected && <Check className="w-4 h-4 text-[#DC2626] ml-1" />}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 3: PICK 2 FREE SAUCES & REVIEW */}
          {step === 3 && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-black text-[#38221D] uppercase tracking-wide">
                    Step 3: Pick Your 2 Free Sauces
                  </h3>
                  <p className="text-xs text-[#38221D]/70 font-medium">
                    Select exactly 2 complimentary dipping sauces for your combo.
                  </p>
                </div>
                <span className="bg-[#FFF5DC] text-[#DC2626] text-[10px] font-black px-2.5 py-1 rounded-full border border-[#D99B8D]">
                  {selectedSauces.length}/2 Selected
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {frySauces.map((sauce) => {
                  const isSelected = selectedSauces.some((s) => s.id === sauce.id);
                  return (
                    <button
                      key={sauce.id}
                      type="button"
                      onClick={() => toggleSauceSelection(sauce)}
                      className={`p-3 rounded-2xl border-2 text-left transition flex items-center justify-between active:scale-95 cursor-pointer ${
                        isSelected
                          ? "bg-[#FFF5DC] border-[#DC2626] shadow-sm ring-2 ring-[#DC2626]"
                          : "bg-[#FFFCF5] border-[#D99B8D] hover:bg-[#FFF5DC]/50"
                      }`}
                    >
                      <div className="pr-2">
                        <div className="flex items-center gap-1.5 mb-0.5">
                          <span className="text-xs font-black text-[#38221D]">{sauce.name}</span>
                          {isSelected && (
                            <span className="text-[9px] font-black uppercase bg-[#DC2626] text-white px-1.5 py-0.2 rounded">
                              Selected
                            </span>
                          )}
                        </div>
                        <p className="text-[11px] text-[#38221D]/70 font-medium line-clamp-1 leading-tight">
                          {sauce.description}
                        </p>
                      </div>

                      {isSelected && <Check className="w-4 h-4 text-[#DC2626] flex-shrink-0" />}
                    </button>
                  );
                })}
              </div>

              {/* Combo Summary Card */}
              <div className="bg-[#FFF5DC] rounded-2xl p-3.5 border border-[#D99B8D] space-y-2 mt-4">
                <div className="flex items-center justify-between border-b border-[#D99B8D]/40 pb-2">
                  <span className="text-xs font-black text-[#38221D]">Your Custom Combo Summary:</span>
                  <span className="text-base font-black text-[#DC2626]">₹{totalPrice}</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                  <div className="bg-[#FFFCF5] p-2 rounded-xl border border-[#D99B8D]/50">
                    <span className="text-[10px] font-bold text-[#38221D]/60 block">Size</span>
                    <span className="font-black text-[#38221D]">{selectedSize.name} (₹{selectedSize.price})</span>
                  </div>
                  <div className="bg-[#FFFCF5] p-2 rounded-xl border border-[#D99B8D]/50">
                    <span className="text-[10px] font-bold text-[#38221D]/60 block">1 Flavour</span>
                    <span className="font-black text-[#DC2626]">{selectedFlavour.name}</span>
                  </div>
                  <div className="bg-[#FFFCF5] p-2 rounded-xl border border-[#D99B8D]/50">
                    <span className="text-[10px] font-bold text-[#38221D]/60 block">2 Sauces</span>
                    <span className="font-black text-[#DC2626]">{selectedSauces.map(s => s.name).join(", ")}</span>
                  </div>
                </div>

                {/* Quantity */}
                <div className="flex items-center justify-between pt-2 border-t border-[#D99B8D]/30">
                  <span className="text-xs font-black text-[#38221D]">Quantity:</span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="w-7 h-7 rounded-lg bg-[#FFFCF5] text-[#38221D] font-black flex items-center justify-center border border-[#D99B8D] cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="text-sm font-black text-[#38221D] w-4 text-center">{quantity}</span>
                    <button
                      type="button"
                      onClick={() => setQuantity(quantity + 1)}
                      className="w-7 h-7 rounded-lg bg-[#DC2626] text-white font-black flex items-center justify-center cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Kitchen Notes */}
                <div>
                  <input
                    type="text"
                    value={specialInstructions}
                    onChange={(e) => setSpecialInstructions(e.target.value)}
                    placeholder="Kitchen notes (e.g. Extra crispy...)"
                    className="w-full px-3 py-1.5 bg-[#FFFCF5] rounded-xl border border-[#D99B8D] text-xs font-medium text-[#38221D] placeholder:text-[#38221D]/50 focus:outline-none"
                  />
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer Navigation */}
        <div className="p-3 bg-[#FFF5DC] border-t border-[#D99B8D] flex items-center justify-between gap-2 flex-shrink-0">
          {step > 1 ? (
            <button
              type="button"
              onClick={handlePrevStep}
              className="px-3.5 py-2 bg-[#FFFCF5] hover:bg-[#FFF5DC] text-[#38221D] font-bold rounded-xl text-xs flex items-center gap-1 border border-[#D99B8D] transition cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={onClose}
              className="px-3.5 py-2 bg-[#FFFCF5] hover:bg-[#FFF5DC] text-[#38221D] font-bold rounded-xl text-xs border border-[#D99B8D] transition cursor-pointer"
            >
              Cancel
            </button>
          )}

          <div className="flex items-center gap-2">
            <span className="text-xs font-black text-[#DC2626]">
              ₹{totalPrice}
            </span>

            <button
              type="button"
              onClick={handleNextStep}
              className="px-4 py-2 bg-[#DC2626] hover:bg-[#B91C1C] text-white font-black rounded-xl text-xs sm:text-sm shadow transition active:scale-95 flex items-center gap-1.5 border border-[#B91C1C] cursor-pointer"
            >
              <span>{step === 3 ? "Add to Counter Slip" : "Next Step"}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
