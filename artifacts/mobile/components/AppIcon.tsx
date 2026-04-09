import React from "react";
import Svg, {
  Circle,
  Defs,
  Ellipse,
  LinearGradient,
  Path,
  Rect,
  Stop,
  G,
} from "react-native-svg";

type Props = { name: string; size?: number };

function InstagramIcon({ size }: { size: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100">
      <Defs>
        <LinearGradient id="ig-bg" x1="0%" y1="100%" x2="100%" y2="0%">
          <Stop offset="0%"   stopColor="#feda77" />
          <Stop offset="20%"  stopColor="#f58529" />
          <Stop offset="50%"  stopColor="#dd2a7b" />
          <Stop offset="75%"  stopColor="#8134af" />
          <Stop offset="100%" stopColor="#515bd4" />
        </LinearGradient>
      </Defs>
      <Rect x="0" y="0" width="100" height="100" rx="24" fill="url(#ig-bg)" />
      <Rect x="22" y="22" width="56" height="56" rx="14" fill="none" stroke="white" strokeWidth="5" />
      <Circle cx="50" cy="50" r="14" fill="none" stroke="white" strokeWidth="5" />
      <Circle cx="70" cy="30" r="4" fill="white" />
    </Svg>
  );
}

function TikTokIcon({ size }: { size: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100">
      <Rect x="0" y="0" width="100" height="100" rx="22" fill="#010101" />
      {/* Cyan shadow layer */}
      <G transform="translate(-3, -2)">
        <Path d="M54 67 L54 22 L72 22 C72 30 78 36 86 38 L86 52 C80 52 74 50 70 46 L70 67 C70 78 62 86 52 86 C42 86 34 78 34 68 C34 58 42 50 52 50 C54 50 55 50 57 51 L57 65 C56 65 54 65 52 65 C49 65 46 67 46 70 C46 73 49 75 52 75 C55 75 58 73 58 70 L58 67 Z" fill="#69C9D0" />
      </G>
      {/* Red shadow layer */}
      <G transform="translate(3, 2)">
        <Path d="M54 67 L54 22 L72 22 C72 30 78 36 86 38 L86 52 C80 52 74 50 70 46 L70 67 C70 78 62 86 52 86 C42 86 34 78 34 68 C34 58 42 50 52 50 C54 50 55 50 57 51 L57 65 C56 65 54 65 52 65 C49 65 46 67 46 70 C46 73 49 75 52 75 C55 75 58 73 58 70 L58 67 Z" fill="#EE1D52" />
      </G>
      {/* White center */}
      <Path d="M54 67 L54 22 L72 22 C72 30 78 36 86 38 L86 52 C80 52 74 50 70 46 L70 67 C70 78 62 86 52 86 C42 86 34 78 34 68 C34 58 42 50 52 50 C54 50 55 50 57 51 L57 65 C56 65 54 65 52 65 C49 65 46 67 46 70 C46 73 49 75 52 75 C55 75 58 73 58 70 L58 67 Z" fill="#ffffff" />
    </Svg>
  );
}

function YouTubeIcon({ size }: { size: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100">
      <Rect x="0" y="0" width="100" height="100" rx="22" fill="#FF0000" />
      {/* White rounded rectangle — the "screen" */}
      <Rect x="10" y="30" width="80" height="40" rx="12" fill="white" />
      {/* Red play triangle centered in the white rect */}
      <Path d="M44 38 L44 62 L68 50 Z" fill="#FF0000" />
    </Svg>
  );
}

function XIcon({ size }: { size: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100">
      <Rect x="0" y="0" width="100" height="100" rx="22" fill="#000000" />
      {/* Accurate X logo shape — wide bars that form a bold X */}
      <Path
        d="M17 18 L44 55 L17 82 L26 82 L49 62 L70 82 L83 82 L55 43 L83 18 L74 18 L52 36 L32 18 Z"
        fill="white"
      />
    </Svg>
  );
}

