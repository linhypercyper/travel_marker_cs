interface MapModeToggleProps {
  mode: "globe3d" | "flat2d";
  onChange: (mode: "globe3d" | "flat2d") => void;
}

export function MapModeToggle({ mode, onChange }: MapModeToggleProps) {
  return (
    <div className="mode-toggle" role="group" aria-label="Map mode">
      <button
        type="button"
        className={`mode-toggle__button ${mode === "globe3d" ? "is-active" : ""}`}
        onClick={() => onChange("globe3d")}
      >
        3D Globe
      </button>
      <button
        type="button"
        className={`mode-toggle__button ${mode === "flat2d" ? "is-active" : ""}`}
        onClick={() => onChange("flat2d")}
      >
        2D Map
      </button>
    </div>
  );
}
