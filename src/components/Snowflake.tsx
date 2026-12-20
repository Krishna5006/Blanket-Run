// Decorative pixel snowflake component

interface SnowflakeProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function Snowflake({ size = 'md', className = '' }: SnowflakeProps) {
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-16 h-16',
  };

  return (
    <svg
      className={`${sizeClasses[size]} ${className}`}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Pixel snowflake - 8-pointed */}
      <rect x="10" y="0" width="4" height="4" fill="white" />
      <rect x="10" y="4" width="4" height="4" fill="white" />
      <rect x="10" y="8" width="4" height="4" fill="white" />
      <rect x="10" y="12" width="4" height="4" fill="white" />
      <rect x="10" y="16" width="4" height="4" fill="white" />
      <rect x="10" y="20" width="4" height="4" fill="white" />
      
      <rect x="0" y="10" width="4" height="4" fill="white" />
      <rect x="4" y="10" width="4" height="4" fill="white" />
      <rect x="8" y="10" width="4" height="4" fill="white" />
      <rect x="16" y="10" width="4" height="4" fill="white" />
      <rect x="20" y="10" width="4" height="4" fill="white" />
      
      <rect x="6" y="6" width="4" height="4" fill="white" />
      <rect x="14" y="14" width="4" height="4" fill="white" />
      <rect x="6" y="14" width="4" height="4" fill="white" />
      <rect x="14" y="6" width="4" height="4" fill="white" />
    </svg>
  );
}
