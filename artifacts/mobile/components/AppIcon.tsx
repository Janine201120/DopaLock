import React from "react";
import { View } from "react-native";
import Svg, {
  Circle,
  Defs,
  Ellipse,
  LinearGradient,
  Path,
  Rect,
  Stop,
  Text as SvgText,
} from "react-native-svg";

type Props = {
  name: string;
  size?: number;
};

function InstagramIcon({ size }: { size: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100">
      <Defs>
        <LinearGradient id="ig" x1="0%" y1="100%" x2="100%" y2="0%">
          <Stop offset="0%" stopColor="#f9a825" />
          <Stop offset="30%" stopColor="#e91e8c" />
          <Stop offset="65%" stopColor="#9c27b0" />
          <Stop offset="100%" stopColor="#5c35cc" />
        </LinearGradient>
      </Defs>
      <Rect x="2" y="2" width="96" height="96" rx="22" fill="url(#ig)" />
      <Rect x="22" y="22" width="56" height="56" rx="14" fill="none" stroke="white" strokeWidth="5" />
      <Circle cx="50" cy="50" r="15" fill="none" stroke="white" strokeWidth="5" />
      <Circle cx="70" cy="30" r="5" fill="white" />
    </Svg>
  );
}

function TikTokIcon({ size }: { size: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100">
      <Rect x="0" y="0" width="100" height="100" rx="22" fill="#010101" />
      <Path
        d="M64 16 C64 16 66 32 78 36"
        stroke="#69C9D0"
        strokeWidth="8"
        strokeLinecap="round"
        fill="none"
      />
      <Path
        d="M64 16 C64 16 66 32 78 36"
        stroke="#EE1D52"
        strokeWidth="8"
        strokeLinecap="round"
        fill="none"
        transform="translate(3, 3)"
      />
      <Path
        d="M64 16 C64 16 66 32 78 36"
        stroke="white"
        strokeWidth="6"
        strokeLinecap="round"
        fill="none"
        transform="translate(1, 1)"
      />
      <Rect x="58" y="16" width="8" height="55" rx="4" fill="#69C9D0" />
      <Rect x="61" y="19" width="8" height="55" rx="4" fill="#EE1D52" />
      <Rect x="59" y="17" width="8" height="55" rx="4" fill="white" />
      <Ellipse cx="44" cy="68" rx="16" ry="16" fill="#69C9D0" />
      <Ellipse cx="47" cy="71" rx="16" ry="16" fill="#EE1D52" />
      <Ellipse cx="45" cy="69" rx="15" ry="15" fill="white" />
    </Svg>
  );
}

function YouTubeIcon({ size }: { size: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100">
      <Rect x="2" y="2" width="96" height="96" rx="22" fill="#FF0000" />
      <Rect x="14" y="30" width="72" height="40" rx="12" fill="white" opacity={0.15} />
      <Path d="M42 33 L42 67 L70 50 Z" fill="white" />
    </Svg>
  );
}

function TwitterIcon({ size }: { size: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100">
      <Rect x="0" y="0" width="100" height="100" rx="22" fill="#000000" />
      <Path
        d="M22 22 L78 78 M78 22 L22 78"
        stroke="white"
        strokeWidth="12"
        strokeLinecap="round"
      />
    </Svg>
  );
}

function RedditIcon({ size }: { size: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100">
      <Rect x="0" y="0" width="100" height="100" rx="22" fill="#FF4500" />
      <Circle cx="50" cy="56" rx="28" ry="22" fill="white" />
      <Circle cx="50" cy="56" rx="24" ry="18" fill="white" />
      <Circle cx="38" cy="54" r="5" fill="#FF4500" />
      <Circle cx="62" cy="54" r="5" fill="#FF4500" />
      <Path d="M40 64 Q50 70 60 64" stroke="#FF4500" strokeWidth="3" strokeLinecap="round" fill="none" />
      <Circle cx="50" cy="31" r="6" fill="white" />
      <Path d="M50 37 L50 46" stroke="white" strokeWidth="3" strokeLinecap="round" />
      <Circle cx="72" cy="36" r="8" fill="white" />
      <Circle cx="72" cy="36" r="4" fill="#FF4500" />
    </Svg>
  );
}

