import React from "react";
import Svg, {
  Circle,
  Defs,
  Ellipse,
  LinearGradient,
  Path,
  Rect,
  Stop,
  Text as SvgText,
  ClipPath,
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
      {/* Background */}
      <Rect x="0" y="0" width="100" height="100" rx="24" fill="url(#ig-bg)" />
      {/* Camera body */}
      <Rect x="20" y="20" width="60" height="60" rx="16" fill="none" stroke="white" strokeWidth="5.5" />
      {/* Lens circle */}
      <Circle cx="50" cy="50" r="16" fill="none" stroke="white" strokeWidth="5.5" />
      {/* Dot in top-right */}
      <Circle cx="71" cy="29" r="4.5" fill="white" />
    </Svg>
  );
}

function TikTokIcon({ size }: { size: number }) {
  // Musical quarter note: stem + flag curl + note head
  // Cyan shadow (shifted left), Red shadow (shifted right), White on top
  const noteHead = "M55 44 C55 34 42 30 34 38 C26 46 32 60 44 58 C52 56 55 52 55 44Z";
  const noteStem = "M55 18 L55 58";
  const noteFlag = "M55 18 C65 18 72 24 72 34 C72 38 70 42 66 44";

  return (
    <Svg width={size} height={size} viewBox="0 0 100 100">
      <Rect x="0" y="0" width="100" height="100" rx="22" fill="#010101" />
      {/* Cyan layer (offset left + up) */}
      <G transform="translate(-3, -2)">
        <Path d={noteHead} fill="#69C9D0" />
        <Path d={noteStem} stroke="#69C9D0" strokeWidth="7" strokeLinecap="round" fill="none" />
        <Path d={noteFlag} stroke="#69C9D0" strokeWidth="7" strokeLinecap="round" fill="none" />
      </G>
      {/* Red layer (offset right + down) */}
      <G transform="translate(3, 2)">
        <Path d={noteHead} fill="#EE1D52" />
        <Path d={noteStem} stroke="#EE1D52" strokeWidth="7" strokeLinecap="round" fill="none" />
        <Path d={noteFlag} stroke="#EE1D52" strokeWidth="7" strokeLinecap="round" fill="none" />
      </G>
      {/* White layer (on top) */}
      <G>
        <Path d={noteHead} fill="white" />
        <Path d={noteStem} stroke="white" strokeWidth="7" strokeLinecap="round" fill="none" />
        <Path d={noteFlag} stroke="white" strokeWidth="7" strokeLinecap="round" fill="none" />
      </G>
    </Svg>
  );
}

function YouTubeIcon({ size }: { size: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100">
      <Rect x="0" y="0" width="100" height="100" rx="22" fill="#FF0000" />
      {/* Play button: white triangle */}
      <Path d="M38 30 L38 70 L72 50 Z" fill="white" />
    </Svg>
  );
}

function TwitterIcon({ size }: { size: number }) {
  // X logo — two diagonal bars forming the X letter
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100">
      <Rect x="0" y="0" width="100" height="100" rx="22" fill="#000000" />
      <Path
        d="M18 20 L82 80 M82 20 L18 80"
        stroke="white"
        strokeWidth="14"
        strokeLinecap="round"
      />
    </Svg>
  );
}

function RedditIcon({ size }: { size: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100">
      <Rect x="0" y="0" width="100" height="100" rx="22" fill="#FF4500" />
      {/* Body */}
      <Ellipse cx="50" cy="62" rx="28" ry="20" fill="white" />
      {/* Eyes */}
      <Circle cx="40" cy="60" r="4.5" fill="#FF4500" />
      <Circle cx="60" cy="60" r="4.5" fill="#FF4500" />
      {/* Smile */}
      <Path d="M41 70 Q50 77 59 70" stroke="#FF4500" strokeWidth="3" strokeLinecap="round" fill="none" />
      {/* Antenna / ball */}
      <Path d="M50 42 L60 32" stroke="white" strokeWidth="3.5" strokeLinecap="round" />
      <Circle cx="63" cy="29" r="7" fill="white" />
      <Circle cx="63" cy="29" r="3.5" fill="#FF4500" />
      {/* Ears */}
      <Circle cx="22" cy="58" r="7" fill="white" />
      <Circle cx="78" cy="58" r="7" fill="white" />
      <Circle cx="22" cy="58" r="3.5" fill="#FF4500" />
      <Circle cx="78" cy="58" r="3.5" fill="#FF4500" />
    </Svg>
  );
}

