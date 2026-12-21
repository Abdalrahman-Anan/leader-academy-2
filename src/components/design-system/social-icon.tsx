import type {HTMLAttributes} from 'react';
import styles from './social-icon.module.css';

export type SocialPlatform = 'facebook' | 'instagram' | 'youtube' | 'tiktok';

const assets = {
  facebook: '/assets/figma/concept-2/facebook.svg',
  instagram: '/assets/figma/concept-2/instagram.svg',
  youtube: '/assets/figma/concept-2/youtube.svg',
  tiktok: '/assets/figma/concept-2/tiktok.svg'
} satisfies Record<SocialPlatform, string>;

type SocialIconProps = HTMLAttributes<HTMLSpanElement> & {platform: SocialPlatform};

export function SocialIcon({platform, className, ...props}: SocialIconProps) {
  return (
    <span
      aria-hidden="true"
      className={[styles.icon, className].filter(Boolean).join(' ')}
      data-figma-node={platform}
      {...props}
    >
      <img alt="" height="18" src={assets[platform]} width="18" />
    </span>
  );
}
