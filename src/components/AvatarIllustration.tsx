import { useId, useState } from 'react';
import type { TeamMember } from '../data/labData';

interface AvatarIllustrationProps {
  member: Pick<TeamMember, 'name' | 'palette' | 'avatar'> & { imageUrl?: string };
  className?: string;
}

function shade(hex: string, amount: number) {
  const n = parseInt(hex.slice(1), 16);
  const clamp = (v: number) => Math.max(0, Math.min(255, Math.round(v)));
  const r = clamp(((n >> 16) & 255) * (1 + amount));
  const g = clamp(((n >> 8) & 255) * (1 + amount));
  const b = clamp((n & 255) * (1 + amount));
  return `#${((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1)}`;
}

/** Clean editorial vector avatars on a solid pastel field (no external photos to break). */
export function AvatarIllustration({ member, className = '' }: AvatarIllustrationProps) {
  const uid = useId().replace(/:/g, '');
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const customImage = member.imageUrl?.trim();

  if (customImage && failedSrc !== customImage) {
    return (
      <img
        src={customImage}
        alt={`Potret ${member.name}`}
        loading="lazy"
        onError={() => setFailedSrc(customImage)}
        className={`${className} object-cover`}
      />
    );
  }

  const { bg, skin, hair, top, accent } = member.palette;
  const kind = member.avatar;
  const skinDark = shade(skin, -0.16);
  const skinLight = shade(skin, 0.08);
  const topDark = shade(top, -0.2);

  const faceRx = kind === 'nadia' ? 29 : 32;
  const faceRy = kind === 'nadia' ? 36 : 39;

  return (
    <svg
      viewBox="0 0 200 200"
      className={className}
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label={`Ilustrasi potret ${member.name}`}
    >
      <defs>
        <radialGradient id={`bg-${uid}`} cx="0.3" cy="0.2" r="0.9">
          <stop offset="0" stopColor={shade(bg, 0.06)} />
          <stop offset="1" stopColor={bg} />
        </radialGradient>
        <linearGradient id={`skin-${uid}`} x1="0.2" y1="0" x2="0.8" y2="1">
          <stop offset="0" stopColor={skinLight} />
          <stop offset="1" stopColor={skin} />
        </linearGradient>
        <linearGradient id={`top-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={top} />
          <stop offset="1" stopColor={topDark} />
        </linearGradient>
        <linearGradient id={`hair-${uid}`} x1="0.2" y1="0" x2="0.8" y2="1">
          <stop offset="0" stopColor={shade(hair, 0.35)} />
          <stop offset="1" stopColor={hair} />
        </linearGradient>
      </defs>

      <rect width="200" height="200" fill={`url(#bg-${uid})`} />
      <circle cx="152" cy="46" r="34" fill="#ffffff" opacity="0.22" />

      {/* Back hair / hijab */}
      {kind === 'clara' && (
        <path
          d="M62 92 C56 48 144 48 138 92 L143 150 C131 158 120 151 117 140 L83 140 C80 151 69 158 57 150 Z"
          fill={`url(#hair-${uid})`}
        />
      )}
      {kind === 'nadia' && (
        <path
          d="M56 98 C54 54 80 38 100 38 C120 38 146 54 144 98 C144 122 142 142 154 164 C132 174 68 174 46 164 C58 142 56 122 56 98 Z"
          fill={`url(#hair-${uid})`}
        />
      )}

      {/* Torso */}
      {kind === 'nadia' ? (
        <>
          <path d="M26 200 C28 162 60 148 100 148 C140 148 172 162 174 200 Z" fill="#F4F6F8" />
          <path d="M84 150 L100 182 L116 150 C111 148 89 148 84 150 Z" fill={top} />
          <path d="M70 154 L92 200 M130 154 L108 200" stroke="#D7DCE3" strokeWidth="2" fill="none" />
        </>
      ) : (
        <path d="M28 200 C30 162 62 147 100 147 C138 147 170 162 172 200 Z" fill={`url(#top-${uid})`} />
      )}

      {/* Neck */}
      {kind !== 'nadia' && <path d="M86 116 L114 116 L115 150 C106 156 94 156 85 150 Z" fill={skinDark} />}

      {/* Collars */}
      {kind === 'adrian' && (
        <>
          <path d="M84 146 L100 162 L116 146 L112 140 L100 152 L88 140 Z" fill="#F4F6F8" />
          <path d="M28 200 C32 170 50 156 76 150 L100 170 L124 150 C150 156 168 170 172 200 Z" fill={`url(#top-${uid})`} />
        </>
      )}
      {kind === 'clara' && <rect x="80" y="126" width="40" height="30" rx="12" fill={shade(top, -0.06)} />}
      {kind === 'rafi' && (
        <>
          <path d="M80 140 L100 150 L120 140 L124 156 L100 162 L76 156 Z" fill={topDark} />
          <line x1="100" y1="160" x2="100" y2="200" stroke={shade(top, -0.35)} strokeWidth="2.2" />
          <rect x="97.5" y="166" width="5" height="9" rx="1.5" fill="#C9CCD3" />
        </>
      )}
      {kind === 'dimas' && (
        <>
          <path d="M84 145 Q100 158 116 145 L120 154 Q100 168 80 154 Z" fill="#F4F6F8" />
          <path d="M72 152 L86 200 M128 152 L114 200" stroke={shade(top, 0.22)} strokeWidth="2" fill="none" />
        </>
      )}

      {/* Ears */}
      {kind !== 'nadia' && (
        <>
          <ellipse cx="68" cy="96" rx="6.5" ry="9" fill={skinDark} />
          <ellipse cx="132" cy="96" rx="6.5" ry="9" fill={skinDark} />
        </>
      )}

      {/* Head */}
      <ellipse cx="100" cy="92" rx={faceRx} ry={faceRy} fill={`url(#skin-${uid})`} />
      <ellipse cx="100" cy="128" rx="20" ry="4" fill={skinDark} opacity="0.25" />

      {/* Beard stubble */}
      {kind === 'rafi' && (
        <path
          d="M69 102 C71 126 87 133 100 133 C113 133 129 126 131 102 C125 116 113 121 100 121 C87 121 75 116 69 102 Z"
          fill={hair}
          opacity="0.32"
        />
      )}

      {/* Front hair */}
      {kind === 'adrian' && (
        <>
          <path
            d="M67 92 C62 60 80 46 102 47 C124 48 140 62 133 92 C130 78 126 71 118 66 C104 73 86 70 75 70 C71 77 69 84 67 92 Z"
            fill={`url(#hair-${uid})`}
          />
          <path d="M67 92 C67 86 68 80 71 76 L73 88 Z" fill="#9A9DA6" />
          <path d="M133 92 C133 86 132 80 129 76 L127 88 Z" fill="#9A9DA6" />
        </>
      )}
      {kind === 'clara' && (
        <path
          d="M67 90 C66 58 92 48 110 52 C128 56 138 72 133 94 C124 77 108 66 92 70 C82 74 72 81 67 90 Z"
          fill={`url(#hair-${uid})`}
        />
      )}
      {kind === 'rafi' && (
        <path
          d="M66 90 C60 62 76 44 98 46 C112 40 132 48 136 66 C140 76 136 86 134 92 C128 76 118 69 108 71 C100 64 86 71 78 68 C72 72 68 80 66 90 Z"
          fill={`url(#hair-${uid})`}
        />
      )}
      {kind === 'nadia' && (
        <path
          d="M100 52 C82 52 70 66 70 90 C70 110 80 128 100 130 C120 128 130 110 130 90 C130 66 118 52 100 52 Z M100 44 C126 44 140 62 140 90 C140 118 126 138 100 140 C74 138 60 118 60 90 C60 62 74 44 100 44 Z"
          fill={shade(hair, 0.12)}
          fillRule="evenodd"
        />
      )}
      {kind === 'dimas' && (
        <path
          d="M67 91 C63 60 80 45 100 45 C121 45 137 60 133 91 C129 76 121 67 110 66 C101 66 95 72 86 68 C76 66 71 78 67 91 Z"
          fill={`url(#hair-${uid})`}
        />
      )}

      {/* Brows */}
      {kind !== 'nadia' ? (
        <>
          <path d="M80 83 Q87 79 94 82" stroke={shade(hair, -0.1)} strokeWidth="2.6" strokeLinecap="round" fill="none" />
          <path d="M106 82 Q113 79 120 83" stroke={shade(hair, -0.1)} strokeWidth="2.6" strokeLinecap="round" fill="none" />
        </>
      ) : (
        <>
          <path d="M82 83 Q88 80 94 82" stroke="#2A2B30" strokeWidth="2.2" strokeLinecap="round" fill="none" />
          <path d="M106 82 Q112 80 118 83" stroke="#2A2B30" strokeWidth="2.2" strokeLinecap="round" fill="none" />
        </>
      )}

      {/* Eyes */}
      <ellipse cx="87" cy="94" rx="3.2" ry="3.6" fill="#1D1E22" />
      <ellipse cx="113" cy="94" rx="3.2" ry="3.6" fill="#1D1E22" />
      <circle cx="88.2" cy="92.8" r="0.9" fill="#ffffff" />
      <circle cx="114.2" cy="92.8" r="0.9" fill="#ffffff" />

      {/* Glasses */}
      {kind === 'adrian' && (
        <g stroke="#26272C" strokeWidth="1.8" fill="none">
          <rect x="76" y="87" width="21" height="15" rx="6" />
          <rect x="103" y="87" width="21" height="15" rx="6" />
          <path d="M97 93 Q100 91 103 93" />
        </g>
      )}

      {/* Nose + mouth + cheeks */}
      <path d="M100 98 Q97 107 101 109" stroke={skinDark} strokeWidth="2" strokeLinecap="round" fill="none" />
      <path d="M91 115 Q100 121 109 115" stroke={shade(skin, -0.42)} strokeWidth="2.2" strokeLinecap="round" fill="none" />
      <ellipse cx="80" cy="108" rx="6" ry="3.5" fill="#E58C8C" opacity="0.18" />
      <ellipse cx="120" cy="108" rx="6" ry="3.5" fill="#E58C8C" opacity="0.18" />

      {/* Lab badge accent */}
      <circle cx="142" cy="178" r="5" fill={accent} opacity="0.9" />
    </svg>
  );
}
