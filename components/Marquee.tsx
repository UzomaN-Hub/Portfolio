type Props = { items: string[]; dir: "left" | "right"; big?: boolean; label: string };

/** Pure CSS loop: the track holds two identical halves and slides by exactly one half. */
export function Marquee({ items, dir, big = false, label }: Props) {
  const half = (
    <ul className={`marq-half${big ? " marq-big" : ""}`}>
      {items.map((t) => (
        <li key={t}>
          <span>{t}</span>
          <i aria-hidden="true">/</i>
        </li>
      ))}
    </ul>
  );
  return (
    <div className="marq" role="group" aria-label={label}>
      <div className={`marq-track marq-${dir}`} aria-hidden="true">
        {half}
        {half}
      </div>
      <ul className="sr-only">{items.map((t) => <li key={t}>{t}</li>)}</ul>
    </div>
  );
}
