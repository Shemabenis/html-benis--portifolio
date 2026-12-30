import Brand from './Brand.jsx';
import Icon from './Icon.jsx';

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'journey', label: 'Journey' },
  { id: 'contact', label: 'Contact' },
];

export default function Header({
  theme,
  onToggleTheme,
  menuOpen,
  onToggleMenu,
  onCloseMenu,
  onOpenChat,
  scrolled,
  activeSection,
}) {
  const nextTheme = theme === 'dark' ? 'light' : 'dark';
  const themeLabel = `Switch to ${nextTheme} theme`;

  const handleNavClick = (event) => {
    if (event.target instanceof Element && event.target.closest('a')) onCloseMenu();
  };

  const handleChatClick = () => {
    onCloseMenu();
    onOpenChat();
  };

  return (
    <header className={`site-header${scrolled ? ' scrolled' : ''}`}>
      <div className="container header-inner">
        <Brand />
        <nav
          className={`main-nav${menuOpen ? ' open' : ''}`}
          id="primary-nav"
          aria-label="Primary navigation"
          onClick={handleNavClick}
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              className={`nav-link${activeSection === item.id ? ' active' : ''}`}
              href={`#${item.id}`}
            >
              {item.label}
            </a>
          ))}
          <button className="nav-cta" type="button" onClick={handleChatClick}>Let's chat</button>
        </nav>
        <div className="header-actions">
          <button
            className="icon-btn theme-toggle"
            type="button"
            aria-label={themeLabel}
            title={themeLabel}
            onClick={onToggleTheme}
          >
            <Icon name="sun" className="icon icon-sun" />
            <Icon name="moon" className="icon icon-moon" />
          </button>
          <button
            className="icon-btn menu-toggle"
            type="button"
            aria-controls="primary-nav"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            onClick={onToggleMenu}
          >
            <span className="menu-lines" aria-hidden="true"><span /><span /></span>
          </button>
        </div>
      </div>
    </header>
  );
}
