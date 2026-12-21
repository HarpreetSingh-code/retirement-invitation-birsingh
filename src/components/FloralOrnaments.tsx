import type { SVGProps } from 'react';

interface CornerFlourishProps extends SVGProps<SVGSVGElement> {
  className?: string;
}

/**
 * Fine antique-gold and soft-lavender botanical corner flourish inspired by luxury
 * engraved invitation cards. Renders crisply at any DPR with zero raster edge artifacts.
 */
export function FloralCornerSprig({ className = '', ...rest }: CornerFlourishProps) {
  return (
    <svg
      viewBox="0 0 220 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
      {...rest}
    >
      {/* Curved antique gold main stem */}
      <path
        d="M16 204C30 148 56 96 106 60C138 37 174 24 206 18"
        stroke="#C99A35"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* Secondary delicate vine */}
      <path
        d="M28 196C62 184 96 164 128 134C152 111 168 84 184 54"
        stroke="#C99A35"
        strokeWidth="1.05"
        strokeOpacity="0.72"
        strokeLinecap="round"
      />
      {/* Fine gold hairline accent branch */}
      <path
        d="M72 90C52 72 44 50 48 26"
        stroke="#C99A35"
        strokeWidth="1"
        strokeOpacity="0.65"
        strokeLinecap="round"
      />

      {/* Lavender blossom cluster along upper arc */}
      <g fill="#D5BDE3" stroke="#8C5FA1" strokeWidth="0.65">
        <ellipse cx="146" cy="36" rx="10" ry="5" transform="rotate(-30 146 36)" />
        <ellipse cx="163" cy="29" rx="9" ry="4.5" transform="rotate(-22 163 29)" />
        <ellipse cx="128" cy="48" rx="10" ry="5" transform="rotate(-38 128 48)" />
        <ellipse cx="110" cy="60" rx="11" ry="5.5" transform="rotate(-42 110 60)" />
        <ellipse cx="179" cy="24" rx="7.5" ry="3.8" transform="rotate(-14 179 24)" />
      </g>

      {/* Deep royal purple buds */}
      <g fill="#54205B" fillOpacity="0.88">
        <ellipse cx="119" cy="40" rx="4.2" ry="2.6" transform="rotate(-62 119 40)" />
        <ellipse cx="96" cy="58" rx="4.8" ry="2.8" transform="rotate(-55 96 58)" />
        <ellipse cx="78" cy="80" rx="5.2" ry="3" transform="rotate(-48 78 80)" />
        <ellipse cx="52" cy="126" rx="4.6" ry="2.8" transform="rotate(-30 52 126)" />
        <ellipse cx="148" cy="108" rx="4" ry="2.4" transform="rotate(-50 148 108)" />
      </g>

      {/* Soft lavender outer side petals */}
      <g fill="#EADCF0" stroke="#9B75AE" strokeWidth="0.65">
        <ellipse cx="64" cy="102" rx="12" ry="5.5" transform="rotate(-40 64 102)" />
        <ellipse cx="44" cy="144" rx="12.5" ry="5.5" transform="rotate(-26 44 144)" />
        <ellipse cx="32" cy="169" rx="11" ry="4.8" transform="rotate(-16 32 169)" />
        <ellipse cx="122" cy="140" rx="10" ry="4.5" transform="rotate(-44 122 140)" />
        <ellipse cx="96" cy="162" rx="10.5" ry="4.8" transform="rotate(-34 96 162)" />
        <ellipse cx="50" cy="48" rx="8.5" ry="4" transform="rotate(-72 50 48)" />
        <ellipse cx="60" cy="68" rx="8.5" ry="4" transform="rotate(-58 60 68)" />
      </g>

      {/* Antique gold foil leaves */}
      <g fill="#C99A35" fillOpacity="0.28" stroke="#C99A35" strokeWidth="0.9">
        <path d="M84 112C100 106 112 108 118 116C106 124 94 122 84 112Z" />
        <path d="M56 160C72 152 84 152 92 158C80 168 68 168 56 160Z" />
        <path d="M138 66C152 58 164 58 172 64C162 72 150 74 138 66Z" />
        <path d="M158 92C168 78 178 72 188 74C182 86 172 94 158 92Z" />
        <path d="M40 94C32 82 32 70 38 62C46 72 46 84 40 94Z" />
      </g>

      {/* Tiny gold berry accents */}
      <g fill="#C99A35">
        <circle cx="192" cy="19" r="2.2" />
        <circle cx="187" cy="46" r="2" />
        <circle cx="136" cy="124" r="1.8" />
        <circle cx="70" cy="180" r="2.1" />
        <circle cx="48" cy="24" r="1.8" />
      </g>
    </svg>
  );
}

