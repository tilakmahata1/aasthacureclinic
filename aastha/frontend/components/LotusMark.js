'use client';

/**
 * The clinic's signature visual: a hand-drawn line-art lotus that "blooms"
 * on load, echoing the logo's outline lotus. Used as a section marker
 * and ambient background motif throughout the site.
 */
export default function LotusMark({ className = '', animate = true }) {
  return (
    <svg
      viewBox="0 0 120 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <g className={animate ? 'animate-bloom' : ''} style={{ transformOrigin: '60px 70px' }}>
        <path
          d="M60 20C60 20 68 42 68 58C68 68.5 64.4 76 60 76C55.6 76 52 68.5 52 58C52 42 60 20 60 20Z"
          stroke="currentColor"
          strokeWidth="1.6"
          className="text-gold-500"
        />
        <path
          d="M60 30C60 30 42 40 34 52C28.5 60.2 30 68 34.5 70.5C39 73 46 70 51 62C56.5 53 60 30 60 30Z"
          stroke="currentColor"
          strokeWidth="1.6"
          className="text-forest-600"
        />
        <path
          d="M60 30C60 30 78 40 86 52C91.5 60.2 90 68 85.5 70.5C81 73 74 70 69 62C63.5 53 60 30 60 30Z"
          stroke="currentColor"
          strokeWidth="1.6"
          className="text-forest-600"
        />
        <path
          d="M58 38C58 38 34 42 22 54C15 61 15.5 70 21 73.5C26.5 77 35.5 74.5 42 65C49 55 58 38 58 38Z"
          stroke="currentColor"
          strokeWidth="1.6"
          className="text-gold-400"
        />
        <path
          d="M62 38C62 38 86 42 98 54C105 61 104.5 70 99 73.5C93.5 77 84.5 74.5 78 65C71 55 62 38 62 38Z"
          stroke="currentColor"
          strokeWidth="1.6"
          className="text-gold-400"
        />
        <path
          d="M30 78C40 84 50 86 60 86C70 86 80 84 90 78"
          stroke="currentColor"
          strokeWidth="1.6"
          className="text-forest-700"
        />
        <path
          d="M34 78C34 78 38 84 46 85"
          stroke="currentColor"
          strokeWidth="1.4"
          className="text-forest-700"
        />
        <path
          d="M86 78C86 78 82 84 74 85"
          stroke="currentColor"
          strokeWidth="1.4"
          className="text-forest-700"
        />
      </g>
    </svg>
  );
}
