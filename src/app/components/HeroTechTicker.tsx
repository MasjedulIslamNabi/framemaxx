import { memo } from 'react';

// ── SVG Logos for Tech & Creative Stack (24x24) ──
function HtmlLogo() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M3 2L4.8 20.2L12 22.2L19.2 20.2L21 2H3Z" fill="#E44D26" />
      <path d="M12 3.8V20.4L17.7 18.8L19.2 3.8H12Z" fill="#F16529" />
      <path d="M7.4 6.8H16.6L16.4 9.1H9.8L10 11.4H16.2L15.7 16.5L12 17.5L8.3 16.5L8.1 13.9H10.4L10.5 14.8L12 15.2L13.5 14.8L13.7 13.1H7.8L7.4 6.8Z" fill="#EBEBEB" />
      <path d="M12 6.8V9.1H16.4L16.2 11.4H12V13.1H13.7L13.5 14.8L12 15.2V17.5L15.7 16.5L16.2 11.4L16.6 6.8H12Z" fill="#FFFFFF" />
    </svg>
  );
}

function CssLogo() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M3 2L4.8 20.2L12 22.2L19.2 20.2L21 2H3Z" fill="#1572B6" />
      <path d="M12 3.8V20.4L17.7 18.8L19.2 3.8H12Z" fill="#33A9DC" />
      <path d="M7.4 6.8H16.6L16.4 9.1H9.8L10 11.4H16.2L15.7 16.5L12 17.5L8.3 16.5L8.1 13.9H10.4L10.5 14.8L12 15.2L13.5 14.8L13.7 13.1H7.8L7.4 6.8Z" fill="#EBEBEB" />
      <path d="M12 6.8V9.1H16.4L16.2 11.4H12V13.1H13.7L13.5 14.8L12 15.2V17.5L15.7 16.5L16.2 11.4L16.6 6.8H12Z" fill="#FFFFFF" />
    </svg>
  );
}

function JsLogo() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect width="24" height="24" rx="4" fill="#F7DF1E" />
      <path d="M6.2 18.2L8.2 17C8.6 17.8 9.1 18.4 10 18.4C10.8 18.4 11.3 18 11.3 16.8V10.2H13.7V16.8C13.7 19.4 12.1 20.4 10 20.4C8.2 20.4 7 19.4 6.2 18.2ZM15.4 18.2L17.4 17C17.9 17.9 18.8 18.5 19.8 18.5C20.8 18.5 21.4 18 21.4 17.2C21.4 16.3 20.7 15.9 19.4 15.3L18.8 15C16.9 14.2 15.7 13.2 15.7 11.2C15.7 9.3 17.2 7.8 19.4 7.8C21 7.8 22.2 8.5 23 9.9L21.1 11.1C20.7 10.4 20.1 10 19.4 10C18.6 10 18.1 10.5 18.1 11.1C18.1 11.8 18.7 12.2 19.9 12.7L20.5 13C22.6 13.9 23.9 14.9 23.9 17C23.9 19.2 22.2 20.6 19.8 20.6C17.6 20.6 16.2 19.5 15.4 18.2Z" fill="#000000" />
    </svg>
  );
}

function ReactLogo() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="2.2" fill="#61DAFB" />
      <g stroke="#61DAFB" strokeWidth="1.2" fill="none">
        <ellipse cx="12" cy="12" rx="10" ry="3.8" />
        <ellipse cx="12" cy="12" rx="10" ry="3.8" transform="rotate(60 12 12)" />
        <ellipse cx="12" cy="12" rx="10" ry="3.8" transform="rotate(120 12 12)" />
      </g>
    </svg>
  );
}

function TsLogo() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect width="24" height="24" rx="4" fill="#3178C6" />
      <path d="M5.5 10.2H12.5V12.1H10.1V20H7.9V12.1H5.5V10.2ZM13.8 18.1L15.6 17.1C16 17.8 16.7 18.3 17.6 18.3C18.4 18.3 19 17.9 19 17.2C19 16.5 18.4 16.1 17.3 15.6L16.8 15.4C15.2 14.7 14.2 13.8 14.2 12.1C14.2 10.4 15.5 9.1 17.5 9.1C19 9.1 20.1 9.8 20.8 11.1L19.1 12.1C18.7 11.5 18.2 11.1 17.5 11.1C16.8 11.1 16.3 11.5 16.3 12.1C16.3 12.7 16.8 13 17.9 13.5L18.4 13.7C20.3 14.5 21.3 15.4 21.3 17.1C21.3 19 19.8 20.2 17.6 20.2C15.6 20.2 14.4 19.2 13.8 18.1Z" fill="#FFFFFF" />
    </svg>
  );
}

function PhotoshopLogo() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect width="24" height="24" rx="4.5" fill="#001E36" />
      <rect x="0.75" y="0.75" width="22.5" height="22.5" rx="3.75" stroke="#31A8FF" strokeWidth="1.2" />
      <path d="M6.2 7.2H10.8C12.5 7.2 13.7 8.3 13.7 9.9C13.7 11.5 12.5 12.6 10.8 12.6H8.2V17H6.2V7.2ZM8.2 10.9H10.6C11.3 10.9 11.8 10.5 11.8 9.9C11.8 9.3 11.3 8.9 10.6 8.9H8.2V10.9ZM14.8 15.3L16.3 14.4C16.8 15.1 17.5 15.5 18.3 15.5C19 15.5 19.5 15.2 19.5 14.6C19.5 14 18.9 13.7 18 13.3L17.5 13.1C16.2 12.5 15.3 11.7 15.3 10.3C15.3 8.9 16.5 7.8 18.2 7.8C19.5 7.8 20.5 8.4 21.1 9.4L19.7 10.3C19.3 9.7 18.8 9.4 18.2 9.4C17.6 9.4 17.2 9.7 17.2 10.2C17.2 10.7 17.6 11 18.5 11.4L19 11.6C20.6 12.3 21.4 13.1 21.4 14.5C21.4 16.2 20.1 17.2 18.3 17.2C16.6 17.2 15.4 16.3 14.8 15.3Z" fill="#31A8FF" />
    </svg>
  );
}

