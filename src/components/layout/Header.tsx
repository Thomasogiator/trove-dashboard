interface HeaderProps {
  onMenuClick: () => void;
}

const Header = ({ onMenuClick }: HeaderProps) => {
  return (
    <header className="h-16 flex items-center px-4 lg:px-6 gap-4 sticky top-0 z-30 bg-card/80 backdrop-blur-md border-b border-line">
      <button
        onClick={onMenuClick}
        className="lg:hidden p-2 -ml-2 rounded-lg text-muted hover:bg-fill transition-colors"
        aria-label="Open menu"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <line x1="3" y1="6" x2="21" y2="6" />
          <line x1="3" y1="12" x2="21" y2="12" />
          <line x1="3" y1="18" x2="21" y2="18" />
        </svg>
      </button>

      <div className="flex-1 flex items-center gap-2.5 px-3.5 py-2.5 rounded-full max-w-md bg-fill border border-transparent focus-within:border-primary focus-within:bg-card transition-colors">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-faint shrink-0">
          <circle cx="11" cy="11" r="8" />
          <line x1="21" y1="21" x2="16.65" y2="16.65" />
        </svg>
        <input
          type="text"
          placeholder="Search stocks, crypto..."
          className="bg-transparent text-sm outline-none w-full text-ink placeholder:text-faint"
        />
      </div>

      <div className="flex items-center gap-2 ml-auto">
        <button
          className="w-10 h-10 flex items-center justify-center rounded-full text-muted bg-fill hover:bg-primary-light hover:text-primary transition-colors relative"
          aria-label="Notifications"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9" />
            <path d="M13.73 21a2 2 0 01-3.46 0" />
          </svg>
          <span className="absolute top-2.5 right-2.5 w-1.5 h-1.5 rounded-full bg-loss" />
        </button>
        <button
          className="w-10 h-10 flex items-center justify-center rounded-full text-muted bg-fill hover:bg-primary-light hover:text-primary transition-colors"
          aria-label="Help"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <path d="M9.09 9a3 3 0 015.83 1c0 2-3 3-3 3" />
            <line x1="12" y1="17" x2="12.01" y2="17" />
          </svg>
        </button>
      </div>
    </header>
  );
}

export default Header