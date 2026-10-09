interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'gold';
  children: React.ReactNode;
};

export function Button({ variant = 'primary', children, className = '', ...props }: ButtonProps) {
  const baseStyles = 'px-6 py-3 rounded-xl font-medium transition-all duration-300 flex items-center justify-center cursor-pointer';
  
  const variants = {
    primary: 'bg-gradient-to-r from-amber-500 to-amber-600 text-neutral-950 hover:opacity-90 shadow-lg shadow-amber-500/20',
    outline: 'border border-amber-500/40 text-amber-100 hover:bg-amber-500/10 backdrop-blur-sm',
    gold: 'bg-amber-400/20 border border-amber-400/50 text-amber-300 hover:bg-amber-400/30'
  };

  return (
    <button className={`${baseStyles} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}