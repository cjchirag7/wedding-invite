import type { ReactNode } from "react";

interface OrnamentProps {
  className?: string;
}

/**
 * Authentic standalone Jain Emblem (Jain Prateek Chinha / Teen Lok) without
 * any surrounding circular ring:
 * - Outer Teen Lok (Loka) cosmic outline (Urdhva, Madhya & Adho Loka)
 * - Top Siddhashila crescent & Siddha Moksha dot
 * - Three dots of Ratnatraya (Right Faith, Knowledge & Conduct)
 * - Center sacred Jain Swastika (four states of existence)
 * - Lower raised Ahimsa palm with Dharmachakra wheel
 */
export function JainEmblemMedallion({
  className = "w-20 h-20",
  variant = "gold",
}: OrnamentProps & { variant?: "gold" | "maroon" }) {
  const emblemColor = variant === "gold" ? "#F4DC9F" : "#711F2C";
  const emblemAccent = variant === "gold" ? "#E7C37B" : "#B38A45";
  const innerFill =
    variant === "gold" ? "rgba(74,21,32,0.45)" : "rgba(243,232,212,0.52)";

  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      className={className}
      role="img"
      aria-label="Sacred Jain Teen Lok Emblem (Jain Prateek Chinha)"
    >
      {/* Authentic Jain Teen Lok (Loka) Silhouette — clean, stand-alone */}
      <path
        d="M38 10 H82 L89 39 L76 57 L93 110 H27 L44 57 L31 39 Z"
        stroke={emblemColor}
        strokeWidth="2.6"
        strokeLinejoin="round"
        fill={innerFill}
      />

      {/* Siddhashila (curved crescent arc) & Siddha Moksha dot */}
      <path
        d="M48 23 Q60 30 72 23"
        stroke={emblemColor}
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <circle cx="60" cy="17.5" r="2.8" fill={emblemColor} />

      {/* Ratnatraya (Three Jewels dots) */}
      <circle cx="51.5" cy="34" r="2.2" fill={emblemAccent} />
      <circle cx="60" cy="34" r="2.2" fill={emblemAccent} />
      <circle cx="68.5" cy="34" r="2.2" fill={emblemAccent} />

      {/* Sacred Jain Swastika */}
      <path
        d="M60 42 V61 M50.5 51.5 H69.5 M60 42 H69.5 M69.5 51.5 V61 M60 61 H50.5 M50.5 51.5 V42"
        stroke={emblemColor}
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Raised Ahimsa Palm with Dharmachakra Wheel in Lower Loka */}
      <path
        d="M49 87 V72.5 C49 70 52.5 70 52.5 72.5 V82 M52.5 82 V69 C52.5 66.5 56.5 66.5 56.5 69 V81 M56.5 81 V68 C56.5 65.5 60.5 65.5 60.5 68 V81 M60.5 81 V70.5 C60.5 68 64.2 68 64.2 70.5 V83.5 C66.5 81 70 81 71.4 83.2 C72.6 85.2 69.2 92 67 98 C65.8 101 64 103.2 64 104.5 H51.8 C51.8 101.5 48.5 97.2 47.8 92.4 C47.3 89 47.8 86.6 49 87 Z"
        stroke={emblemAccent}
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="58.5" cy="91.8" r="5.8" stroke={emblemColor} strokeWidth="1.8" />
      <circle cx="58.5" cy="91.8" r="1.5" fill={emblemColor} />
    </svg>
  );
}

/**
 * Authentic Jain Ahimsa symbol (raised palm of fearlessness with Dharmachakra wheel).
 */
export function AhimsaSymbol({ className = "w-10 h-10" }: OrnamentProps) {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      className={className}
      role="img"
      aria-label="Jain Ahimsa symbol"
    >
      {/* Palm silhouette */}
      <path
        d="M27 42 V22 C27 19.5 31 19.5 31 22 V35 M31 35 V16 C31 13.5 35.5 13.5 35.5 16 V34 M35.5 34 V14 C35.5 11.5 40.5 11.5 40.5 14 V34 M40.5 34 V17 C40.5 14.5 45 14.5 45 17 V37 C47.5 34.5 52 33 54 35.5 C56 38 51.5 45 48.5 51 C46 56 44 62 44 66 H29 C29 61 25 56 23.5 49 C22 42 23 36 27 36 Z"
        stroke="#B38A45"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="#FFF8EB"
        fillOpacity="0.6"
      />
      {/* Dharmachakra in center of palm */}
      <circle cx="37.5" cy="47" r="7.5" stroke="#711F2C" strokeWidth="1.3" />
      <circle cx="37.5" cy="47" r="2" fill="#B38A45" />
      {Array.from({ length: 8 }).map((_, idx) => (
        <line
          key={idx}
          x1="37.5"
          y1="39.8"
          x2="37.5"
          y2="45"
          stroke="#711F2C"
          strokeWidth="0.9"
          transform={`rotate(${idx * 45} 37.5 47)`}
        />
      ))}
    </svg>
  );
}

