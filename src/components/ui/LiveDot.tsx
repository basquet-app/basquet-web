// A small pulsing lime dot for something updating live; still when the person prefers reduced motion.
export function LiveDot() {
  return (
    <span aria-hidden className="relative flex size-2">
      <span className="absolute inset-0 animate-ping rounded-full bg-lime opacity-60 motion-reduce:animate-none" />
      <span className="relative size-2 rounded-full bg-lime" />
    </span>
  );
}
