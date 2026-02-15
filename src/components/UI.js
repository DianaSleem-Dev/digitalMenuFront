
/* =========================
   BUTTON
========================= */
export const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  isLoading,
  className = '',
  ...props
}) => {
  const variants = {
    primary: 'btn-success',
    secondary: 'btn-outline-secondary',
    danger: 'btn-danger',
    ghost: 'btn-outline-secondary',
  };

  const sizes = {
    sm: 'btn-sm',
    md: '',
    lg: 'btn-lg',
  };

  return (
    <button
      className={`btn ${variants[variant]} ${sizes[size]} d-inline-flex align-items-center justify-content-center ${className}`}
      disabled={isLoading}
      {...props}
    >
      {isLoading && (
        <span
          className="spinner-border spinner-border-sm me-2"
          role="status"
          aria-hidden="true"
        />
      )}
      {children}
    </button>
  );
};

/* =========================
   INPUT
========================= */
export const Input = ({ className = '', ...props }) => (
  <input
    {...props}
    className={`form-control ${className}`}
  />
);

/* =========================
   CARD
========================= */
export const Card = ({ children, className = '' }) => (
  <div className={`card shadow-sm ${className}`}>
    {children}
  </div>
);

/* =========================
   BADGE
========================= */
export const Badge = ({ children, variant = 'neutral' }) => {
  const variants = {
    success: 'bg-success',
    warning: 'bg-warning text-dark',
    neutral: 'bg-secondary',
  };

  return (
    <span className={`badge ${variants[variant]} text-uppercase`}>
      {children}
    </span>
  );
};
