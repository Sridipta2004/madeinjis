export default function LoadingSpinner({ size = 'md', className = '' }) {
  const sizes = { sm: 'h-5 w-5 border-2', md: 'h-8 w-8 border-[3px]', lg: 'h-12 w-12 border-4' };
  return (
    <div
      className={`animate-spin rounded-full border-navy-200 border-t-navy-800 ${sizes[size]} ${className}`}
      role="status"
      aria-label="Loading"
    />
  );
}
