export function SteamEffect() {
  const particles = [
    { left: '45%', delay: '0s', duration: '3s' },
    { left: '50%', delay: '0.8s', duration: '3.5s' },
    { left: '55%', delay: '1.6s', duration: '2.8s' },
    { left: '48%', delay: '2.2s', duration: '3.2s' },
    { left: '52%', delay: '1s', duration: '3.8s' },
  ];

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {particles.map((p, i) => (
        <span
          key={i}
          className="animate-steam absolute bottom-[55%] h-8 w-8 rounded-full bg-white/30 blur-md"
          style={{
            left: p.left,
            animationDelay: p.delay,
            animationDuration: p.duration,
          }}
        />
      ))}
    </div>
  );
}
