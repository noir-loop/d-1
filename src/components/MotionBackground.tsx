import React from "react";

export const MotionBackground: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none overflow-hidden z-0 select-none"
      style={{ contain: "strict" }}
    >
      {/* Warm Golden Yellow & Tomato Red Subtle Ambient Static Background */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-10%,rgba(243,198,78,0.18),transparent_70%),radial-gradient(ellipse_60%_45%_at_100%_40%,rgba(200,60,39,0.08),transparent_65%),radial-gradient(ellipse_60%_45%_at_0%_80%,rgba(243,198,78,0.14),transparent_70%)]" />
    </div>
  );
};
