import React, { useState } from "react";
import {
  X,
  Lock,
  KeyRound,
  Store,
  Clock,
  MapPin,
  Plus,
  Trash2,
  Edit2,
  Save,
  RotateCcw,
  CheckCircle,
  AlertCircle,
  DollarSign,
  Sparkles,
  Tag,
  Building2,
  Calendar,
  Check,
  Upload,
  Image as ImageIcon,
} from "lucide-react";
import { MenuItem, FrySize, FryFlavour, FrySauce } from "../data/menuData";
import { StoreHoursConfig, OutletLocation, AdminSettings } from "../types/adminTypes";
import { handleImgError } from "../utils/imageUtils";

interface AdminPanelModalProps {
  isOpen: boolean;
  onClose: () => void;
  menuItems: MenuItem[];
  onSaveMenuItems: (items: MenuItem[]) => void;
  frySizes: FrySize[];
  onSaveFrySizes: (sizes: FrySize[]) => void;
  fryFlavours: FryFlavour[];
  onSaveFryFlavours: (flavours: FryFlavour[]) => void;
  frySauces: FrySauce[];
  onSaveFrySauces: (sauces: FrySauce[]) => void;
  storeHours: StoreHoursConfig;
  onSaveStoreHours: (hours: StoreHoursConfig) => void;
  outlets: OutletLocation[];
  onSaveOutlets: (outlets: OutletLocation[]) => void;
  adminSettings: AdminSettings;
  onSaveAdminSettings: (settings: AdminSettings) => void;
  onResetDefaults: () => void;
}

