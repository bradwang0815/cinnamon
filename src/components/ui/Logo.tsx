function Logo({ className = 'h-10 w-10' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <path
        d="M8 32c4-10 12-18 24-20"
        stroke="#2D6A3F"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <ellipse cx="22" cy="14" rx="3" ry="5" fill="#3D8A55" transform="rotate(-25 22 14)" />
      <ellipse cx="26" cy="12" rx="2.8" ry="4.5" fill="#3D8A55" transform="rotate(-8 26 12)" />
      <ellipse cx="30" cy="13" rx="2.8" ry="4.5" fill="#3D8A55" transform="rotate(12 30 13)" />
      <path d="M24 10c-1.5 3-2 6-1 9" stroke="#3D8A55" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M28 9c0 2.5.5 5 1.5 7" stroke="#3D8A55" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export { Logo };
