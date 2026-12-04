import type { MenuArt as ArtKey } from '@/data/nav-menu';

/**
 * Small looping drawings for the Services mega-menu, one per service, each
 * based on that service page's hero art. Decorative (aria-hidden); colours
 * come from tokens via mega-menu.css. Reduced motion holds them still.
 */
export default function MenuArt({ art }: { art: ArtKey }) {
  return (
    <svg viewBox="0 0 320 116" aria-hidden="true" focusable="false">
      {DRAWINGS[art]}
    </svg>
  );
}

const DRAWINGS: Record<ArtKey, React.ReactNode> = {
  // Website Design: a phone that rings.
  web: (
    <>
      <circle className="mm-ring mm-a" cx="160" cy="58" r="34" opacity=".5" />
      <circle className="mm-ring mm-d mm-a" cx="160" cy="58" r="34" opacity=".5" />
      <g className="mm-shake">
        <rect className="mm-s" x="142" y="24" width="36" height="68" rx="7" />
        <path className="mm-s" d="M154 30h12" />
        <rect className="mm-f" x="148" y="40" width="24" height="5" rx="2" />
        <rect className="mm-t-mist" x="148" y="50" width="18" height="3" rx="1.5" opacity=".6" />
        <rect className="mm-t-mist" x="148" y="57" width="21" height="3" rx="1.5" opacity=".6" />
        <rect className="mm-f" x="148" y="72" width="24" height="9" rx="4.5" />
      </g>
    </>
  ),
  // SEO: map contours with a pin and a ripple.
  seo: (
    <>
      <path className="mm-s" opacity=".45" d="M20 90c40-20 70 6 110-10s70-40 120-26 60 10 60 10" />
      <path className="mm-s" opacity=".35" d="M10 70c50-24 80 2 120-14s60-36 110-22 70 8 70 8" />
      <path className="mm-s" opacity=".25" d="M30 46c40-14 80 4 110-8s60-26 100-16 60 6 60 6" />
      <circle className="mm-ripple mm-a" cx="176" cy="60" r="16" />
      <g className="mm-drop">
        <path className="mm-f" d="M176 30c-9 0-15 7-15 15 0 11 15 24 15 24s15-13 15-24c0-8-6-15-15-15z" />
        <circle className="mm-bg" cx="176" cy="45" r="5" />
      </g>
    </>
  ),
  // E-commerce: orders arriving at every hour.
  shop: (
    <>
      {[
        ['6:12 AM', 'New order · 2 items', 18, '0s'],
        ['1:47 PM', 'New order · 1 item', 47, '1.2s'],
        ['11:03 PM', 'New order · 3 items', 76, '2.4s'],
      ].map(([time, text, y, delay]) => (
        <g key={time as string} className="mm-slide" style={{ animationDelay: delay as string }}>
          <rect className="mm-s" x="70" y={y as number} width="180" height="22" rx="6" />
          <text className="mm-mono mm-f" x="82" y={(y as number) + 15}>
            {time}
          </text>
          <text className="mm-sans mm-t-cream" x="140" y={(y as number) + 15}>
            {text}
          </text>
        </g>
      ))}
    </>
  ),
  // Google Ads: a radar whose blips light up.
  ads: (
    <>
      <circle className="mm-s" opacity=".35" cx="160" cy="58" r="48" />
      <circle className="mm-s" opacity=".35" cx="160" cy="58" r="32" />
      <circle className="mm-s" opacity=".35" cx="160" cy="58" r="16" />
      <g className="mm-sweep">
        <path className="mm-f" d="M160 58 L160 10 A48 48 0 0 1 201 34 Z" opacity=".18" />
        <path className="mm-a" d="M160 58 L160 10" />
      </g>
      <circle className="mm-blip mm-f" cx="186" cy="34" r="4" style={{ animationDelay: '.3s' }} />
      <circle className="mm-blip mm-f" cx="134" cy="76" r="4" style={{ animationDelay: '1.6s' }} />
      <circle className="mm-blip mm-f" cx="190" cy="80" r="4" style={{ animationDelay: '2.3s' }} />
    </>
  ),
  // Social: a tilted tile wall with hearts.
  social: (
    <>
      <g transform="translate(96 14) skewX(-8)">
        <rect className="mm-s" x="0" y="0" width="38" height="38" rx="6" />
        <rect className="mm-s" x="46" y="0" width="38" height="38" rx="6" />
        <rect className="mm-tile" x="92" y="0" width="38" height="38" rx="6" />
        <rect className="mm-tile" x="0" y="46" width="38" height="38" rx="6" />
        <rect className="mm-s" x="46" y="46" width="38" height="38" rx="6" />
        <rect className="mm-s" x="92" y="46" width="38" height="38" rx="6" />
      </g>
      {[
        ['M112 40c-3-4-9-2-9 3 0 4 9 9 9 9s9-5 9-9c0-5-6-7-9-3z', '.2s'],
        ['M206 34c-3-4-9-2-9 3 0 4 9 9 9 9s9-5 9-9c0-5-6-7-9-3z', '1.1s'],
        ['M160 82c-3-4-9-2-9 3 0 4 9 9 9 9s9-5 9-9c0-5-6-7-9-3z', '1.9s'],
      ].map(([d, delay]) => (
        <path key={delay} className="mm-heart mm-f" d={d} style={{ animationDelay: delay }} />
      ))}
    </>
  ),
  // AI Automation: a missed call gets an instant reply.
  ai: (
    <>
      <g className="mm-slide mm-slow">
        <rect className="mm-tile" x="40" y="18" width="130" height="24" rx="12" />
        <text className="mm-sans mm-t-cream" x="54" y="34">
          Missed call · 9:42 PM
        </text>
      </g>
      <g className="mm-slide mm-slow" style={{ animationDelay: '1s' }}>
        <rect className="mm-f" x="150" y="50" width="130" height="24" rx="12" />
        <text className="mm-sans mm-t-ink" x="162" y="66">
          Sorry we missed you!
        </text>
      </g>
      <g className="mm-typing" transform="translate(246 92)">
        <rect className="mm-f" x="-8" y="-8" width="42" height="16" rx="8" opacity=".35" />
        <circle className="mm-t-cream" cx="4" cy="0" r="2.5" />
        <circle className="mm-t-cream" cx="13" cy="0" r="2.5" />
        <circle className="mm-t-cream" cx="22" cy="0" r="2.5" />
      </g>
    </>
  ),
};
