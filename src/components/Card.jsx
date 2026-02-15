const Card = ({ children, className = '', ...props }) => {
  const baseClasses = 'bg-white border border-gray-200 rounded-lg shadow-sm';

  return (
    <div
      className={`${baseClasses} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

export default Card;