import { PRIORITIES } from "../utils/todos";

export default function PriorityDot({ priority, muted = false }) {
  const config = PRIORITIES[priority];
  if (!config) return null;

  return (
    <span
      className={`h-3 w-3 shrink-0 rounded-full ${config.dot} ${
        muted ? "opacity-40" : ""
      }`}
      title={`${config.label} importance`}
      role="img"
      aria-label={`${config.label} importance`}
    />
  );
}
