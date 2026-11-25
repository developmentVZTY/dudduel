import type { ElementType } from "react";

type LinesProps = {
  as?: ElementType;
  /** One entry per line. Breaks are set by hand, as in print. */
  lines: string[];
  className?: string;
  /** Seconds to wait before the lines rise. */
  delay?: number;
  id?: string;
};

/**
 * A headline whose lines rise from behind a mask as it enters the viewport.
 * Renders plain text when motion is off.
 */
export function Lines({ as: Tag = "h2", lines, className, delay, id }: LinesProps) {
  return (
    <Tag className={className} id={id} data-lines data-delay={delay}>
      {lines.map((line, index) => (
        <span className="line" key={index}>
          <span className="line-inner">
            {line}
            {index < lines.length - 1 ? " " : null}
          </span>
        </span>
      ))}
    </Tag>
  );
}