function RedditIcon({ size }: { size: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100">
      <Rect x="0" y="0" width="100" height="100" rx="22" fill="#FF4500" />
      {/* Snoo alien body — white oval */}
      <Ellipse cx="50" cy="63" rx="27" ry="20" fill="white" />
      {/* Eyes */}
      <Circle cx="40" cy="60" r="4.5" fill="#FF4500" />
      <Circle cx="60" cy="60" r="4.5" fill="#FF4500" />
      {/* Eye shine */}
      <Circle cx="41.5" cy="58.5" r="2" fill="white" />
      <Circle cx="61.5" cy="58.5" r="2" fill="white" />
      {/* Smile */}
      <Path d="M42 70 Q50 77 58 70" stroke="#FF4500" strokeWidth="3" strokeLinecap="round" fill="none" />
      {/* Cheek flush */}
      <Ellipse cx="33" cy="66" rx="5" ry="3" fill="#FF7050" opacity="0.5" />
      <Ellipse cx="67" cy="66" rx="5" ry="3" fill="#FF7050" opacity="0.5" />
      {/* Antenna */}
      <Path d="M50 43 Q58 35 65 30" stroke="white" strokeWidth="3.5" strokeLinecap="round" fill="none" />
      <Circle cx="67" cy="28" r="7" fill="white" />
      <Circle cx="67" cy="28" r="3.5" fill="#FF4500" />
      {/* Ears */}
      <Circle cx="22" cy="58" r="8" fill="white" />
      <Circle cx="78" cy="58" r="8" fill="white" />
      <Circle cx="22" cy="58" r="4" fill="#FF4500" />
      <Circle cx="78" cy="58" r="4" fill="#FF4500" />
    </Svg>
  );
}

function SnapchatIcon({ size }: { size: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100">
      <Rect x="0" y="0" width="100" height="100" rx="22" fill="#FFFC00" />
      {/* Ghost shape */}
      <Path
        d="M50 16 C36 16 28 27 28 40 L28 60
           C28 60 22 64 22 68 C22 70 24 71 26 70 C27 70 28 69 29 68
           C29 70 30 73 34 75 C34 76 33 77 33 79 C33 81 35 82 38 82
           C42 84 46 84 50 84 C54 84 58 84 62 82
           C65 82 67 81 67 79 C67 77 66 76 66 75
           C70 73 71 70 71 68 C72 69 73 70 74 70 C76 71 78 70 78 68
           C78 64 72 60 72 60 L72 40 C72 27 64 16 50 16 Z"
        fill="#1a1a1a"
      />
      {/* White inner ghost */}
      <Path
        d="M50 20 C38 20 32 30 32 40 L32 58
           C32 58 26 62 26 66 C27 68 30 68 32 66
           C32 69 33 72 37 73 C37 75 36 76 36 78
           C39 80 44 80 50 80 C56 80 61 80 64 78
           C64 76 63 75 63 73 C67 72 68 69 68 66
           C70 68 73 68 74 66 C74 62 68 58 68 58
           L68 40 C68 30 62 20 50 20 Z"
        fill="white"
      />
    </Svg>
  );
}

function FacebookIcon({ size }: { size: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100">
      <Defs>
        <LinearGradient id="fb-bg" x1="0%" y1="0%" x2="0%" y2="100%">
          <Stop offset="0%" stopColor="#18acfe" />
          <Stop offset="100%" stopColor="#0163e0" />
        </LinearGradient>
      </Defs>
      <Rect x="0" y="0" width="100" height="100" rx="22" fill="url(#fb-bg)" />
      <Path
        d="M60 18 L54 18 C46 18 42 24 42 32 L42 42 L34 42 L34 54 L42 54 L42 82 L56 82 L56 54 L65 54 L67 42 L56 42 L56 34 C56 31 58 29 60 29 L68 29 Z"
        fill="white"
      />
    </Svg>
  );
}

