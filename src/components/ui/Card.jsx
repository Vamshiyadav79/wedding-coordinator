export default function Card({ children, className = '', hover = false, ...props }) {
  return (
    <div
      className={`card ${hover ? 'hover:shadow-premium transition-shadow duration-200 cursor-pointer' : ''} ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}
