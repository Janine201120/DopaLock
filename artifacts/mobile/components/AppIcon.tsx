import React from "react";
import Svg, {
  Circle,
  Ellipse,
  Line,
  Path,
  Rect,
  G,
} from "react-native-svg";

type Props = { name: string; size?: number };

const STROKE = 5.5;
const STROKE_CAP = "round" as const;
const STROKE_JOIN = "round" as const;

function InstagramIcon({ size }: { size: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100">
      <Rect x="0" y="0" width="100" height="100" rx="26" fill="#fdf0f7" />
      <Rect x="22" y="22" width="56" height="56" rx="16" fill="none" stroke="#c9387a" strokeWidth={STROKE} strokeLinecap={STROKE_CAP} strokeLinejoin={STROKE_JOIN} />
      <Circle cx="50" cy="50" r="14" fill="none" stroke="#c9387a" strokeWidth={STROKE} />
      <Circle cx="67" cy="33" r="4" fill="#c9387a" />
    </Svg>
  );
}

function TikTokIcon({ size }: { size: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100">
      <Rect x="0" y="0" width="100" height="100" rx="26" fill="#f0f0f0" />
      <Path
        d="M55 22 L55 62 C55 69 49 74 43 72 C37 70 34 63 38 57 C41 52 48 52 52 54"
        fill="none" stroke="#111" strokeWidth={STROKE} strokeLinecap={STROKE_CAP} strokeLinejoin={STROKE_JOIN}
      />
      <Path
        d="M55 34 C60 36 67 36 73 32"
        fill="none" stroke="#111" strokeWidth={STROKE} strokeLinecap={STROKE_CAP}
      />
    </Svg>
  );
}

function YouTubeIcon({ size }: { size: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100">
      <Rect x="0" y="0" width="100" height="100" rx="26" fill="#fff0f0" />
      <Rect x="12" y="30" width="76" height="44" rx="12" fill="none" stroke="#e00" strokeWidth={STROKE} strokeLinecap={STROKE_CAP} strokeLinejoin={STROKE_JOIN} />
      <Path d="M43 38 L43 62 L65 50 Z" fill="#e00" />
    </Svg>
  );
}

function XIcon({ size }: { size: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100">
      <Rect x="0" y="0" width="100" height="100" rx="26" fill="#f0f0f0" />
      <Line x1="22" y1="22" x2="78" y2="78" stroke="#111" strokeWidth={STROKE} strokeLinecap={STROKE_CAP} />
      <Line x1="78" y1="22" x2="22" y2="78" stroke="#111" strokeWidth={STROKE} strokeLinecap={STROKE_CAP} />
    </Svg>
  );
}

function RedditIcon({ size }: { size: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100">
      <Rect x="0" y="0" width="100" height="100" rx="26" fill="#fff3f0" />
      <Ellipse cx="50" cy="63" rx="28" ry="20" fill="none" stroke="#e04000" strokeWidth={STROKE} strokeLinecap={STROKE_CAP} strokeLinejoin={STROKE_JOIN} />
      <Circle cx="40" cy="59" r="4" fill="#e04000" />
      <Circle cx="60" cy="59" r="4" fill="#e04000" />
      <Path d="M41 71 Q50 78 59 71" fill="none" stroke="#e04000" strokeWidth={4} strokeLinecap={STROKE_CAP} />
      <Path d="M50 43 Q58 36 66 31" fill="none" stroke="#e04000" strokeWidth={4} strokeLinecap={STROKE_CAP} />
      <Circle cx="67" cy="29" r="5" fill="none" stroke="#e04000" strokeWidth={4} />
      <Circle cx="26" cy="57" r="8" fill="none" stroke="#e04000" strokeWidth={4} />
      <Circle cx="74" cy="57" r="8" fill="none" stroke="#e04000" strokeWidth={4} />
    </Svg>
  );
}

function SnapchatIcon({ size }: { size: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100">
      <Rect x="0" y="0" width="100" height="100" rx="26" fill="#fffde6" />
      <Path
        d="M50 18 C37 18 29 28 29 40 L29 58
           C29 58 23 62 23 66 C25 70 30 68 33 66
           C33 70 35 73 39 74 C38 76 37 78 38 80
           C42 82 46 82 50 82 C54 82 58 82 62 80
           C63 78 62 76 61 74 C65 73 67 70 67 66
           C70 68 75 70 77 66 C77 62 71 58 71 58
           L71 40 C71 28 63 18 50 18 Z"
        fill="none" stroke="#c8a000" strokeWidth={STROKE} strokeLinecap={STROKE_CAP} strokeLinejoin={STROKE_JOIN}
      />
    </Svg>
  );
}

function FacebookIcon({ size }: { size: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100">
      <Rect x="0" y="0" width="100" height="100" rx="26" fill="#eef4ff" />
      <Path
        d="M60 18 L54 18 C46 18 42 24 42 32 L42 42 L34 42 L34 54 L42 54 L42 82"
        fill="none" stroke="#1565c0" strokeWidth={STROKE} strokeLinecap={STROKE_CAP} strokeLinejoin={STROKE_JOIN}
      />
      <Line x1="36" y1="48" x2="64" y2="48" stroke="#1565c0" strokeWidth={STROKE} strokeLinecap={STROKE_CAP} />
    </Svg>
  );
}