function SnapchatIcon({ size }: { size: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100">
      <Rect x="0" y="0" width="100" height="100" rx="22" fill="#FFFC00" />
      {/* Ghost body */}
      <Path
        d="M50 17
           C36 17 28 28 28 40
           L28 58
           L22 65 L28 63
           L28 66 C28 70 32 72 36 70
           L36 72 C40 76 46 76 50 76
           C54 76 60 76 64 72
           L64 70 C68 72 72 70 72 66
           L72 63 L78 65 L72 58
           L72 40 C72 28 64 17 50 17Z"
        fill="#1a1a1a"
      />
      {/* Ghost white overlay */}
      <Path
        d="M50 20
           C37 20 31 30 31 40
           L31 56
           L25 63 L31 61
           L31 66 C31 68.5 34 70 37 68
           L37 71 C40.5 74.5 45.5 75 50 75
           C54.5 75 59.5 74.5 63 71
           L63 68 C66 70 69 68.5 69 66
           L69 61 L75 63 L69 56
           L69 40 C69 30 63 20 50 20Z"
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
      {/* in text */}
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
      {/* P shape */}
      <Path
        d="M44 80 L44 56
           C38 52 32 46 32 38
           C32 27 40 20 50 20
           C60 20 68 26 68 37
           C68 48 62 56 52 56
           C50 56 46 54 44 52
           L38 70 Z"
        fill="white"
      />
      <Ellipse cx="52" cy="38" rx="10" ry="12" fill="#E60023" />
    </Svg>
  );
}

function DiscordIcon({ size }: { size: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100">
      <Rect x="0" y="0" width="100" height="100" rx="22" fill="#5865F2" />
      {/* Wumpus/controller shape */}
      <Path
        d="M72 30 C65 26 58 24 51 23 L50 27 C56 28 63 31 67 34
           C60 30 55 28 50 28 C45 28 40 30 33 34
           C37 31 44 28 50 27 L49 23
           C42 24 35 26 28 30
           C22 44 20 56 20 60
           C27 68 37 72 43 72 L47 65
           C43 63 39 60 36 56
           C40 59 45 61 50 61
           C55 61 60 59 64 56
           C61 60 57 63 53 65 L57 72
           C63 72 73 68 80 60
           C80 56 78 44 72 30 Z"
        fill="white"
      />
      {/* Eyes */}
      <Ellipse cx="39" cy="50" rx="6" ry="7" fill="#5865F2" />
      <Ellipse cx="61" cy="50" rx="6" ry="7" fill="#5865F2" />
    </Svg>
  );
}

function TwitchIcon({ size }: { size: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100">
      <Rect x="0" y="0" width="100" height="100" rx="22" fill="#9146FF" />
      {/* Speech bubble shape */}
      <Path
        d="M22 16 L22 60 L36 60 L36 74 L50 60 L64 60 L78 46 L78 16 Z"
        fill="white"
      />
      {/* Inner purple fill */}
      <Path
        d="M26 20 L74 20 L74 44 L62 56 L44 56 L36 64 L36 56 L26 56 Z"
        fill="#9146FF"
      />
      {/* Chat bars */}
      <Rect x="40" y="29" width="7" height="18" rx="3.5" fill="white" />
      <Rect x="54" y="29" width="7" height="18" rx="3.5" fill="white" />
    </Svg>
  );
}

function NetflixIcon({ size }: { size: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100">
      <Defs>
        <LinearGradient id="nf-bg" x1="0%" y1="0%" x2="100%" y2="0%">
          <Stop offset="0%" stopColor="#141414" />
          <Stop offset="100%" stopColor="#141414" />
        </LinearGradient>
      </Defs>
      <Rect x="0" y="0" width="100" height="100" rx="22" fill="#141414" />
      {/* Netflix N — left bar red, diagonal red-dark, right bar red */}
      <Rect x="28" y="16" width="13" height="68" rx="2" fill="#E50914" />
      <Path d="M28 16 L41 84 L59 16 L41 16 Z" fill="#9a0008" />
      <Rect x="59" y="16" width="13" height="68" rx="2" fill="#E50914" />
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
  if (n.includes("twitter") || n.includes(" x") || n === "x") return <TwitterIcon size={size} />;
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
