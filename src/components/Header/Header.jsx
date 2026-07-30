import './Header.css';
import logoImage from '../../assets/images/logo.svg';

export default function Header() {
    return (
        <header className="header">
            <div className="header__container">

                <a href="/" className="header__logo-link">
                    <img
                        className="header__logo"
                        src={logoImage}
                        alt="Московский Политех"
                    />
                </a>

                <nav className="header__nav">
                    <a href="#ring" className="header__link">
                        Основа кольца
                    </a>

                    <a href="#specifications" className="header__link">
                        Характеристики
                    </a>

                    <a href="#history" className="header__link">
                        История Политеха
                    </a>
                </nav>

            </div>
        </header>
    );
}