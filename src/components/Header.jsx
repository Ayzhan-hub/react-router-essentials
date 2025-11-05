import { Link } from "react-router";

export default function Header() {
  return (
    <header className="header">
      <nav className="nav">
        <Link to="/" className="link">
          Главная
        </Link>
        <Link to="/about" className="link">
          О нас
        </Link>
        <Link to="/contact" className="link">
          Контакты
        </Link>
      </nav>
    </header>
  );
}
