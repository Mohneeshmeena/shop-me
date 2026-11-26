const BrandMark = ({ size = 'md', className = '' }) => {
  const fontSize =
    size === 'lg' ? 'clamp(28px, 3.4vw, 38px)' : size === 'sm' ? '22px' : 'clamp(24px, 2.8vw, 32px)';

  return (
    <span className={`brand-mark ${className}`} style={{ fontSize }}>
      <span>shopme</span>
      <span className="brand-mark__tilde" aria-hidden="true">
        <svg width="20" height="12" viewBox="0 0 24 14" fill="none">
          <path
            d="M3 5.5C6.2 10.5 11.2 11.5 14.8 7.5C17 5 19.3 4.5 21.5 6.2"
            stroke="currentColor"
            strokeWidth="3.6"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <span>toy co.</span>
    </span>
  );
};

export default BrandMark;
