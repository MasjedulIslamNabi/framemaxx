import logo from '../../assets/logo.png';

interface LogoMarkProps {
  size?: number;
}

export function LogoMark({ size = 42 }: LogoMarkProps) {
  return (
    <img
      src={logo}
      width={size}
      height={size}
      alt="FrameMaxx logo"
      style={{
        flexShrink: 0,
        objectFit: 'contain',
        background: 'transparent',
        display: 'block',
      }}
    />
  );
}
