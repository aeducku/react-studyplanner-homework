import "./Header.css";

function Header() {
  return (
    <header className="header">
      <div className="header__inner">
        <div className="header__left">
          <div className="header__logo">StudyPlanner</div>
          <nav className="header__nav">
            <a href="#" className="header__link header__link_active">
              Dashboard
            </a>
            <a href="#" className="header__link">
              Schedule
            </a>
            <a href="#" className="header__link">
              Notes
            </a>
          </nav>
        </div>

        <div className="header__right">
          <span className="header__hint">React practice project</span>
          <button className="header__button">Sign in</button>
        </div>
      </div>
    </header>
  );
}

export default Header;