function SnapchatIcon({ size }: { size: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100">
      <Rect x="0" y="0" width="100" height="100" rx="22" fill="#FFFC00" />
      <Path
        d="M50 20 C34 20 26 32 26 44 C26 52 28 56 24 60 C28 60 30 62 32 64 C30 68 28 72 22 74 C28 76 36 78 50 78 C64 78 72 76 78 74 C72 72 70 68 68 64 C70 62 72 60 76 60 C72 56 74 52 74 44 C74 32 66 20 50 20Z"
        fill="#222"
        opacity={0.8}
      />
    </Svg>
  );
}

function FacebookIcon({ size }: { size: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100">
      <Rect x="0" y="0" width="100" height="100" rx="22" fill="#1877F2" />
      <Path
        d="M58 20 L52 20 C44 20 40 26 40 34 L40 42 L32 42 L32 54 L40 54 L40 80 L54 80 L54 54 L62 54 L64 42 L54 42 L54 35 C54 32 56 30 58 30 L64 30 Z"
        fill="white"
      />
    </Svg>
  );
}

function LinkedInIcon({ size }: { size: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100">
      <Rect x="0" y="0" width="100" height="100" rx="22" fill="#0077B5" />
      <Rect x="20" y="38" width="14" height="42" rx="3" fill="white" />
      <Circle cx="27" cy="26" r="8" fill="white" />
      <Path d="M42 38 L56 38 L56 46 C58 40 64 36 72 36 C82 36 82 46 82 52 L82 80 L68 80 L68 56 C68 52 66 48 62 48 C58 48 56 52 56 56 L56 80 L42 80 Z" fill="white" />
    </Svg>
  );
}

function PinterestIcon({ size }: { size: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100">
      <Rect x="0" y="0" width="100" height="100" rx="22" fill="#E60023" />
      <SvgText x="50" y="65" fontSize="60" fill="white" textAnchor="middle" fontWeight="bold">P</SvgText>
    </Svg>
  );
}

function DiscordIcon({ size }: { size: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100">
      <Rect x="0" y="0" width="100" height="100" rx="22" fill="#5865F2" />
      <Path
        d="M74 30 C68 26 62 24 56 23 L54 27 C60 28 66 30 70 34 C64 30 58 28 50 28 C42 28 36 30 30 34 C34 30 40 28 46 27 L44 23 C38 24 32 26 26 30 C20 44 18 56 18 58 C24 66 34 70 40 70 L44 64 C40 62 36 60 34 56 C38 58 44 60 50 60 C56 60 62 58 66 56 C64 60 60 62 56 64 L60 70 C66 70 76 66 82 58 C82 56 80 44 74 30 Z"
        fill="white"
      />
      <Circle cx="40" cy="50" r="6" fill="#5865F2" />
      <Circle cx="60" cy="50" r="6" fill="#5865F2" />
    </Svg>
  );
}

function TwitchIcon({ size }: { size: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100">
      <Rect x="0" y="0" width="100" height="100" rx="22" fill="#9146FF" />
      <Path
        d="M24 18 L24 64 L36 64 L36 76 L48 64 L60 64 L76 48 L76 18 Z"
        fill="white"
      />
      <Path
        d="M28 22 L72 22 L72 46 L60 58 L44 58 L36 66 L36 58 L28 58 Z"
        fill="#9146FF"
      />
      <Rect x="42" y="30" width="6" height="18" rx="3" fill="white" />
      <Rect x="56" y="30" width="6" height="18" rx="3" fill="white" />
    </Svg>
  );
}

function NetflixIcon({ size }: { size: number }) {
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100">
      <Rect x="0" y="0" width="100" height="100" rx="22" fill="#E50914" />
      <SvgText x="50" y="70" fontSize="60" fill="white" textAnchor="middle" fontWeight="bold">N</SvgText>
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
  if (n.includes("twitter") || n.includes("x ")) return <TwitterIcon size={size} />;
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
