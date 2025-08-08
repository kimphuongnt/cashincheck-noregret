import { GlobalStyles } from '@mui/material';

function BackgroundFX() {
  return (
    <>
      <GlobalStyles
        styles={{
          '@keyframes meshMove': {
            '0%': { backgroundPosition: '0% 50%' },
            '50%': { backgroundPosition: '100% 50%' },
            '100%': { backgroundPosition: '0% 50%' },
          },
          '@keyframes hueSpin': {
            '0%': { filter: 'hue-rotate(0deg)' },
            '100%': { filter: 'hue-rotate(360deg)' },
          },
          '.fx-base': {
            position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none',
            background:
              'radial-gradient(40% 60% at 20% 20%, rgba(99,102,241,0.35), transparent 60%), ' +
              'radial-gradient(35% 55% at 80% 30%, rgba(236,72,153,0.25), transparent 60%), ' +
              'radial-gradient(45% 65% at 30% 80%, rgba(59,130,246,0.30), transparent 70%), ' +
              'radial-gradient(35% 55% at 75% 75%, rgba(16,185,129,0.25), transparent 60%)',
            backgroundSize: '200% 200%',
            animation: 'meshMove 28s ease-in-out infinite',
            filter: 'blur(80px)',
          },
          '.fx-hue': {
            position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none',
            mixBlendMode: 'soft-light',
            animation: 'hueSpin 40s linear infinite',
          },
        }}
      />
      <div className="fx-base" />
      <div className="fx-hue" />
    </>
  );
}

export default BackgroundFX;