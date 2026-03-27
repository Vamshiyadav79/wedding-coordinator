import { Moon, Sun } from 'lucide-react'
import { useTheme } from '../../contexts/ThemeContext'

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()

  return (
    <button
      onClick={toggleTheme}
      className="p-2 rounded-lg bg-light-elevated dark:bg-dark-elevated hover:bg-light-border dark:hover:bg-dark-border transition-all duration-200"
      aria-label="Toggle theme"
    >
      {theme === 'light' ? (
        <Moon className="w-5 h-5 text-light-text-secondary dark:text-dark-text-secondary" />
      ) : (
        <Sun className="w-5 h-5 text-light-text-secondary dark:text-dark-text-secondary" />
      )}
    </button>
  )
}
