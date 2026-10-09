
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export function Input({ label, className = '', ...props }: InputProps) {
  return (
    <div className="flex flex-col gap-1.5">
      {label && <label className="text-xs font-medium text-amber-200/70">{label}</label>}
      <input
        className={`bg-neutral-900/80 border border-amber-500/20 rounded-xl px-4 py-2.5 text-neutral-100 placeholder-neutral-500 text-sm focus:outline-none focus:border-amber-400 transition-colors ${className}`}
        {...props}
      />
    </div>
  );
}