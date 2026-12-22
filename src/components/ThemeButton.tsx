import { usePreferences } from '../context/Preferences'

export function ThemeButton() {
  const { theme, copy, toggleTheme } = usePreferences()
  const dark = theme === 'dark'

  return (
    <button
      className="theme-btn"
      type="button"
      aria-pressed={dark}
      aria-label={dark ? copy.themeToLight : copy.themeToDark}
      title="Theme — D"
      onClick={toggleTheme}
    >
      <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2" />
        <path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor" />
      </svg>
    </button>
  )
}
