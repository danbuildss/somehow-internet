import { XIcon, TelegramIcon } from "./Icons";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  return (
    <nav className="site-nav" id="nav" aria-label="Main navigation">
      <a href="/" className="nav-logo" aria-label="Somehow Internet — home">
        Somehow
      </a>
      <ul className="nav-links" role="list">
        <li className="nav-text"><a href="/#products">Products</a></li>
        <li className="nav-text nav-secondary"><a href="/#experiments">Experiments</a></li>
        <li className="nav-text nav-secondary"><a href="/#business">Business</a></li>
        <li className="nav-text nav-secondary"><a href="/#media">Media</a></li>
        <li className="nav-text nav-secondary"><a href="/#offline">Offline</a></li>
        <li className="nav-text"><a href="/#about">About</a></li>
        <li>
          <a
            href="https://x.com/somehowinternet"
            className="nav-icon-link"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Somehow Internet on X"
          >
            <XIcon size={14} />
          </a>
        </li>
        <li>
          <a
            href="https://t.me/somehowinternet"
            className="nav-icon-link"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Somehow Internet on Telegram"
          >
            <TelegramIcon size={14} />
          </a>
        </li>
        <li>
          <ThemeToggle />
        </li>
      </ul>
    </nav>
  );
}