interface GoldenDividerProps {
  className?: string;
  tone?: 'gold' | 'light';
}

/**
 * Centered ornamental hairline divider with a delicate diamond-and-leaf medallion.
 */
export function GoldenDivider({ className = '', tone = 'gold' }: GoldenDividerProps) {
  const strokeColor = tone === 'light' ? '#E2BE69' : '#C99A35';
  const fillAccent = tone === 'light' ? '#FFF4D6' : '#54205B';

  return (
    <div
      className={`flex items-center justify-center gap-3 ${className}`}
      aria-hidden="true"
    >
      <span
        className="h-px flex-1 max-w-[110px]"
        style={{
          background: `linear-gradient(to left, ${strokeColor}, transparent)`,
        }}
      />
      <svg
        width="38"
        height="16"
        viewBox="0 0 38 16"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
      >
        <path
          d="M2 8C7 4 11 4 14 8C11 12 7 12 2 8Z"
          stroke={strokeColor}
          strokeWidth="1"
          fill={strokeColor}
          fillOpacity="0.2"
        />
        <path
          d="M36 8C31 4 27 4 24 8C27 12 31 12 36 8Z"
          stroke={strokeColor}
          strokeWidth="1"
          fill={strokeColor}
          fillOpacity="0.2"
        />
        <path
          d="M19 2L24 8L19 14L14 8L19 2Z"
          stroke={strokeColor}
          strokeWidth="1.15"
          fill={fillAccent}
          fillOpacity="0.92"
        />
        <circle cx="19" cy="8" r="1.5" fill={strokeColor} />
      </svg>
      <span
        className="h-px flex-1 max-w-[110px]"
        style={{
          background: `linear-gradient(to right, ${strokeColor}, transparent)`,
        }}
      />
    </div>
  );
}

interface WaxSealEmblemProps {
  monogram: string;
  size?: 'md' | 'lg';
}

/**
 * Embossed royal-purple & antique-gold wax seal emblem centered on the invitation envelope.
 */
export function WaxSealEmblem({ monogram, size = 'lg' }: WaxSealEmblemProps) {
  const dimensionClass =
    size === 'lg' ? 'h-20 w-20 sm:h-24 sm:w-24' : 'h-16 w-16 sm:h-18 sm:w-18';
  const textClass =
    size === 'lg' ? 'text-2xl sm:text-[28px]' : 'text-xl';

  return (
    <div className={`relative flex items-center justify-center ${dimensionClass}`}>
      {/* Soft glowing halo */}
      <span
        aria-hidden="true"
        className="seal-glow-ring absolute -inset-3 rounded-full pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(201,154,53,0.48) 0%, rgba(201,154,53,0.18) 50%, transparent 74%)',
        }}
      />
      {/* Organic wax seal silhouette with metallic rim */}
      <div
        className="relative flex h-full w-full items-center justify-center rounded-full shadow-[0_8px_22px_rgba(53,20,59,0.42),inset_0_2px_4px_rgba(255,232,175,0.45),inset_0_-4px_8px_rgba(28,8,31,0.65)]"
        style={{
          background:
            'radial-gradient(circle at 32% 28%, #773380 0%, #54205B 55%, #37103c 100%)',
          border: '2px solid #D9AE4D',
        }}
      >
        <div className="flex h-[80%] w-[80%] items-center justify-center rounded-full border border-[#E2BE69]/70">
          <span
            className={`font-serif font-semibold tracking-[0.12em] text-[#F4DDA0] select-none ${textClass}`}
          >
            {monogram}
          </span>
        </div>
      </div>
    </div>
  );
}