/**
 * Delicate Indian floral corner filigree in antique gold, soft peach, and sage foliage.
 */
export function FloralCorner({
  className = "w-16 h-16",
  variant = "light",
}: OrnamentProps & { variant?: "light" | "dark" }) {
  const gold = variant === "dark" ? "#E7C37B" : "#B38A45";
  const petal = variant === "dark" ? "#E8B9A1" : "#D59A48";
  const leaf = variant === "dark" ? "#99A68B" : "#78856A";

  return (
    <svg
      viewBox="0 0 96 96"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      {/* Corner frame lines */}
      <path
        d="M8 88 V16 C8 11.5 11.5 8 16 8 H88"
        stroke={gold}
        strokeWidth="1.3"
        strokeOpacity="0.85"
      />
      <path
        d="M14 74 V18 C14 15.8 15.8 14 18 14 H74"
        stroke={gold}
        strokeWidth="0.7"
        strokeOpacity="0.55"
      />
      {/* Corner lotus blossom */}
      <g transform="translate(22, 22)">
        <circle cx="0" cy="0" r="3.5" fill={gold} />
        <path
          d="M0 -13 C4 -8 4 -3 0 0 C-4 -3 -4 -8 0 -13 Z"
          fill={petal}
          fillOpacity="0.6"
          stroke={gold}
          strokeWidth="0.7"
        />
        <path
          d="M13 0 C8 4 3 4 0 0 C3 -4 8 -4 13 0 Z"
          fill={petal}
          fillOpacity="0.6"
          stroke={gold}
          strokeWidth="0.7"
        />
        <path
          d="M9.5 9.5 C4.5 9 1.5 5.5 0 0 C5.5 1.5 9 4.5 9.5 9.5 Z"
          fill={petal}
          fillOpacity="0.48"
          stroke={gold}
          strokeWidth="0.7"
        />
        <path
          d="M0 13 C-4 8 -4 3 0 0 C4 3 4 8 0 13 Z"
          fill={petal}
          fillOpacity="0.42"
          stroke={gold}
          strokeWidth="0.7"
        />
      </g>
      {/* Delicate sage leaves & scrollwork vines */}
      <path
        d="M36 16 C45 14 52 19 60 15"
        stroke={gold}
        strokeWidth="0.9"
        strokeLinecap="round"
      />
      <path
        d="M44 16 C47 21 53 22 57 18 C52 16 48 15 44 16 Z"
        fill={leaf}
        fillOpacity="0.55"
      />
      <path
        d="M16 36 C14 45 19 52 15 60"
        stroke={gold}
        strokeWidth="0.9"
        strokeLinecap="round"
      />
      <path
        d="M16 44 C21 47 22 53 18 57 C16 52 15 48 16 44 Z"
        fill={leaf}
        fillOpacity="0.55"
      />
      {/* Tiny gold pearl buds */}
      <circle cx="67" cy="14" r="1.8" fill={gold} fillOpacity="0.8" />
      <circle cx="14" cy="67" r="1.8" fill={gold} fillOpacity="0.8" />
      <circle cx="38" cy="38" r="1.4" fill={petal} fillOpacity="0.75" />
    </svg>
  );
}

/**
 * Traditional festive floral & foliage toran garland across the top edge.
 */
