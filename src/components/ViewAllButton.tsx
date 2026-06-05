"use client";

interface ViewAllButtonProps {
  label?: string;
}

export default function ViewAllButton({ label = "View all →" }: ViewAllButtonProps) {
  return (
    <button
      id="view-all-courses"
      className="text-xs font-medium"
      style={{
        color: "#8b5cf6",
        background: "transparent",
        border: "none",
        cursor: "pointer",
        transition: "opacity 0.2s",
      }}
      onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.7")}
      onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
    >
      {label}
    </button>
  );
}
