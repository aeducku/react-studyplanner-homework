import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__columns">
          <div className="footer__column">
            <h3 className="footer__title">Project</h3>
            <a href="#" className="footer__link">
              About this page
            </a>
            <a href="#" className="footer__link">
              How it was built
            </a>
            <a href="#" className="footer__link">
              React components
            </a>
          </div>

          <div className="footer__column">
            <h3 className="footer__title">More ideas</h3>
            <a href="#" className="footer__link">
              Task manager layout
            </a>
            <a href="#" className="footer__link">
              Simple notes page
            </a>
            <a href="#" className="footer__link">
              Profile settings view
            </a>
          </div>

          <div className="footer__column">
            <h3 className="footer__title">Social</h3>
            <div className="footer__socials">
              <a href="#" className="footer__social-link">
                Instagram
              </a>
              <a href="#" className="footer__social-link">
                GitHub
              </a>
              <a href="#" className="footer__social-link">
                LinkedIn
              </a>
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <span className="footer__note">
            This is a small React homework project. Layout and text are written
            manually for practice.
          </span>
          <span className="footer__copy">© 2025 StudyPlanner</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