export const AdminPanelModal: React.FC<AdminPanelModalProps> = ({
  isOpen,
  onClose,
  menuItems,
  onSaveMenuItems,
  frySizes,
  onSaveFrySizes,
  fryFlavours,
  onSaveFryFlavours,
  frySauces,
  onSaveFrySauces,
  storeHours,
  onSaveStoreHours,
  outlets,
  onSaveOutlets,
  adminSettings,
  onSaveAdminSettings,
  onResetDefaults,
}) => {
  const [pinInput, setPinInput] = useState("");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [pinError, setPinError] = useState("");

  const [activeTab, setActiveTab] = useState<"menu" | "hours" | "outlets">("menu");
  const [savedSuccessNotice, setSavedSuccessNotice] = useState<string | null>(null);

  // New Item Form State
  const [isAddingMenuItem, setIsAddingMenuItem] = useState(false);
  const [newMenuItem, setNewMenuItem] = useState<Partial<MenuItem>>({
    name: "",
    category: "fries-loaded",
    price: 150,
    description: "",
    image: "https://images.unsplash.com/photo-1576107232684-1279f3908594?auto=format&fit=crop&w=600&q=80",
    veg: true,
    isPopular: false,
    spiceLevel: 1,
  });

  // Edit Menu Item State
  const [editingItemId, setEditingItemId] = useState<string | null>(null);
  const [editingItemData, setEditingItemData] = useState<Partial<MenuItem>>({});

  // New Outlet Form State
  const [isAddingOutlet, setIsAddingOutlet] = useState(false);
  const [newOutlet, setNewOutlet] = useState<Partial<OutletLocation>>({
    name: "",
    address: "",
    city: "Mohali / Chandigarh",
    phone: "+91 98765 43210",
    mapsUrl: "https://search.google.com/local/writereview?placeid=ChIJedVscP_9mzkRubLkSxmX49c",
    status: "open",
    operatingHours: "11:00 AM – 11:00 PM Daily",
    isPrimary: false,
  });

  // Edit Outlet State
  const [editingOutletId, setEditingOutletId] = useState<string | null>(null);
  const [editingOutletData, setEditingOutletData] = useState<Partial<OutletLocation>>({});

  // Inline Confirmation States for iframe compatibility (avoids window.confirm/alert)
  const [confirmDeleteItemId, setConfirmDeleteItemId] = useState<string | null>(null);
  const [confirmDeleteOutletId, setConfirmDeleteOutletId] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  if (!isOpen) return null;

  const handleAuthenticate = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput.trim() === adminSettings.ownerPin) {
      setIsAuthenticated(true);
      setPinError("");
      setPinInput("");
    } else {
      setPinError("Incorrect Owner PIN! (Default PIN is 1234)");
    }
  };

  const triggerNotice = (msg: string) => {
    setSavedSuccessNotice(msg);
    setTimeout(() => setSavedSuccessNotice(null), 2500);
  };

  // --- Photo Upload Reader Helper ---
  const handlePhotoUpload = (
    e: React.ChangeEvent<HTMLInputElement>,
    onSuccess: (dataUrl: string) => void
  ) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        triggerNotice("Image file is too large! Please select an image under 5MB.");
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        if (reader.result) {
          onSuccess(reader.result as string);
          triggerNotice("Photo loaded successfully!");
        }
      };
      reader.readAsDataURL(file);
    }
  };

  // --- Menu Handlers ---
  const handleUpdatePrice = (itemId: string, newPrice: number) => {
    const updated = menuItems.map((item) =>
      item.id === itemId ? { ...item, price: Math.max(0, newPrice) } : item
    );
    onSaveMenuItems(updated);
    triggerNotice("Menu price updated & synced for all users across the page!");
  };

  const handleCreateMenuItem = () => {
    if (!newMenuItem.name || !newMenuItem.price) {
      triggerNotice("Please enter both Item Name and Price!");
      return;
    }
    const newItem: MenuItem = {
      id: `custom-item-${Date.now()}`,
      name: newMenuItem.name,
      category: newMenuItem.category as any,
      price: Number(newMenuItem.price),
      description: newMenuItem.description || "",
      image: newMenuItem.image || "https://images.unsplash.com/photo-1576107232684-1279f3908594?auto=format&fit=crop&w=600&q=80",
      veg: Boolean(newMenuItem.veg),
      isPopular: Boolean(newMenuItem.isPopular),
      spiceLevel: (newMenuItem.spiceLevel as any) || 0,
    };
    onSaveMenuItems([newItem, ...menuItems]);
    setIsAddingMenuItem(false);
    setNewMenuItem({
      name: "",
      category: "fries-loaded",
      price: 150,
      description: "",
      image: "https://images.unsplash.com/photo-1576107232684-1279f3908594?auto=format&fit=crop&w=600&q=80",
      veg: true,
      isPopular: false,
      spiceLevel: 1,
    });
    triggerNotice("New menu item created & synced for all users across the page!");
  };

  const handleStartEditMenuItem = (item: MenuItem) => {
    setEditingItemId(item.id);
    setEditingItemData({ ...item });
  };

  const handleSaveEditMenuItem = () => {
    if (!editingItemId || !editingItemData.name) return;
    const updated = menuItems.map((item) =>
      item.id === editingItemId ? ({ ...item, ...editingItemData } as MenuItem) : item
    );
    onSaveMenuItems(updated);
    setEditingItemId(null);
    setEditingItemData({});
    triggerNotice("Menu item updated successfully & synced for all users across the page!");
  };

  const handleDeleteMenuItem = (itemId: string) => {
    if (confirmDeleteItemId === itemId) {
      onSaveMenuItems(menuItems.filter((i) => i.id !== itemId));
      setConfirmDeleteItemId(null);
      triggerNotice("Item deleted from menu & synced for all users across the page!");
    } else {
      setConfirmDeleteItemId(itemId);
    }
  };

  const handleUpdateFrySizePrice = (sizeId: string, newPrice: number) => {
    const updated = frySizes.map((s) => (s.id === sizeId ? { ...s, price: Math.max(0, newPrice) } : s));
    onSaveFrySizes(updated);
    triggerNotice("Fry size pricing updated & synced for all users across the page!");
  };

  const handleResetDefaultsAction = () => {
    if (confirmReset) {
      onResetDefaults();
      setConfirmReset(false);
      triggerNotice("Factory defaults restored & synced for all users across the page!");
    } else {
      setConfirmReset(true);
      setTimeout(() => setConfirmReset(false), 5000);
    }
  };

  // --- Outlets Handlers ---
  const handleCreateOutlet = () => {
    if (!newOutlet.name || !newOutlet.address) {
      triggerNotice("Please enter Outlet Name and Full Address!");
      return;
    }
    const outlet: OutletLocation = {
      id: `outlet-${Date.now()}`,
      name: newOutlet.name,
      address: newOutlet.address,
      city: newOutlet.city || "Mohali / Chandigarh",
      phone: newOutlet.phone || "+91 98765 43210",
      mapsUrl: newOutlet.mapsUrl || "https://search.google.com/local/writereview?placeid=ChIJedVscP_9mzkRubLkSxmX49c",
      status: (newOutlet.status as any) || "open",
      operatingHours: newOutlet.operatingHours || "11:00 AM – 11:00 PM Daily",
      isPrimary: Boolean(newOutlet.isPrimary),
    };
    onSaveOutlets([...outlets, outlet]);
    setIsAddingOutlet(false);
    setNewOutlet({
      name: "",
      address: "",
      city: "Mohali / Chandigarh",
      phone: "+91 98765 43210",
      mapsUrl: "https://search.google.com/local/writereview?placeid=ChIJedVscP_9mzkRubLkSxmX49c",
      status: "open",
      operatingHours: "11:00 AM – 11:00 PM Daily",
      isPrimary: false,
    });
    triggerNotice("New outlet location added & synced for all users across the page!");
  };

  const handleStartEditOutlet = (outlet: OutletLocation) => {
    setEditingOutletId(outlet.id);
    setEditingOutletData({ ...outlet });
  };

  const handleSaveEditOutlet = () => {
    if (!editingOutletId || !editingOutletData.name) return;
    const updated = outlets.map((o) =>
      o.id === editingOutletId ? ({ ...o, ...editingOutletData } as OutletLocation) : o
    );
    onSaveOutlets(updated);
    setEditingOutletId(null);
    setEditingOutletData({});
    triggerNotice("Outlet details updated & synced for all users across the page!");
  };

  const handleDeleteOutlet = (outletId: string) => {
    if (confirmDeleteOutletId === outletId) {
      onSaveOutlets(outlets.filter((o) => o.id !== outletId));
      setConfirmDeleteOutletId(null);
      triggerNotice("Outlet location removed & synced for all users across the page!");
    } else {
      setConfirmDeleteOutletId(outletId);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/80 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 animate-fadeIn">
      <div className="relative w-full max-w-2xl max-h-[92vh] bg-stone-900 text-stone-100 rounded-3xl shadow-2xl flex flex-col border-4 border-yellow-400 overflow-hidden">
        {/* Header */}
        <div className="bg-[#DC2626] text-white px-4 py-3 flex items-center justify-between border-b-2 border-[#B91C1C] shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 bg-[#F3C64E] rounded-xl flex items-center justify-center text-[#38221D] font-black shadow-xs">
              <Store className="w-5 h-5 text-[#38221D]" />
            </div>
            <div>
              <h3 className="font-black text-base sm:text-lg leading-tight">Dwazi Owner Portal</h3>
              <p className="text-xs text-[#FFF5DC]">
                Manage Menu, Pricing, Photos, Hours &amp; Outlets
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {isAuthenticated && (
              <button
                onClick={() => triggerNotice("💾 All changes successfully saved & synced for all users across the page!")}
                className="px-3 py-1.5 bg-yellow-400 hover:bg-yellow-500 text-red-950 font-black rounded-xl text-xs flex items-center gap-1.5 shadow-md transition active:scale-95 cursor-pointer"
              >
                <Save className="w-4 h-4" />
                <span>Save &amp; Sync All</span>
              </button>
            )}
            <button
              onClick={onClose}
              className="p-1.5 rounded-full bg-[#B91C1C] hover:bg-[#DC2626] text-white transition active:scale-95 cursor-pointer"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* PIN Security Gate */}
        {!isAuthenticated ? (
          <div className="flex-1 p-6 flex flex-col items-center justify-center text-center bg-stone-900">
            <div className="w-16 h-16 bg-yellow-400/10 border-2 border-yellow-400 text-yellow-400 rounded-2xl flex items-center justify-center mb-4 shadow-lg">
              <Lock className="w-8 h-8" />
            </div>
            <h4 className="text-lg font-black text-white mb-1">Owner Authentication Required</h4>
            <p className="text-xs text-stone-400 max-w-xs mb-6">
              Enter your Owner Security PIN to access the admin portal and modify menu items, upload photos, or edit outlets.
            </p>

            <form onSubmit={handleAuthenticate} className="w-full max-w-xs space-y-3">
              <div>
                <input
                  type="password"
                  value={pinInput}
                  onChange={(e) => setPinInput(e.target.value)}
                  placeholder="Enter Owner PIN (Default: 1234)"
                  className="w-full px-4 py-3 bg-stone-800 border-2 border-yellow-400/50 focus:border-yellow-400 rounded-xl text-center text-lg tracking-widest font-bold text-yellow-300 placeholder:text-stone-500 outline-hidden"
                  maxLength={10}
                  autoFocus
                />
                {pinError && <p className="text-xs font-bold text-red-400 mt-2">{pinError}</p>}
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-yellow-400 hover:bg-yellow-500 text-red-950 font-black rounded-xl text-xs uppercase tracking-wider shadow-md transition active:scale-95 cursor-pointer flex items-center justify-center gap-2"
              >
                <KeyRound className="w-4 h-4" />
                <span>Unlock Owner Portal</span>
              </button>
            </form>
          </div>
        ) : (
          <>
            {/* Notification Toast */}
            {savedSuccessNotice && (
              <div className="bg-green-600 text-white text-xs font-bold px-4 py-2 text-center flex items-center justify-center gap-1.5 animate-fadeIn">
                <CheckCircle className="w-4 h-4" />
                <span>{savedSuccessNotice}</span>
              </div>
            )}

            {/* Dashboard Tabs */}
            <div className="bg-stone-800 border-b border-stone-700 px-3 py-2 flex items-center justify-between gap-1 overflow-x-auto shrink-0">
              <div className="flex items-center gap-1">
                <button
                  onClick={() => setActiveTab("menu")}
                  className={`px-3 py-1.5 rounded-xl text-xs font-black transition cursor-pointer flex items-center gap-1.5 ${
                    activeTab === "menu"
                      ? "bg-yellow-400 text-red-950 shadow-xs"
                      : "text-stone-300 hover:bg-stone-700"
                  }`}
                >
                  <Tag className="w-3.5 h-3.5" />
                  <span>Menu &amp; Photos</span>
                </button>

                <button
                  onClick={() => setActiveTab("hours")}
                  className={`px-3 py-1.5 rounded-xl text-xs font-black transition cursor-pointer flex items-center gap-1.5 ${
                    activeTab === "hours"
                      ? "bg-yellow-400 text-red-950 shadow-xs"
                      : "text-stone-300 hover:bg-stone-700"
                  }`}
                >
                  <Clock className="w-3.5 h-3.5" />
                  <span>Date &amp; Hours</span>
                </button>

                <button
                  onClick={() => setActiveTab("outlets")}
                  className={`px-3 py-1.5 rounded-xl text-xs font-black transition cursor-pointer flex items-center gap-1.5 ${
                    activeTab === "outlets"
                      ? "bg-yellow-400 text-red-950 shadow-xs"
                      : "text-stone-300 hover:bg-stone-700"
                  }`}
                >
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Edit Outlets ({outlets.length})</span>
                </button>
              </div>

              <button
                onClick={handleResetDefaultsAction}
                className={`text-[10px] font-bold flex items-center gap-1 shrink-0 px-2 py-1 rounded-lg transition cursor-pointer ${
                  confirmReset
                    ? "bg-red-600 text-white font-black animate-pulse"
                    : "text-stone-400 hover:text-red-400"
                }`}
                title="Reset to factory defaults"
              >
                <RotateCcw className="w-3 h-3" />
                <span>{confirmReset ? "Click again to Reset All!" : "Reset All"}</span>
              </button>
            </div>

            {/* Dashboard Content Body */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-stone-900/90 text-stone-200">
              {/* TAB 1: MENU, PRICING & UPLOAD PHOTO MANAGER */}
              {activeTab === "menu" && (
                <div className="space-y-4">
                  {/* Fry Cone Size Pricing Bar */}
                  <div className="bg-stone-800 p-3.5 rounded-2xl border border-stone-700">
                    <h4 className="text-xs font-black text-yellow-400 uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                      <span>🍟 3-Step Custom Fry Cone Prices</span>
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      {frySizes.map((size) => (
                        <div key={size.id} className="bg-stone-900 p-2.5 rounded-xl border border-stone-700">
                          <div className="text-xs font-bold text-stone-200">{size.name} Cone</div>
                          <div className="text-[10px] text-stone-400">{size.tagline}</div>
                          <div className="mt-2 flex items-center gap-1.5">
                            <span className="text-xs font-bold text-red-400">₹</span>
                            <input
                              type="number"
                              value={size.price}
                              onChange={(e) => handleUpdateFrySizePrice(size.id, Number(e.target.value))}
                              className="w-20 px-2 py-1 bg-stone-800 border border-stone-600 rounded-lg text-xs font-bold text-yellow-300 focus:border-yellow-400 outline-hidden"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Other Menu Items Header */}
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-black text-stone-300 uppercase tracking-wider">
                      Menu Items &amp; Photos ({menuItems.length})
                    </h4>
                    <button
                      onClick={() => {
                        setIsAddingMenuItem(!isAddingMenuItem);
                        setEditingItemId(null);
                      }}
                      className="px-3 py-1.5 bg-yellow-400 hover:bg-yellow-500 text-red-950 font-black rounded-xl text-xs flex items-center gap-1 shadow-2xs transition active:scale-95 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>{isAddingMenuItem ? "Cancel" : "Add New Item"}</span>
                    </button>
                  </div>

                  {/* Add New Item Form with Photo Upload Option */}
                  {isAddingMenuItem && (
                    <div className="bg-stone-800 p-4 rounded-2xl border-2 border-yellow-400/80 space-y-3 animate-fadeIn">
                      <h5 className="text-xs font-black text-yellow-300 flex items-center gap-1">
                        <Plus className="w-4 h-4" />
                        <span>Add New Menu Item</span>
                      </h5>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                        <div>
                          <label className="block text-[10px] text-stone-400 font-bold mb-1">Item Name</label>
                          <input
                            type="text"
                            placeholder="e.g. Schezwan Cheese Toastie"
                            value={newMenuItem.name}
                            onChange={(e) => setNewMenuItem({ ...newMenuItem, name: e.target.value })}
                            className="w-full px-3 py-2 bg-stone-900 border border-stone-700 rounded-xl text-stone-100 font-bold outline-hidden"
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] text-stone-400 font-bold mb-1">Price (₹)</label>
                          <input
                            type="number"
                            placeholder="150"
                            value={newMenuItem.price}
                            onChange={(e) => setNewMenuItem({ ...newMenuItem, price: Number(e.target.value) })}
                            className="w-full px-3 py-2 bg-stone-900 border border-stone-700 rounded-xl text-yellow-300 font-bold outline-hidden"
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] text-stone-400 font-bold mb-1">Category</label>
                          <select
                            value={newMenuItem.category}
                            onChange={(e) => setNewMenuItem({ ...newMenuItem, category: e.target.value as any })}
                            className="w-full px-3 py-2 bg-stone-900 border border-stone-700 rounded-xl text-stone-100 font-bold outline-hidden"
                          >
                            <option value="fries-loaded">Fully Loaded Fries</option>
                            <option value="toasties">Speciality Toasties</option>
                            <option value="coffee">Cold Coffee &amp; Frappe</option>
                          </select>
                        </div>

                        <div>
                          <label className="block text-[10px] text-stone-400 font-bold mb-1">Dietary Tag</label>
                          <select
                            value={newMenuItem.veg ? "veg" : "non-veg"}
                            onChange={(e) => setNewMenuItem({ ...newMenuItem, veg: e.target.value === "veg" })}
                            className="w-full px-3 py-2 bg-stone-900 border border-stone-700 rounded-xl text-stone-100 font-bold outline-hidden"
                          >
                            <option value="veg">🟢 100% Pure Veg</option>
                            <option value="non-veg">🔴 Non-Vegetarian</option>
                          </select>
                        </div>
                      </div>

                      {/* Photo Upload Section */}
                      <div className="bg-stone-900 p-3 rounded-xl border border-stone-700 space-y-2">
                        <label className="block text-[10px] font-bold text-yellow-300 uppercase tracking-wide">
                          📷 Item Photo (Upload or Web Link)
                        </label>

                        <div className="flex items-center gap-3">
                          {newMenuItem.image ? (
                            <img
                              src={newMenuItem.image}
                              alt="Preview"
                              className="w-14 h-14 rounded-xl object-cover border-2 border-yellow-400 shrink-0"
                              onError={(e) => handleImgError(e, newMenuItem.category || "default")}
                            />
                          ) : (
                            <div className="w-14 h-14 rounded-xl bg-stone-800 border border-stone-700 flex items-center justify-center shrink-0 text-stone-500">
                              <ImageIcon className="w-6 h-6" />
                            </div>
                          )}

                          <div className="flex-1 space-y-1.5">
                            {/* Device Photo Upload Input */}
                            <label className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-yellow-400 hover:bg-yellow-500 text-red-950 font-black rounded-lg text-xs cursor-pointer shadow-xs active:scale-95 transition">
                              <Upload className="w-3.5 h-3.5" />
                              <span>Upload Photo from Device</span>
                              <input
                                type="file"
                                accept="image/*"
                                onChange={(e) =>
                                  handlePhotoUpload(e, (dataUrl) =>
                                    setNewMenuItem((prev) => ({ ...prev, image: dataUrl }))
                                  )
                                }
                                className="hidden"
                              />
                            </label>

                            <input
                              type="text"
                              placeholder="Or paste image URL (https://...)"
                              value={newMenuItem.image || ""}
                              onChange={(e) => setNewMenuItem({ ...newMenuItem, image: e.target.value })}
                              className="w-full px-3 py-1.5 bg-stone-800 border border-stone-700 rounded-lg text-stone-200 text-xs outline-hidden"
                            />
                          </div>
                        </div>
                      </div>

                      <div>
                        <label className="block text-[10px] text-stone-400 font-bold mb-1">Description</label>
                        <input
                          type="text"
                          placeholder="Short description of taste, sauces, and toppings..."
                          value={newMenuItem.description}
                          onChange={(e) => setNewMenuItem({ ...newMenuItem, description: e.target.value })}
                          className="w-full px-3 py-2 bg-stone-900 border border-stone-700 rounded-xl text-stone-100 text-xs outline-hidden"
                        />
                      </div>

                      <label className="flex items-center gap-2 text-xs font-bold text-yellow-300 cursor-pointer select-none">
                        <input
                          type="checkbox"
                          checked={Boolean(newMenuItem.isPopular)}
                          onChange={(e) => setNewMenuItem({ ...newMenuItem, isPopular: e.target.checked })}
                          className="rounded border-stone-600 accent-yellow-400 cursor-pointer"
                        />
                        <span>★ Tag as Best Seller (isPopular)</span>
                      </label>

                      <button
                        onClick={handleCreateMenuItem}
                        className="w-full py-2.5 bg-green-600 hover:bg-green-700 text-white font-black rounded-xl text-xs transition active:scale-95 cursor-pointer"
                      >
                        Save &amp; Add to Live Kiosk Menu
                      </button>
                    </div>
                  )}

                  {/* Existing Menu Items List with Edit & Photo Upload */}
                  <div className="space-y-2">
                    {menuItems.map((item) => {
                      const isEditing = editingItemId === item.id;
                      if (isEditing) {
                        return (
                          <div
                            key={item.id}
                            className="bg-stone-800 p-4 rounded-2xl border-2 border-yellow-400 space-y-3 animate-fadeIn"
                          >
                            <div className="flex items-center justify-between border-b border-stone-700 pb-2">
                              <h5 className="text-xs font-black text-yellow-300 flex items-center gap-1">
                                <Edit2 className="w-3.5 h-3.5" />
                                <span>Editing: {item.name}</span>
                              </h5>
                              <button
                                onClick={() => setEditingItemId(null)}
                                className="text-xs text-stone-400 hover:text-white"
                              >
                                Cancel
                              </button>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                              <div>
                                <label className="block text-[10px] text-stone-400 font-bold mb-1">Name</label>
                                <input
                                  type="text"
                                  value={editingItemData.name || ""}
                                  onChange={(e) => setEditingItemData({ ...editingItemData, name: e.target.value })}
                                  className="w-full px-3 py-1.5 bg-stone-900 border border-stone-700 rounded-lg text-stone-100 font-bold"
                                />
                              </div>

                              <div>
                                <label className="block text-[10px] text-stone-400 font-bold mb-1">Price (₹)</label>
                                <input
                                  type="number"
                                  value={editingItemData.price || 0}
                                  onChange={(e) => setEditingItemData({ ...editingItemData, price: Number(e.target.value) })}
                                  className="w-full px-3 py-1.5 bg-stone-900 border border-stone-700 rounded-lg text-yellow-300 font-bold"
                                />
                              </div>
                            </div>

                            {/* Photo Upload inside Edit */}
                            <div className="bg-stone-900 p-2.5 rounded-xl border border-stone-700 space-y-2">
                              <label className="block text-[10px] font-bold text-yellow-300 uppercase">
                                Update Photo (Device File or URL)
                              </label>
                              <div className="flex items-center gap-3">
                                <img
                                  src={editingItemData.image || item.image}
                                  alt="Edit preview"
                                  className="w-12 h-12 rounded-xl object-cover border border-yellow-400 shrink-0"
                                  onError={(e) => handleImgError(e, item.category)}
                                />
                                <div className="flex-1 space-y-1">
                                  <label className="inline-flex items-center gap-1 px-2.5 py-1 bg-yellow-400 text-red-950 font-black rounded-lg text-[11px] cursor-pointer active:scale-95 transition">
                                    <Upload className="w-3 h-3" />
                                    <span>Upload New Photo</span>
                                    <input
                                      type="file"
                                      accept="image/*"
                                      onChange={(e) =>
                                        handlePhotoUpload(e, (dataUrl) =>
                                          setEditingItemData((prev) => ({ ...prev, image: dataUrl }))
                                        )
                                      }
                                      className="hidden"
                                    />
                                  </label>
                                  <input
                                    type="text"
                                    placeholder="Image URL"
                                    value={editingItemData.image || ""}
                                    onChange={(e) => setEditingItemData({ ...editingItemData, image: e.target.value })}
                                    className="w-full px-2 py-1 bg-stone-800 border border-stone-700 rounded-lg text-stone-200 text-[11px]"
                                  />
                                </div>
                              </div>
                            </div>

                            <div>
                              <label className="block text-[10px] text-stone-400 font-bold mb-1">Description</label>
                              <input
                                type="text"
                                value={editingItemData.description || ""}
                                onChange={(e) => setEditingItemData({ ...editingItemData, description: e.target.value })}
                                className="w-full px-3 py-1.5 bg-stone-900 border border-stone-700 rounded-lg text-stone-100 text-xs"
                              />
                            </div>

                            <label className="flex items-center gap-2 text-xs font-bold text-yellow-300 cursor-pointer select-none">
                              <input
                                type="checkbox"
                                checked={Boolean(editingItemData.isPopular)}
                                onChange={(e) => setEditingItemData({ ...editingItemData, isPopular: e.target.checked })}
                                className="rounded border-stone-600 accent-yellow-400 cursor-pointer"
                              />
                              <span>★ Tag as Best Seller (isPopular)</span>
                            </label>

                            <button
                              onClick={handleSaveEditMenuItem}
                              className="w-full py-2 bg-green-600 hover:bg-green-700 text-white font-black rounded-xl text-xs flex items-center justify-center gap-1"
                            >
                              <Save className="w-3.5 h-3.5" />
                              <span>Save Changes to Item</span>
                            </button>
                          </div>
                        );
                      }

                      return (
                        <div
                          key={item.id}
                          className="bg-stone-800 p-3 rounded-2xl border border-stone-700 flex items-center justify-between gap-3"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <img
                              src={item.image}
                              alt={item.name}
                              className="w-12 h-12 rounded-xl object-cover border border-stone-600 shrink-0"
                              onError={(e) => handleImgError(e, item.category)}
                            />
                            <div className="truncate">
                              <div className="flex items-center gap-1.5">
                                <span className="text-[9px] font-black uppercase text-yellow-400 block leading-none">
                                  {item.category.replace("-", " ")}
                                </span>
                                {item.isPopular && (
                                  <span className="text-[9px] font-black uppercase bg-yellow-400 text-red-950 px-1.5 py-0.5 rounded-full leading-none">
                                    ★ Best Seller
                                  </span>
                                )}
                              </div>
                              <h5 className="text-xs font-black text-stone-100 truncate mt-0.5">
                                {item.name}
                              </h5>
                              <p className="text-[10px] text-stone-400 truncate font-medium">
                                {item.description}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            <div className="flex items-center gap-1 bg-stone-900 px-2 py-1 rounded-lg border border-stone-700">
                              <span className="text-xs font-bold text-red-400">₹</span>
                              <input
                                type="number"
                                value={item.price}
                                onChange={(e) => handleUpdatePrice(item.id, Number(e.target.value))}
                                className="w-16 bg-transparent text-xs font-black text-yellow-300 focus:outline-hidden"
                              />
                            </div>

                            <button
                              onClick={() => handleStartEditMenuItem(item)}
                              className="p-1.5 text-stone-400 hover:text-yellow-300 transition cursor-pointer"
                              title="Edit item photo and details"
                            >
                              <Edit2 className="w-4 h-4" />
                            </button>

                            {confirmDeleteItemId === item.id ? (
                              <div className="flex items-center gap-1 bg-red-950/90 border border-red-500 p-1 rounded-xl animate-fadeIn">
                                <span className="text-[10px] text-red-200 font-bold px-1">Delete?</span>
                                <button
                                  onClick={() => handleDeleteMenuItem(item.id)}
                                  className="px-2 py-0.5 bg-red-600 hover:bg-red-700 text-white rounded-lg text-[10px] font-black cursor-pointer shadow-xs"
                                >
                                  Yes
                                </button>
                                <button
                                  onClick={() => setConfirmDeleteItemId(null)}
                                  className="px-2 py-0.5 bg-stone-700 hover:bg-stone-600 text-stone-200 rounded-lg text-[10px] font-bold cursor-pointer"
                                >
                                  No
                                </button>
                              </div>
                            ) : (
                              <button
                                onClick={() => handleDeleteMenuItem(item.id)}
                                className="p-1.5 text-stone-400 hover:text-red-400 transition cursor-pointer"
                                title="Delete item"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* TAB 2: DATE & OPERATING HOURS */}
              {activeTab === "hours" && (
                <div className="space-y-4">
                  <div className="bg-stone-800 p-4 rounded-2xl border border-stone-700 space-y-3">
                    <h4 className="text-xs font-black text-yellow-400 uppercase tracking-wider flex items-center gap-1.5">
                      <Clock className="w-4 h-4" />
                      <span>General Store Operating Hours</span>
                    </h4>

                    <div>
                      <label className="block text-[10px] text-stone-400 font-bold mb-1">
                        Display Timing Text (Shown on Hero &amp; Banner)
                      </label>
                      <input
                        type="text"
                        value={storeHours.defaultHoursText}
                        onChange={(e) =>
                          onSaveStoreHours({ ...storeHours, defaultHoursText: e.target.value })
                        }
                        className="w-full px-3 py-2 bg-stone-900 border border-stone-700 rounded-xl text-yellow-300 font-bold text-xs outline-hidden"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] text-stone-400 font-bold mb-1">
                        Special Announcement / Holiday Notice Banner
                      </label>
                      <input
                        type="text"
                        value={storeHours.specialAnnouncement}
                        onChange={(e) =>
                          onSaveStoreHours({ ...storeHours, specialAnnouncement: e.target.value })
                        }
                        className="w-full px-3 py-2 bg-stone-900 border border-stone-700 rounded-xl text-stone-200 text-xs outline-hidden"
                      />
                    </div>
                  </div>

                  {/* Weekly Schedule */}
                  <div className="bg-stone-800 p-4 rounded-2xl border border-stone-700 space-y-3">
                    <h4 className="text-xs font-black text-stone-300 uppercase tracking-wider">
                      Weekly Schedule (Mon–Sun)
                    </h4>

                    <div className="space-y-2">
                      {storeHours.weeklySchedule.map((dayItem, index) => (
                        <div
                          key={dayItem.day}
                          className="flex items-center justify-between p-2.5 bg-stone-900 rounded-xl border border-stone-700 text-xs"
                        >
                          <span className="font-bold text-stone-200 w-24">{dayItem.day}</span>

                          <div className="flex items-center gap-2">
                            <input
                              type="text"
                              value={dayItem.openTime}
                              onChange={(e) => {
                                const nextSched = [...storeHours.weeklySchedule];
                                nextSched[index].openTime = e.target.value;
                                onSaveStoreHours({ ...storeHours, weeklySchedule: nextSched });
                              }}
                              className="w-20 px-2 py-1 bg-stone-800 border border-stone-700 rounded-lg text-center font-bold text-stone-200 text-[11px]"
                            />
                            <span className="text-stone-500">to</span>
                            <input
                              type="text"
                              value={dayItem.closeTime}
                              onChange={(e) => {
                                const nextSched = [...storeHours.weeklySchedule];
                                nextSched[index].closeTime = e.target.value;
                                onSaveStoreHours({ ...storeHours, weeklySchedule: nextSched });
                              }}
                              className="w-20 px-2 py-1 bg-stone-800 border border-stone-700 rounded-lg text-center font-bold text-stone-200 text-[11px]"
                            />
                          </div>

                          <button
                            onClick={() => {
                              const nextSched = [...storeHours.weeklySchedule];
                              nextSched[index].isOpen = !nextSched[index].isOpen;
                              onSaveStoreHours({ ...storeHours, weeklySchedule: nextSched });
                            }}
                            className={`px-2.5 py-1 rounded-lg text-[10px] font-black uppercase cursor-pointer ${
                              dayItem.isOpen
                                ? "bg-green-600 text-white"
                                : "bg-red-900 text-red-200"
                            }`}
                          >
                            {dayItem.isOpen ? "Open" : "Closed"}
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 3: EDITABLE OUTLETS & LOCATIONS */}
              {activeTab === "outlets" && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-black text-stone-300 uppercase tracking-wider">
                      DIAZI Outlet Locations ({outlets.length})
                    </h4>
                    <button
                      onClick={() => {
                        setIsAddingOutlet(!isAddingOutlet);
                        setEditingOutletId(null);
                      }}
                      className="px-3 py-1.5 bg-yellow-400 hover:bg-yellow-500 text-red-950 font-black rounded-xl text-xs flex items-center gap-1 shadow-2xs transition active:scale-95 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>{isAddingOutlet ? "Cancel" : "Add Outlet"}</span>
                    </button>
                  </div>

                  {/* Add New Outlet Form */}
                  {isAddingOutlet && (
                    <div className="bg-stone-800 p-4 rounded-2xl border-2 border-yellow-400/80 space-y-3 animate-fadeIn">
                      <h5 className="text-xs font-black text-yellow-300 flex items-center gap-1">
                        <Building2 className="w-4 h-4" />
                        <span>Add New Outlet / Branch</span>
                      </h5>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                        <div>
                          <label className="block text-[10px] text-stone-400 font-bold mb-1">Outlet Name</label>
                          <input
                            type="text"
                            placeholder="e.g. DIAZI Express - Sector 17"
                            value={newOutlet.name}
                            onChange={(e) => setNewOutlet({ ...newOutlet, name: e.target.value })}
                            className="w-full px-3 py-2 bg-stone-900 border border-stone-700 rounded-xl text-stone-100 font-bold outline-hidden"
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] text-stone-400 font-bold mb-1">City / Region</label>
                          <input
                            type="text"
                            placeholder="e.g. Chandigarh"
                            value={newOutlet.city}
                            onChange={(e) => setNewOutlet({ ...newOutlet, city: e.target.value })}
                            className="w-full px-3 py-2 bg-stone-900 border border-stone-700 rounded-xl text-stone-100 font-bold outline-hidden"
                          />
                        </div>

                        <div className="sm:col-span-2">
                          <label className="block text-[10px] text-stone-400 font-bold mb-1">Full Address</label>
                          <input
                            type="text"
                            placeholder="e.g. Booth 45, Sector 17 Plaza Market"
                            value={newOutlet.address}
                            onChange={(e) => setNewOutlet({ ...newOutlet, address: e.target.value })}
                            className="w-full px-3 py-2 bg-stone-900 border border-stone-700 rounded-xl text-stone-100 text-xs outline-hidden"
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] text-stone-400 font-bold mb-1">Phone Number</label>
                          <input
                            type="text"
                            placeholder="+91 98765 43210"
                            value={newOutlet.phone}
                            onChange={(e) => setNewOutlet({ ...newOutlet, phone: e.target.value })}
                            className="w-full px-3 py-2 bg-stone-900 border border-stone-700 rounded-xl text-stone-100 text-xs outline-hidden"
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] text-stone-400 font-bold mb-1">Status</label>
                          <select
                            value={newOutlet.status}
                            onChange={(e) => setNewOutlet({ ...newOutlet, status: e.target.value as any })}
                            className="w-full px-3 py-2 bg-stone-900 border border-stone-700 rounded-xl text-stone-100 font-bold outline-hidden"
                          >
                            <option value="open">Open for Business</option>
                            <option value="coming_soon">Coming Soon</option>
                            <option value="closed">Temporarily Closed</option>
                          </select>
                        </div>

                        <div className="sm:col-span-2">
                          <label className="block text-[10px] text-stone-400 font-bold mb-1">Operating Hours Text</label>
                          <input
                            type="text"
                            placeholder="e.g. 11:00 AM – Midnight Daily"
                            value={newOutlet.operatingHours}
                            onChange={(e) => setNewOutlet({ ...newOutlet, operatingHours: e.target.value })}
                            className="w-full px-3 py-2 bg-stone-900 border border-stone-700 rounded-xl text-stone-100 text-xs outline-hidden"
                          />
                        </div>

                        <div className="sm:col-span-2">
                          <label className="block text-[10px] text-stone-400 font-bold mb-1">Google Maps URL</label>
                          <input
                            type="text"
                            placeholder="https://search.google.com/..."
                            value={newOutlet.mapsUrl}
                            onChange={(e) => setNewOutlet({ ...newOutlet, mapsUrl: e.target.value })}
                            className="w-full px-3 py-2 bg-stone-900 border border-stone-700 rounded-xl text-stone-100 text-xs outline-hidden"
                          />
                        </div>
                      </div>

                      <button
                        onClick={handleCreateOutlet}
                        className="w-full py-2.5 bg-green-600 hover:bg-green-700 text-white font-black rounded-xl text-xs transition active:scale-95 cursor-pointer"
                      >
                        Add Outlet Location
                      </button>
                    </div>
                  )}

                  {/* Existing Outlets List with Full Editing Capability */}
                  <div className="space-y-3">
                    {outlets.map((outlet) => {
                      const isEditing = editingOutletId === outlet.id;

                      if (isEditing) {
                        return (
                          <div
                            key={outlet.id}
                            className="bg-stone-800 p-4 rounded-2xl border-2 border-yellow-400 space-y-3 animate-fadeIn"
                          >
                            <div className="flex items-center justify-between border-b border-stone-700 pb-2">
                              <h5 className="text-xs font-black text-yellow-300 flex items-center gap-1">
                                <Edit2 className="w-3.5 h-3.5" />
                                <span>Editing Outlet: {outlet.name}</span>
                              </h5>
                              <button
                                onClick={() => setEditingOutletId(null)}
                                className="text-xs text-stone-400 hover:text-white"
                              >
                                Cancel
                              </button>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                              <div>
                                <label className="block text-[10px] text-stone-400 font-bold mb-1">Outlet Name</label>
                                <input
                                  type="text"
                                  value={editingOutletData.name || ""}
                                  onChange={(e) => setEditingOutletData({ ...editingOutletData, name: e.target.value })}
                                  className="w-full px-3 py-1.5 bg-stone-900 border border-stone-700 rounded-lg text-stone-100 font-bold"
                                />
                              </div>

                              <div>
                                <label className="block text-[10px] text-stone-400 font-bold mb-1">City</label>
                                <input
                                  type="text"
                                  value={editingOutletData.city || ""}
                                  onChange={(e) => setEditingOutletData({ ...editingOutletData, city: e.target.value })}
                                  className="w-full px-3 py-1.5 bg-stone-900 border border-stone-700 rounded-lg text-stone-100 font-bold"
                                />
                              </div>

                              <div className="sm:col-span-2">
                                <label className="block text-[10px] text-stone-400 font-bold mb-1">Address</label>
                                <input
                                  type="text"
                                  value={editingOutletData.address || ""}
                                  onChange={(e) => setEditingOutletData({ ...editingOutletData, address: e.target.value })}
                                  className="w-full px-3 py-1.5 bg-stone-900 border border-stone-700 rounded-lg text-stone-100 text-xs"
                                />
                              </div>

                              <div>
                                <label className="block text-[10px] text-stone-400 font-bold mb-1">Phone</label>
                                <input
                                  type="text"
                                  value={editingOutletData.phone || ""}
                                  onChange={(e) => setEditingOutletData({ ...editingOutletData, phone: e.target.value })}
                                  className="w-full px-3 py-1.5 bg-stone-900 border border-stone-700 rounded-lg text-stone-100 text-xs"
                                />
                              </div>

                              <div>
                                <label className="block text-[10px] text-stone-400 font-bold mb-1">Status</label>
                                <select
                                  value={editingOutletData.status || "open"}
                                  onChange={(e) => setEditingOutletData({ ...editingOutletData, status: e.target.value as any })}
                                  className="w-full px-3 py-1.5 bg-stone-900 border border-stone-700 rounded-lg text-stone-100 font-bold"
                                >
                                  <option value="open">Open for Business</option>
                                  <option value="coming_soon">Coming Soon</option>
                                  <option value="closed">Temporarily Closed</option>
                                </select>
                              </div>

                              <div className="sm:col-span-2">
                                <label className="block text-[10px] text-stone-400 font-bold mb-1">Operating Hours</label>
                                <input
                                  type="text"
                                  value={editingOutletData.operatingHours || ""}
                                  onChange={(e) => setEditingOutletData({ ...editingOutletData, operatingHours: e.target.value })}
                                  className="w-full px-3 py-1.5 bg-stone-900 border border-stone-700 rounded-lg text-stone-100 text-xs"
                                />
                              </div>

                              <div className="sm:col-span-2">
                                <label className="block text-[10px] text-stone-400 font-bold mb-1">Google Maps URL</label>
                                <input
                                  type="text"
                                  value={editingOutletData.mapsUrl || ""}
                                  onChange={(e) => setEditingOutletData({ ...editingOutletData, mapsUrl: e.target.value })}
                                  className="w-full px-3 py-1.5 bg-stone-900 border border-stone-700 rounded-lg text-stone-100 text-xs"
                                />
                              </div>
                            </div>

                            <button
                              onClick={handleSaveEditOutlet}
                              className="w-full py-2 bg-green-600 hover:bg-green-700 text-white font-black rounded-xl text-xs flex items-center justify-center gap-1 cursor-pointer"
                            >
                              <Save className="w-3.5 h-3.5" />
                              <span>Save Changes to Outlet</span>
                            </button>
                          </div>
                        );
                      }

                      return (
                        <div
                          key={outlet.id}
                          className="bg-stone-800 p-3.5 rounded-2xl border border-stone-700 flex items-start justify-between gap-3"
                        >
                          <div>
                            <div className="flex items-center gap-2">
                              <h5 className="text-xs font-black text-stone-100">{outlet.name}</h5>
                              {outlet.isPrimary && (
                                <span className="text-[9px] font-black bg-red-600 text-yellow-200 px-1.5 py-0.2 rounded-full uppercase">
                                  Primary
                                </span>
                              )}
                              {outlet.status === "coming_soon" && (
                                <span className="text-[9px] font-black bg-amber-500 text-white px-1.5 py-0.2 rounded-full uppercase">
                                  Coming Soon
                                </span>
                              )}
                            </div>
                            <p className="text-[11px] text-stone-400 mt-1">{outlet.address}, {outlet.city}</p>
                            <p className="text-[10px] text-stone-500 font-bold mt-0.5">📞 {outlet.phone} • 🕒 {outlet.operatingHours}</p>
                          </div>

                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              onClick={() => handleStartEditOutlet(outlet)}
                              className="p-1.5 text-stone-400 hover:text-yellow-300 transition cursor-pointer"
                              title="Edit outlet details"
                            >
                              <Edit2 className="w-4 h-4" />
                            </button>

                            {confirmDeleteOutletId === outlet.id ? (
                              <div className="flex items-center gap-1 bg-red-950/90 border border-red-500 p-1 rounded-xl animate-fadeIn">
                                <span className="text-[10px] text-red-200 font-bold px-1">Delete?</span>
                                <button
                                  onClick={() => handleDeleteOutlet(outlet.id)}
                                  className="px-2 py-0.5 bg-red-600 hover:bg-red-700 text-white rounded-lg text-[10px] font-black cursor-pointer shadow-xs"
                                >
                                  Yes
                                </button>
                                <button
                                  onClick={() => setConfirmDeleteOutletId(null)}
                                  className="px-2 py-0.5 bg-stone-700 hover:bg-stone-600 text-stone-200 rounded-lg text-[10px] font-bold cursor-pointer"
                                >
                                  No
                                </button>
                              </div>
                            ) : (
                              <button
                                onClick={() => handleDeleteOutlet(outlet.id)}
                                className="p-1.5 text-stone-400 hover:text-red-400 transition cursor-pointer"
                                title="Delete outlet"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
};