function LinkedInIcon({ size }: { size: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100">
      <Rect x="0" y="0" width="100" height="100" rx="22" fill="#0077B5" />
      <Rect x="18" y="40" width="14" height="42" rx="3" fill="white" />
      <Circle cx="25" cy="27" r="9" fill="white" />
      <Path d="M42 40 L56 40 L56 48 C59 42 66 38 74 38 C86 38 86 50 86 56 L86 82 L72 82 L72 58 C72 54 70 50 66 50 C62 50 56 53 56 60 L56 82 L42 82 Z" fill="white" />
    </Svg>
  );
}

function PinterestIcon({ size }: { size: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100">
      <Rect x="0" y="0" width="100" height="100" rx="22" fill="#E60023" />
      {/* Stylized P — main head circle + vertical stem */}
      <Circle cx="50" cy="38" r="22" fill="white" />
      <Circle cx="50" cy="38" r="13" fill="#E60023" />
      {/* Stem going down */}
      <Rect x="44" y="50" width="12" height="36" rx="0" fill="white" />
      {/* Pin drop at bottom */}
      <Path d="M44 72 Q45 84 50 90 Q55 84 56 72 Z" fill="white" />
    </Svg>
  );
}

function DiscordIcon({ size }: { size: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100">
      <Rect x="0" y="0" width="100" height="100" rx="22" fill="#5865F2" />
      {/* Controller / Wumpus body */}
      <Path
        d="M70 28 C63 24 56 22 50 22 C44 22 37 24 30 28
           C22 42 20 55 20 60
           C26 68 36 72 43 72 L46 66
           C43 64 39 62 36 58
           C40 61 45 63 50 63 C55 63 60 61 64 58
           C61 62 57 64 54 66 L57 72
           C64 72 74 68 80 60
           C80 55 78 42 70 28 Z"
        fill="white"
      />
      {/* Eyes */}
      <Ellipse cx="39" cy="50" rx="6.5" ry="7.5" fill="#5865F2" />
      <Ellipse cx="61" cy="50" rx="6.5" ry="7.5" fill="#5865F2" />
    </Svg>
  );
}

function TwitchIcon({ size }: { size: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100">
      <Rect x="0" y="0" width="100" height="100" rx="22" fill="#9146FF" />
      {/* Chat bubble with pointed bottom-left corner */}
      <Path
        d="M24 18 L24 62 L38 62 L38 76 L52 62 L76 62 L76 18 Z"
        fill="white"
      />
      {/* Inner purple fill to hollow the bubble */}
      <Path
        d="M29 23 L71 23 L71 57 L50 57 L38 69 L38 57 L29 57 Z"
        fill="#9146FF"
      />
      {/* Two vertical bars — the Twitch logo marks */}
      <Rect x="41" y="31" width="8" height="18" rx="4" fill="white" />
      <Rect x="55" y="31" width="8" height="18" rx="4" fill="white" />
    </Svg>
  );
}

function NetflixIcon({ size }: { size: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100">
      <Rect x="0" y="0" width="100" height="100" rx="22" fill="#141414" />
      {/* Left red bar */}
      <Rect x="26" y="14" width="16" height="72" rx="2" fill="#E50914" />
      {/* Right red bar */}
      <Rect x="58" y="14" width="16" height="72" rx="2" fill="#E50914" />
      {/* Diagonal connecting bar — the skewed middle of the N */}
      <Path d="M26 14 L42 86 L58 14 L74 14 L58 86 L26 86 Z" fill="#141414" />
      <Path d="M38 14 L54 72 L58 86 L42 86 L26 30 L26 14 Z" fill="#E50914" />
    </Svg>
  );
}

function GenericIcon({ size, color }: { size: number; color: string }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100">
      <Rect x="0" y="0" width="100" height="100" rx="22" fill={color} />
      <Circle cx="50" cy="50" r="20" fill="white" opacity={0.4} />
      <Circle cx="50" cy="50" r="10" fill="white" opacity={0.8} />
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
