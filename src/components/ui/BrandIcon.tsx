const BRAND_PATHS = {
  x: "M17.8 3h3.1l-6.8 7.8L22 21h-6.2l-4.9-6.4L5.3 21H2.2l7.3-8.3L2 3h6.4l4.4 5.8zm-1.1 16.2h1.7L7.4 4.7H5.6z",
};

type BrandIconProps = {
  name: keyof typeof BRAND_PATHS;
  size?: number;
};

export function BrandIcon({ name, size = 18 }: BrandIconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden className="block flex-none">
      <path d={BRAND_PATHS[name]} fill="currentColor" />
    </svg>
  );
}