function CanvaLogo() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="canvaGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#00C4CC" />
          <stop offset="50%" stopColor="#2F66E8" />
          <stop offset="100%" stopColor="#7D2AE8" />
        </linearGradient>
      </defs>
      <circle cx="12" cy="12" r="11" fill="url(#canvaGrad)" />
      <path d="M15.4 9.1C14.8 8.1 13.8 7.6 12.4 7.6C9.6 7.6 7.6 9.8 7.6 12.8C7.6 15.8 9.7 17.8 12.7 17.8C14.5 17.8 15.8 17.1 16.5 15.9L14.7 14.9C14.2 15.6 13.5 16 12.6 16C10.9 16 9.7 14.7 9.7 12.8C9.7 10.9 10.9 9.5 12.5 9.5C13.4 9.5 14.1 9.9 14.5 10.5L15.4 9.1Z" fill="#FFFFFF" />
    </svg>
  );
}

function DavinciLogo() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect width="24" height="24" rx="4.5" fill="#18181A" />
      <path d="M12 4.2C14.8 4.2 17.2 6.4 17.2 9.2C17.2 12 12 16.8 12 16.8C12 16.8 6.8 12 6.8 9.2C6.8 6.4 9.2 4.2 12 4.2Z" fill="#FF453A" opacity="0.95" />
      <path d="M5.2 15.8C4 13.4 4.8 10.4 7.2 9.2C9.6 8 16 11.5 16 11.5C16 11.5 11.8 17 9.2 17.8C6.6 18.6 5.8 17 5.2 15.8Z" fill="#30D158" opacity="0.9" />
      <path d="M18.8 15.8C20 13.4 19.2 10.4 16.8 9.2C14.4 8 8 11.5 8 11.5C8 11.5 12.2 17 14.8 17.8C17.4 18.6 18.2 17 18.8 15.8Z" fill="#0A84FF" opacity="0.92" />
      <circle cx="12" cy="12" r="2.8" fill="#FFD60A" />
    </svg>
  );
}

function PremiereLogo() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect width="24" height="24" rx="4.5" fill="#00005B" />
      <rect x="0.75" y="0.75" width="22.5" height="22.5" rx="3.75" stroke="#EA77FF" strokeWidth="1.2" />
      <path d="M6.2 7.2H10.8C12.5 7.2 13.7 8.3 13.7 9.9C13.7 11.5 12.5 12.6 10.8 12.6H8.2V17H6.2V7.2ZM8.2 10.9H10.6C11.3 10.9 11.8 10.5 11.8 9.9C11.8 9.3 11.3 8.9 10.6 8.9H8.2V10.9ZM15.2 10.6H17.1V12.1C17.5 11.1 18.4 10.5 19.4 10.5C19.7 10.5 20.1 10.6 20.3 10.7L19.8 12.6C19.5 12.5 19.2 12.4 18.8 12.4C17.8 12.4 17.2 13.1 17.2 14.4V17H15.2V10.6Z" fill="#EA77FF" />
    </svg>
  );
}

const techItems = [
  { name: 'HTML5', Icon: HtmlLogo },
  { name: 'CSS3', Icon: CssLogo },
  { name: 'JavaScript', Icon: JsLogo },
  { name: 'React', Icon: ReactLogo },
  { name: 'TypeScript', Icon: TsLogo },
  { name: 'Photoshop', Icon: PhotoshopLogo },
  { name: 'Canva', Icon: CanvaLogo },
  { name: 'DaVinci Resolve', Icon: DavinciLogo },
  { name: 'Premiere Pro', Icon: PremiereLogo },
];

export const HeroTechTicker = memo(function HeroTechTicker() {
  return (
    <div
      className="fm-hero-tech-ticker-wrap"
      style={{
        position: 'relative',
        width: 'min(920px, calc(100vw - 32px))',
        margin: '36px auto 0',
        overflow: 'hidden',
        maskImage: 'linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)',
        WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)',
        padding: '8px 0',
      }}
      aria-label="Technologies and creative tools we use"
    >
      {/* Marquee Track (Right to Left) */}
      <div
        className="fm-hero-tech-track"
        style={{
          display: 'flex',
          width: 'max-content',
          willChange: 'transform',
        }}
      >
        {[false, true].map((duplicate) => (
          <div
            key={duplicate ? 'dup' : 'orig'}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 32,
              paddingRight: 32,
            }}
            aria-hidden={duplicate || undefined}
          >
            {techItems.map((tech) => {
              const Icon = tech.Icon;
              return (
                <div
                  key={`${duplicate ? 'd-' : ''}${tech.name}`}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 10,
                    color: 'rgba(240, 237, 232, 0.85)',
                    fontSize: '0.88rem',
                    fontWeight: 500,
                    fontFamily: 'var(--ff-body)',
                    letterSpacing: '0.01em',
                    whiteSpace: 'nowrap',
                    cursor: 'default',
                    transition: 'transform 0.2s ease, color 0.2s ease',
                  }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.color = '#FFFFFF';
                    el.style.transform = 'translateY(-2px) scale(1.05)';
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget as HTMLElement;
                    el.style.color = 'rgba(240, 237, 232, 0.85)';
                    el.style.transform = 'translateY(0) scale(1)';
                  }}
                >
                  <Icon />
                  <span>{tech.name}</span>
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
});
