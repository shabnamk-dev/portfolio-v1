import MobileNav from "./MobileNav";
import ThemeToggle from "./ThemeToggle";

export default function Header() {
  return (
    <header className="top">
      <div className="wrap">
        <a className="mark" href="#top" aria-label="Back to the top">
          shabnam<b>.</b>
        </a>
        <div className="nav-wrap">
          <nav className="desktop-nav" aria-label="Sections">
            <a href="#work">work</a>
            <a href="#games">games</a>
            <a href="#about">about</a>
            <a href="#contact">say hi</a>
          </nav>
          <ThemeToggle />
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
