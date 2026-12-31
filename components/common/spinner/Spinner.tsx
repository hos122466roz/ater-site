interface SpinnerProps {
  color?: string;
  size?: number;
}

const Spinner = ({ color, size = 43 }: SpinnerProps) => {
  const compact = size <= 24;
  const smokeColor = color || "var(--secondary)";

  return (
    <span
      className={`oud-smoke${compact ? " oud-smoke--compact" : ""}`}
      style={{
        width: size,
        height: compact ? size : Math.round(size * 1.7),
        ["--oud-smoke" as string]: smokeColor,
      }}
      role="status"
      aria-label="در حال بارگذاری"
    >
      {compact ? null : <span className="oud-smoke__stick" />}
      <span className="oud-smoke__ember" />
      <span className="oud-smoke__wisp oud-smoke__wisp--1" />
      <span className="oud-smoke__wisp oud-smoke__wisp--2" />
      <span className="oud-smoke__wisp oud-smoke__wisp--3" />
      <span className="oud-smoke__wisp oud-smoke__wisp--4" />
      {compact ? null : <span className="oud-smoke__wisp oud-smoke__wisp--5" />}
    </span>
  );
};

export default Spinner;
