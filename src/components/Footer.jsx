function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-top">
          <div className="footer-brand">
            <h3>🎬 Movie Explorer</h3>
            <p>
              A modern movie discovery platform for exploring films,
              viewing details, and enjoying cinema.
            </p>
          </div>

          <div className="footer-columns">
            <div className="footer-column">
              <h4>Explore</h4>
              <span>Popular Movies</span>
              <span>Latest Releases</span>
              <span>Movie Details</span>
            </div>

            <div className="footer-column">
              <h4>Project</h4>
              <span>React Application</span>
              <span>OMDb API</span>
              <span>Open Source</span>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Movie Explorer</span>
          <span>Designed & Developed by You</span>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
