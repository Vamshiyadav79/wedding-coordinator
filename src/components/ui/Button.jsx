import { Loader as Loader2 } from 'lucide-react'

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  className = '',
  ...props
}) {
  const baseStyles = 'font-medium rounded-lg transition-all duration-200 inline-flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed'

  const variants = {
    primary: 'bg-brand-primary hover:bg-brand-primary/90 text-white shadow-sm hover:shadow',
    secondary: 'bg-light-elevated dark:bg-dark-elevated hover:bg-light-border dark:hover:bg-dark-border text-light-text-primary dark:text-dark-text-primary',
    outline: 'border-2 border-light-border dark:border-dark-border hover:bg-light-elevated dark:hover:bg-dark-elevated text-light-text-primary dark:text-dark-text-primary',
    ghost: 'hover:bg-light-elevated dark:hover:bg-dark-elevated text-light-text-primary dark:text-dark-text-primary',
    danger: 'bg-red-500 hover:bg-red-600 text-white',
  }

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-2.5 text-base',
    lg: 'px-8 py-3 text-lg',
  }

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      disabled={disabled || loading}
      {...props}
    >
      {loading && <Loader2 className="w-4 h-4 animate-spin" />}
      {children}
    </button>
  )
}
