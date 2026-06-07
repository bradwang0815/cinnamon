interface FloatingTagProps {
  label: string;
}

export function FloatingTag({ label }: FloatingTagProps) {
  return (
    <div className="animate-swing absolute -left-4 top-1/3 origin-top z-10 md:-left-8">
      <div className="relative">
        <div className="absolute -top-3 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full bg-orange shadow-sm" />
        <div className="w-28 rotate-[-2deg] rounded-sm border-2 border-orange/30 bg-peach-light px-3 py-4 shadow-lg md:w-32">
          <p className="text-center text-sm font-bold tracking-wide text-brown">{label}</p>
        </div>
      </div>
    </div>
  );
}
