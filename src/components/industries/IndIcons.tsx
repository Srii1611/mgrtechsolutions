/** Outline icons for the Industries pages, on the site's 24×24 grid. */
function Ico({ d, children }: { d?: string; children?: React.ReactNode }) {
  return (
    <svg className="ind-ico" viewBox="0 0 24 24" aria-hidden="true">
      {d ? <path d={d} /> : children}
    </svg>
  );
}

export const Arrow = () => <Ico d="M5 12h14M13 6l6 6-6 6" />;
export const ChevRight = () => <Ico d="m9 6 6 6-6 6" />;
export const ChevLeft = () => <Ico d="m15 6-6 6 6 6" />;
export const Check = () => <Ico d="m5 12 5 5 9-10" />;
export const Plus = () => <Ico d="M12 5v14M5 12h14" />;
export const Lens = () => (
  <Ico>
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5" />
  </Ico>
);
