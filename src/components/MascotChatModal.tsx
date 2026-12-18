import React, { useState, useRef, useEffect } from "react";
import { X, Send, Sparkles, ArrowRight, Loader2 } from "lucide-react";
import { FRY_SIZES, FRY_FLAVOURS, FRY_SAUCES, OTHER_MENU_ITEMS, MenuItem } from "../data/menuData";

interface Message {
  id: string;
  sender: "bot" | "user";
  text: string;
  recommendedItems?: string[];
  customFryBuild?: {
    size: string;
    flavour: string;
    sauce?: string;
    sauces?: string[];
  };
  timestamp: string;
}

interface MascotChatModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenFryBuilderWithConfig: (config: { sizeId?: string; flavourId?: string; sauceId?: string }) => void;
  onAddToSlip: (item: MenuItem) => void;
}

export const MascotChatModal: React.FC<MascotChatModalProps> = ({
  isOpen,
  onClose,
  onOpenFryBuilderWithConfig,
  onAddToSlip,
}) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      sender: "bot",
      text: "Fries Make Life Better! ♡ Hi, I'm Chef Spud, your Diazi menu guide! I'm here to help you pick 3-step custom fries, speciality toasties, fully loaded fries, or cold coffee & frappes from our menu. What cravings can I help you with today?",
      recommendedItems: ["Double Cheese Pizza Fries", "Corn Supreme Toastie", "Classic Cold Coffee"],
      customFryBuild: {
        size: "Large",
        flavour: "Peri-Peri",
        sauces: ["Tandoori Mayo", "Creamy Garlic"],
      },
      timestamp: "Just now",
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  if (!isOpen) return null;

  const handleSend = async (textToSend?: string) => {
    const query = textToSend || input.trim();
    if (!query) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      sender: "user",
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, userMessage]);
    if (!textToSend) setInput("");
    setIsTyping(true);

    try {
      const response = await fetch("/api/mascot/suggest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query }),
      });

      if (response.ok) {
        const data = await response.json();
        const botMessage: Message = {
          id: (Date.now() + 1).toString(),
          sender: "bot",
          text: data.message || "Fries make life better! Here is my top chef recommendation:",
          recommendedItems: data.recommendedItems,
          customFryBuild: data.customFryBuild,
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        };
        setMessages((prev) => [...prev, botMessage]);
      } else {
        throw new Error("API call failed");
      }
    } catch (err) {
      const fallbackMessage: Message = {
        id: (Date.now() + 1).toString(),
        sender: "bot",
        text: `Fries Make Life Better! For "${query}", Chef Spud recommends our golden Large Peri-Peri fries loaded with rich Tandoori Mayo dip and an ice-cold Classic Cold Coffee!`,
        recommendedItems: ["Large Fries", "Classic Cold Coffee"],
        customFryBuild: {
          size: "Large",
          flavour: "Peri-Peri",
          sauce: "Tandoori Mayo",
        },
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };
      setMessages((prev) => [...prev, fallbackMessage]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleLaunchBuilder = (fryBuild: { size: string; flavour: string; sauce?: string; sauces?: string[] }) => {
    const primarySauceName = Array.isArray(fryBuild.sauces) ? fryBuild.sauces[0] : fryBuild.sauce;
    const sizeObj = FRY_SIZES.find((s) => s.name.toLowerCase() === fryBuild.size.toLowerCase()) || FRY_SIZES[1];
    const flavourObj = FRY_FLAVOURS.find((f) => f.name.toLowerCase() === fryBuild.flavour.toLowerCase()) || FRY_FLAVOURS[0];
    const sauceObj = FRY_SAUCES.find((s) => s.name.toLowerCase() === (primarySauceName || "").toLowerCase()) || FRY_SAUCES[5];

    onOpenFryBuilderWithConfig({
      sizeId: sizeObj.id,
      flavourId: flavourObj.id,
      sauceId: sauceObj.id,
    });
    onClose();
  };

  const handleAddMenuItem = (itemName: string) => {
    const found = OTHER_MENU_ITEMS.find(
      (m) => m.name.toLowerCase().includes(itemName.toLowerCase()) || itemName.toLowerCase().includes(m.name.toLowerCase())
    );
    if (found) {
      onAddToSlip(found);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/60 backdrop-blur-xs animate-fadeIn">
      <div className="w-full sm:max-w-md h-[85vh] sm:h-[620px] bg-[#FFFCF5] rounded-t-3xl sm:rounded-3xl border border-[#D99B8D] shadow-xl flex flex-col overflow-hidden animate-slideUp">
        {/* Chat Header - Minimalist */}
        <div className="bg-[#FFFCF5] px-4 py-3 flex items-center justify-between border-b border-[#D99B8D] flex-shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-11 flex items-center justify-center flex-shrink-0">
              <img
                src="/assets/aistudio/diazi-mascot.webp"
                alt="Chef Spud"
                width={280}
                height={266}
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <h3 className="font-bold text-sm text-[#38221D] leading-tight">Chef Spud</h3>
                <span className="bg-[#F3C64E] text-[#38221D] text-[10px] font-bold px-2 py-0.5 rounded-full border border-[#F3C64E]">
                  Menu Guide
                </span>
              </div>
              <p className="text-[11px] text-[#38221D]/70 font-medium">Dwazi fries, dips, toasties &amp; drinks</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-[#38221D]/60 hover:text-[#38221D] hover:bg-[#FFF5DC] transition cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Quick Prompts Bar */}
        <div className="bg-[#FFF5DC] px-3 py-2 border-b border-[#D99B8D] flex items-center gap-1.5 overflow-x-auto no-scrollbar flex-shrink-0">
          <span className="text-[10px] font-bold text-[#38221D]/60 uppercase flex-shrink-0">Quick ask:</span>
          {[
            "Something fiery & spicy! 🔥",
            "Cheesy comfort food 🧀",
            "Budget combo under ₹250 💰",
            "Light & herby snack 🌿",
            "Frappe & toastie pairing 🥪",
          ].map((promptText, idx) => (
            <button
              key={idx}
              onClick={() => handleSend(promptText)}
              className="text-xs font-semibold px-2.5 py-1 bg-[#FFFCF5] hover:bg-[#FFF5DC] text-[#38221D] rounded-lg border border-[#D99B8D] whitespace-nowrap shadow-2xs transition active:scale-95 cursor-pointer"
            >
              {promptText}
            </button>
          ))}
        </div>

        {/* Message Thread */}
        <div className="flex-1 overflow-y-auto p-3.5 sm:p-4 space-y-3.5 bg-[#FFFCF5]">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex flex-col ${msg.sender === "user" ? "items-end" : "items-start"}`}
            >
              <div className="flex items-start gap-2 max-w-[88%]">
                {msg.sender === "bot" && (
                  <div className="w-7 h-9 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <img
                      src="/assets/aistudio/diazi-mascot.webp"
                      alt="Chef Spud Avatar"
                      width={280}
                      height={266}
                      className="w-full h-full object-contain"
                    />
                  </div>
                )}
                <div>
                  <div
                    className={`p-3 rounded-2xl text-xs sm:text-sm leading-relaxed shadow-2xs ${
                      msg.sender === "user"
                        ? "bg-[#DC2626] text-white rounded-tr-xs font-medium"
                        : "bg-[#FFF5DC] text-[#38221D] border border-[#D99B8D]/80 rounded-tl-xs font-medium"
                    }`}
                  >
                    {msg.text}
                  </div>

                  {/* Recommendation action cards inside bot message */}
                  {msg.sender === "bot" && (msg.customFryBuild || (msg.recommendedItems && msg.recommendedItems.length > 0)) && (
                    <div className="mt-2 bg-[#FFFCF5] rounded-xl p-2.5 border border-[#D99B8D] space-y-2">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-[#DC2626] flex items-center gap-1">
                        <Sparkles className="w-3 h-3 text-[#F3C64E]" />
                        Chef Spud's Menu Match:
                      </div>

                      {/* Custom Fry Builder Launch */}
                      {msg.customFryBuild && (
                        <div className="flex items-center justify-between gap-2 bg-[#FFF5DC] p-2 rounded-lg border border-[#D99B8D] shadow-2xs">
                          <div className="text-xs">
                            <span className="font-bold text-[#38221D] block">
                              🍟 {msg.customFryBuild.size} Fry Combo
                            </span>
                            <span className="text-[11px] text-[#38221D]/70">
                              {msg.customFryBuild.flavour} +{" "}
                              {Array.isArray(msg.customFryBuild.sauces)
                                ? msg.customFryBuild.sauces.join(", ")
                                : msg.customFryBuild.sauce}
                            </span>
                          </div>
                          <button
                            onClick={() => handleLaunchBuilder(msg.customFryBuild!)}
                            className="px-2.5 py-1 bg-[#F3C64E] hover:bg-[#eab308] text-[#38221D] text-xs font-bold rounded-lg flex items-center gap-1 border border-[#F3C64E] shadow-2xs cursor-pointer transition active:scale-95"
                          >
                            <span>Build Combo</span>
                            <ArrowRight className="w-3 h-3" />
                          </button>
                        </div>
                      )}

                      {/* Direct Menu Add */}
                      {msg.recommendedItems && msg.recommendedItems.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {msg.recommendedItems.map((item, idx) => (
                            <button
                              key={idx}
                              onClick={() => handleAddMenuItem(item)}
                              className="text-[11px] font-bold px-2.5 py-1 bg-[#FFFCF5] hover:bg-[#FFF5DC] text-[#DC2626] border border-[#D99B8D] rounded-lg transition shadow-2xs flex items-center gap-1 cursor-pointer active:scale-95"
                            >
                              <span>+ Add {item} to Slip</span>
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  <span className="text-[10px] text-[#38221D]/50 px-1 mt-0.5 block">
                    {msg.timestamp}
                  </span>
                </div>
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex items-center gap-2 text-xs font-medium text-[#38221D] bg-[#FFF5DC] w-fit px-3 py-2 rounded-xl border border-[#D99B8D]">
              <Loader2 className="w-3.5 h-3.5 animate-spin text-[#DC2626]" />
              <span>Chef Spud is checking the kitchen menu...</span>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input Bar */}
        <div className="p-3 bg-[#FFFCF5] border-t border-[#D99B8D] flex-shrink-0">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              placeholder="Ask Chef Spud for flavours, pairings or recommendations..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              className="flex-1 px-3 py-2 bg-[#FFF5DC] border border-[#D99B8D] rounded-xl text-xs sm:text-sm font-medium text-[#38221D] placeholder:text-[#38221D]/50 focus:outline-none focus:ring-1 focus:ring-[#DC2626] focus:bg-[#FFFCF5] transition"
            />
            <button
              type="submit"
              disabled={!input.trim() || isTyping}
              className="p-2 bg-[#DC2626] hover:bg-[#B91C1C] disabled:opacity-40 text-white rounded-xl shadow-2xs transition active:scale-95 cursor-pointer border border-[#B91C1C]"
              title="Send"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