function LinkedInIcon({ size }: { size: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100">
      <Rect x="0" y="0" width="100" height="100" rx="26" fill="#e8f4fb" />
      <Line x1="24" y1="42" x2="24" y2="80" stroke="#005b99" strokeWidth={STROKE} strokeLinecap={STROKE_CAP} />
      <Circle cx="24" cy="30" r="7" fill="none" stroke="#005b99" strokeWidth={STROKE} />
      <Path
        d="M40 42 L40 80"
        fill="none" stroke="#005b99" strokeWidth={STROKE} strokeLinecap={STROKE_CAP}
      />
      <Path
        d="M40 56 C40 46 76 42 76 60 L76 80"
        fill="none" stroke="#005b99" strokeWidth={STROKE} strokeLinecap={STROKE_CAP} strokeLinejoin={STROKE_JOIN}
      />
    </Svg>
  );
}

function PinterestIcon({ size }: { size: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100">
      <Rect x="0" y="0" width="100" height="100" rx="26" fill="#fff0f2" />
      <Circle cx="50" cy="40" r="22" fill="none" stroke="#c00020" strokeWidth={STROKE} />
      <Path d="M50 55 L50 82" fill="none" stroke="#c00020" strokeWidth={STROKE} strokeLinecap={STROKE_CAP} />
      <Path d="M50 68 L42 80" fill="none" stroke="#c00020" strokeWidth={STROKE} strokeLinecap={STROKE_CAP} />
    </Svg>
  );
}

function DiscordIcon({ size }: { size: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100">
      <Rect x="0" y="0" width="100" height="100" rx="26" fill="#f0f0ff" />
      <Path
        d="M68 26 C61 22 53 20 50 20 C47 20 39 22 32 26
           C24 40 22 53 22 60
           C28 68 37 72 43 72 L46 66
           C43 64 39 62 36 58
           C40 61 45 63 50 63 C55 63 60 61 64 58
           C61 62 57 64 54 66 L57 72
           C63 72 72 68 78 60
           C78 53 76 40 68 26 Z"
        fill="none" stroke="#4a58e0" strokeWidth={STROKE} strokeLinecap={STROKE_CAP} strokeLinejoin={STROKE_JOIN}
      />
      <Ellipse cx="39" cy="50" rx="5" ry="6" fill="#4a58e0" />
      <Ellipse cx="61" cy="50" rx="5" ry="6" fill="#4a58e0" />
    </Svg>
  );
}

function TwitchIcon({ size }: { size: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100">
      <Rect x="0" y="0" width="100" height="100" rx="26" fill="#f5f0ff" />
      <Path
        d="M24 18 L24 62 L38 62 L38 76 L52 62 L76 62 L76 18 Z"
        fill="none" stroke="#7c3aed" strokeWidth={STROKE} strokeLinecap={STROKE_CAP} strokeLinejoin={STROKE_JOIN}
      />
      <Line x1="41" y1="31" x2="41" y2="50" stroke="#7c3aed" strokeWidth={STROKE} strokeLinecap={STROKE_CAP} />
      <Line x1="56" y1="31" x2="56" y2="50" stroke="#7c3aed" strokeWidth={STROKE} strokeLinecap={STROKE_CAP} />
    </Svg>
  );
}

function NetflixIcon({ size }: { size: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100">
      <Rect x="0" y="0" width="100" height="100" rx="26" fill="#f7f0f0" />
      <Line x1="32" y1="18" x2="32" y2="82" stroke="#b00" strokeWidth={STROKE + 4} strokeLinecap={STROKE_CAP} />
      <Line x1="68" y1="18" x2="68" y2="82" stroke="#b00" strokeWidth={STROKE + 4} strokeLinecap={STROKE_CAP} />
      <Line x1="32" y1="18" x2="68" y2="82" stroke="#b00" strokeWidth={STROKE + 2} strokeLinecap={STROKE_CAP} />
    </Svg>
  );
}

function GenericIcon({ size, color }: { size: number; color: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100">
      <Rect x="0" y="0" width="100" height="100" rx="26" fill="#f5f5f5" />
      <Rect x="22" y="22" width="56" height="56" rx="12" fill="none" stroke={color} strokeWidth={STROKE} />
      <Circle cx="50" cy="50" r="14" fill="none" stroke={color} strokeWidth={STROKE} />
    </Svg>
  );
}

export function AppIcon({ name, size = 56 }: Props) {
  const n = name.toLowerCase();
  if (n.includes("instagram")) return <InstagramIcon size={size} />;
  if (n.includes("tiktok")) return <TikTokIcon size={size} />;
  if (n.includes("youtube")) return <YouTubeIcon size={size} />;
  if (n === "x" || n.includes("twitter")) return <XIcon size={size} />;
  if (n.includes("reddit")) return <RedditIcon size={size} />;
  if (n.includes("snapchat")) return <SnapchatIcon size={size} />;
  if (n.includes("facebook")) return <FacebookIcon size={size} />;
  if (n.includes("linkedin")) return <LinkedInIcon size={size} />;
  if (n.includes("pinterest")) return <PinterestIcon size={size} />;
  if (n.includes("discord")) return <DiscordIcon size={size} />;
  if (n.includes("twitch")) return <TwitchIcon size={size} />;
  if (n.includes("netflix")) return <NetflixIcon size={size} />;
  return <GenericIcon size={size} color="#6366f1" />;
}