export function FloralToran({ className = "w-full h-14" }: OrnamentProps) {
  const swags = [0, 1, 2, 3, 4, 5];

  return (
    <svg
      viewBox="0 0 720 68"
      fill="none"
      preserveAspectRatio="xMidYMin slice"
      className={className}
      aria-hidden="true"
    >
      {/* Top golden cord */}
      <line
        x1="0"
        y1="4"
        x2="720"
        y2="4"
        stroke="#B38A45"
        strokeWidth="1.5"
        strokeOpacity="0.75"
      />
      {swags.map((i) => {
        const x = i * 120;
        return (
          <g key={i} transform={`translate(${x}, 0)`}>
            {/* Scalloped floral swag */}
            <path
              d="M0 4 Q60 44 120 4"
              stroke="#B38A45"
              strokeWidth="1.2"
              strokeOpacity="0.75"
            />
            <path
              d="M8 4 Q60 36 112 4"
              stroke="#78856A"
              strokeWidth="1"
              strokeOpacity="0.55"
              strokeDasharray="3 4"
            />
            {/* Foliage leaves along swag */}
            <ellipse
              cx="26"
              cy="16"
              rx="6"
              ry="2.6"
              transform="rotate(24 26 16)"
              fill="#78856A"
              fillOpacity="0.55"
            />
            <ellipse
              cx="94"
              cy="16"
              rx="6"
              ry="2.6"
              transform="rotate(-24 94 16)"
              fill="#78856A"
              fillOpacity="0.55"
            />
            {/* Soft peach & saffron marigold blossoms */}
            <circle
              cx="42"
              cy="22"
              r="4.2"
              fill="#E8B9A1"
              stroke="#B38A45"
              strokeWidth="0.7"
            />
            <circle
              cx="78"
              cy="22"
              r="4.2"
              fill="#E8B9A1"
              stroke="#B38A45"
              strokeWidth="0.7"
            />
            <circle
              cx="60"
              cy="26"
              r="5.5"
              fill="#D59A48"
              fillOpacity="0.85"
              stroke="#711F2C"
              strokeWidth="0.7"
            />
            <circle cx="60" cy="26" r="2" fill="#FFF8EB" />
            {/* Tiny hanging golden drop */}
            <line
              x1="60"
              y1="32"
              x2="60"
              y2="46"
              stroke="#B38A45"
              strokeWidth="0.9"
              strokeOpacity="0.7"
            />
            <path
              d="M60 46 L63.5 52 L60 56 L56.5 52 Z"
              fill="#D59A48"
              fillOpacity="0.85"
            />
            {/* Join bead */}
            {i > 0 && (
              <>
                <line
                  x1="0"
                  y1="4"
                  x2="0"
                  y2="24"
                  stroke="#B38A45"
                  strokeWidth="0.9"
                  strokeOpacity="0.6"
                />
                <circle cx="0" cy="26" r="2.8" fill="#711F2C" fillOpacity="0.75" />
              </>
            )}
          </g>
        );
      })}
    </svg>
  );
}

/**
 * Hanging traditional brass temple bell with subtle optional sway.
 */
