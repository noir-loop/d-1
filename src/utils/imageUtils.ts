// Category-based rock-solid fallback images for DIAZI menu items
export const FALLBACK_IMAGES: Record<string, string> = {
  "fries-loaded": "https://images.unsplash.com/photo-1576107232684-1279f3908594?auto=format&fm=webp&fit=crop&w=360&q=75",
  "fries-custom": "https://images.unsplash.com/photo-1541592106381-b31e9677c0e5?auto=format&fm=webp&fit=crop&w=360&q=75",
  toasties: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fm=webp&fit=crop&w=360&q=75",
  coffee: "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fm=webp&fit=crop&w=360&q=75",
  flavour: "https://images.unsplash.com/photo-1585238342024-78d387f4a707?auto=format&fit=crop&w=400&q=80",
  sauce: "https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?auto=format&fit=crop&w=400&q=80",
  default: "https://images.unsplash.com/photo-1576107232684-1279f3908594?auto=format&fm=webp&fit=crop&w=360&q=75",
};

/**
 * Image error handler to ensure no broken images ever show up.
 * If an image fails to load, replaces src with a relevant high-res food image fallback.
 */
export function handleImgError(
  e: React.SyntheticEvent<HTMLImageElement, Event>,
  category: string = "default"
): void {
  const target = e.currentTarget;
  const fallback = FALLBACK_IMAGES[category] || FALLBACK_IMAGES.default;

  // Prevent infinite error loop if fallback itself ever fails
  if (target.src !== fallback) {
    target.onerror = null;
    target.src = fallback;
  }
}
