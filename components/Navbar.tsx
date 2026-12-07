
import { siteContent } from "../site-content";

export default function Navbar() {
  return (
    <header className="site-nav">
      <a href="#" className="nav-logo">
        bday<span>.tours</span><sup>®</sup>
      </a>

      <nav className="nav-links">
        {siteContent.navigation.map((item) => (
          <a key={item.label} href={item.href}>
            {item.label}
          </a>
        ))}
      </nav>

      <div className="nav-status">
        <span className="status-dot" />
        OSAKA, JP
      </div>
    </header>
  );
}