export function HangingTempleBell({
  className = "w-9 h-28",
  chainHeight = 52,
}: OrnamentProps & { chainHeight?: number }) {
  return (
    <svg
      viewBox="0 0 48 136"
      fill="none"
      className={`${className} bell-gentle`}
      aria-hidden="true"
    >
      {/* Delicate chain */}
      <line
        x1="24"
        y1="0"
        x2="24"
        y2={chainHeight}
        stroke="#B38A45"
        strokeWidth="1.2"
        strokeDasharray="3 2.5"
      />
      {/* Top lotus ring */}
      <circle
        cx="24"
        cy={chainHeight + 4}
        r="3.5"
        stroke="#B38A45"
        strokeWidth="1.2"
        fill="#FFF8EB"
      />
      {/* Carved bell crown */}
      <path
        d={`M20 ${chainHeight + 9} H28 L26 ${chainHeight + 16} H22 Z`}
        fill="#D59A48"
      />
      {/* Bell dome */}
      <path
        d={`M24 ${chainHeight + 14} C15 ${chainHeight + 17} 13 ${chainHeight + 32} 9 ${chainHeight + 44} H39 C35 ${chainHeight + 32} 33 ${chainHeight + 17} 24 ${chainHeight + 14} Z`}
        fill="url(#bellGoldGrad)"
        stroke="#8C6526"
        strokeWidth="1"
      />
      {/* Bell decorative band */}
      <path
        d={`M12 ${chainHeight + 39} H36`}
        stroke="#FFF8EB"
        strokeWidth="0.9"
        strokeOpacity="0.7"
      />
      {/* Bell rim & clapper */}
      <ellipse
        cx="24"
        cy={chainHeight + 44.5}
        rx="15"
        ry="2.5"
        fill="#B38A45"
      />
      <circle cx="24" cy={chainHeight + 49} r="2.6" fill="#711F2C" />
      <defs>
        <linearGradient id="bellGoldGrad" x1="9" y1="0" x2="39" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#A67A34" />
          <stop offset="38%" stopColor="#F0D18D" />
          <stop offset="70%" stopColor="#C89341" />
          <stop offset="100%" stopColor="#8E6728" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/**
 * Ornamental antique-gold divider with central temple diamond lotus motif.
 */
export function OrnamentalDivider({
  className = "w-56 h-6",
  variant = "light",
}: OrnamentProps & { variant?: "light" | "dark" }) {
  const stroke = variant === "dark" ? "#E7C37B" : "#B38A45";
  const accent = variant === "dark" ? "#E8B9A1" : "#711F2C";

  return (
    <svg
      viewBox="0 0 260 28"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <line
        x1="6"
        y1="14"
        x2="98"
        y2="14"
        stroke={stroke}
        strokeWidth="0.9"
        strokeOpacity="0.75"
      />
      <line
        x1="162"
        y1="14"
        x2="254"
        y2="14"
        stroke={stroke}
        strokeWidth="0.9"
        strokeOpacity="0.75"
      />
      {/* Side scrolls */}
      <circle cx="104" cy="14" r="2.2" fill={stroke} />
      <circle cx="156" cy="14" r="2.2" fill={stroke} />
      <path
        d="M112 14 L120 8 L130 3 L140 8 L148 14 L140 20 L130 25 L120 20 Z"
        stroke={stroke}
        strokeWidth="1.1"
        fill={accent}
        fillOpacity={variant === "dark" ? "0.22" : "0.1"}
      />
      <path
        d="M130 8 L136 14 L130 20 L124 14 Z"
        fill={stroke}
      />
      <circle cx="130" cy="14" r="2" fill={variant === "dark" ? "#4A1520" : "#FFF8EB"} />
    </svg>
  );
}

/**
 * Scalloped Kundalpur-inspired Jain temple cusped arch frame for portraits or sacred vignettes.
 */
export function TempleArchFrame({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`relative mx-auto ${className}`}>
      {/* Outer decorative arch SVG */}
      <svg
        viewBox="0 0 320 400"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        {/* Outer thin border */}
        <path
          d="M12 390 V134 C12 72 68 42 126 30 C142 26 154 18 160 10 C166 18 178 26 194 30 C252 42 308 72 308 134 V390 Z"
          stroke="#B38A45"
          strokeWidth="1.5"
          strokeOpacity="0.85"
        />
        {/* Inner scalloped temple cusp arch */}
        <path
          d="M22 382 V140 C22 120 34 106 46 98 C44 82 60 66 78 64 C84 48 104 38 124 42 C136 28 150 22 160 18 C170 22 184 28 196 42 C216 38 236 48 242 64 C260 66 276 82 274 98 C286 106 298 120 298 140 V382 Z"
          stroke="#D59A48"
          strokeWidth="1.15"
          strokeOpacity="0.9"
        />
        {/* Kalash finial at top of arch */}
        <circle cx="160" cy="8" r="3" fill="#D59A48" />
        {/* Pillar base pedestals */}
        <rect x="8" y="382" width="20" height="8" rx="1" fill="#B38A45" fillOpacity="0.25" stroke="#B38A45" strokeWidth="0.9" />
        <rect x="292" y="382" width="20" height="8" rx="1" fill="#B38A45" fillOpacity="0.25" stroke="#B38A45" strokeWidth="0.9" />
      </svg>

      <div className="relative px-7 pt-12 pb-6">{children}</div>
    </div>
  );
}

/**
 * Subtle carved sandstone-and-gold temple pillar edges on desktop screens.
 */
export function CarvedPillarEdge({ side }: { side: "left" | "right" }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none fixed top-0 bottom-0 z-10 hidden w-12 xl:block ${
        side === "left" ? "left-0" : "right-0 scale-x-[-1]"
      }`}
    >
      <svg
        viewBox="0 0 48 900"
        fill="none"
        preserveAspectRatio="none"
        className="h-full w-full opacity-55"
      >
        <rect x="0" y="0" width="48" height="900" fill="url(#pillarShade)" />
        <line x1="36" y1="0" x2="36" y2="900" stroke="#B38A45" strokeWidth="1" strokeOpacity="0.55" />
        <line x1="42" y1="0" x2="42" y2="900" stroke="#B38A45" strokeWidth="0.6" strokeOpacity="0.35" />
        {/* Repeating carved diamond flutes */}
        {Array.from({ length: 14 }).map((_, idx) => {
          const y = 32 + idx * 62;
          return (
            <g key={idx} transform={`translate(18, ${y})`}>
              <path
                d="M0 -14 L10 0 L0 14 L-10 0 Z"
                stroke="#B38A45"
                strokeWidth="0.8"
                strokeOpacity="0.45"
              />
              <circle cx="0" cy="0" r="2.2" fill="#B38A45" fillOpacity="0.35" />
            </g>
          );
        })}
        <defs>
          <linearGradient id="pillarShade" x1="0" y1="0" x2="48" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#F3E8D4" stopOpacity="0.9" />
            <stop offset="75%" stopColor="#F3E8D4" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#FFF8EB" stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}
