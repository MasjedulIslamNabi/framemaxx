import { useContent } from './context/ContentContext';
import fallbackLogo from '../../assets/logo.png';
import { SyntheticEvent } from 'react';

interface LogoMarkProps {
  size?: number;
}

export function LogoMark({ size = 42 }: LogoMarkProps) {
  const { logoUrl } = useContent();

  const handleImageError = (e: SyntheticEvent<HTMLImageElement, Event>) => {
    e.currentTarget.src = fallbackLogo;
  };

  const currentSrc = logoUrl || fallbackLogo;

  return (
    <img
      src={currentSrc}
      onError={handleImageError}
      width={size}
      height={size}
      alt="FrameMaxx logo"
      style={{ flexShrink: 0, objectFit: 'contain', filter: 'drop-shadow(0 2px 12px rgba(180,140,30,0.45))', borderRadius: '4px' }}
    />
  );
}
