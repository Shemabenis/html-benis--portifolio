import Brand from './Brand.jsx';
import Icon from './Icon.jsx';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <Brand />
        <p className="footer-note">© {year} UWIMANA SHEMA Benis. Designed and built from scratch.</p>
        <a className="back-top" href="#top" aria-label="Back to top"><Icon name="arrow-up" /></a>
      </div>
    </footer>
  );
}
