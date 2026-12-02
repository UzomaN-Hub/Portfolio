export function Btn({ href, children, small = false }: { href: string; children: string; small?: boolean }) {
  return (
    <a href={href} className={`btn${small ? " btn-sm" : ""}`}>
      <span className="roll" data-label={children}>{children}</span>
    </a>
  );
}
