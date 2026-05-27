export function Header() {
  return (
    <header id="home">
      <nav className="navbar navbar-default navbar-fixed navbar-transparent white bootsnav">
        <div className="container">
          <div className="navbar-header">
            <button
              type="button"
              className="navbar-toggle"
              data-toggle="collapse"
              data-target="#navbar-menu"
            >
              <i className="fa fa-bars" />
            </button>
            <a className="navbar-brand" href="#home">
              <img
                src="/hayper/assets/img/logo-light.png"
                className="logo logo-display"
                alt="Logo"
              />
              <img
                src="/hayper/assets/img/logo.png"
                className="logo logo-scrolled"
                alt="Logo"
              />
            </a>
          </div>
          <div className="collapse navbar-collapse" id="navbar-menu">
            <ul
              className="nav navbar-nav navbar-right"
              data-in="fadeInDown"
              data-out="fadeOutUp"
            >
              <li>
                <a className="smooth-menu" href="#home">
                  Home
                </a>
              </li>
              <li>
                <a className="smooth-menu" href="#about">
                  About
                </a>
              </li>
              <li>
                <a className="smooth-menu" href="#services">
                  Services
                </a>
              </li>
              <li>
                <a className="smooth-menu" href="#portfolio">
                  Portfolio
                </a>
              </li>
              <li>
                <a className="smooth-menu" href="#team">
                  Team
                </a>
              </li>
              <li>
                <a className="smooth-menu" href="#pricing">
                  Pricing
                </a>
              </li>
              <li>
                <a className="smooth-menu" href="#blog">
                  Blog
                </a>
              </li>
              <li>
                <a className="smooth-menu" href="#contact">
                  contact
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
}
