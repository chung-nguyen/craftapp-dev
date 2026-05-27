import { HomePageClient } from "./HomePageClient";

export function HomePageView() {
  return (
    <HomePageClient>
  {/* Preloader Start */}
  <div className="se-pre-con" />
  {/* Preloader Ends */}
  {/* Header 
    ============================================= */}
  <header id="home">
    {/* Start Navigation */}
    <nav className="navbar navbar-default navbar-fixed navbar-transparent white bootsnav">
      <div className="container">
        {/* Start Header Navigation */}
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
        {/* End Header Navigation */}
        {/* Collect the nav links, forms, and other content for toggling */}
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
        {/* /.navbar-collapse */}
      </div>
    </nav>
    {/* End Navigation */}
  </header>
  {/* End Header */}
  {/* Start Banner 
    ============================================= */}
  <div
    className="banner-area text-center wavesshape transparent-nav text-light shadow dark small-text bg-fixed"
    style={{ backgroundImage: "url(/hayper/assets/img/banner/18.jpg)" }}
  >
    {/* Particle Effect */}
    <div id="particles-js" />
    <div className="box-table">
      <div className="box-cell">
        <div className="container">
          <div className="row">
            <div className="col-md-10 col-md-offset-1">
              <div className="content" data-animation="animated fadeInUpBig">
                <h2>
                  <span>Lets start with us</span>
                </h2>
                <h1>get solution for your Business</h1>
                <a className="btn circle btn-light effect btn-sm" href="#">
                  Learn more
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  {/* End Banner */}
  {/* Start About 
    ============================================= */}
  <div id="about" className="about-area video-info default-padding">
    <div className="container">
      <div className="row">
        <div className="col-md-6 default info">
          <h2>
            Welcome to our <br />
            creative solutions
          </h2>
          <p>
            Both rest of know draw fond post as. It agreement defective to
            excellent. Feebly do engage of narrow. Extensive repulsive belonging
            depending if promotion be zealously as. Preference inquietude ask
            now are dispatched led appearance. Small meant in so doubt hopes.
          </p>
          <h3>Why Choose Us</h3>
          <ul>
            <li>
              <i className="fas fa-check-double" /> Elderly is detract tedious
              assured private
            </li>
            <li>
              <i className="fas fa-check-double" /> Do travelling companions
              contrasted
            </li>
            <li>
              <i className="fas fa-check-double" /> Mistress strongly remember
              up
            </li>
            <li>
              <i className="fas fa-check-double" /> Branched is on an ecstatic
              directly it
            </li>
          </ul>
          <a href="#" className="btn circle btn-theme effect btn-md">
            Read more
          </a>
        </div>
        <div className="col-md-6 services-info text-center">
          <div className="row">
            <div className="col-md-6 col-sm-6 equal-height">
              <div
                className="item bg-cover"
                style={{ backgroundImage: "url(/hayper/assets/img/services/1.jpg)" }}
              >
                <a href="#">
                  <i className="flaticon-jigsaws" />
                  <h4>Creative Solutions</h4>
                </a>
              </div>
            </div>
            <div className="col-md-6 col-sm-6 equal-height">
              <div
                className="item bg-cover"
                style={{ backgroundImage: "url(/hayper/assets/img/services/2.jpg)" }}
              >
                <a href="#">
                  <i className="flaticon-sketch" />
                  <h4>Custom Design</h4>
                </a>
              </div>
            </div>
            <div className="col-md-6 col-sm-6 equal-height">
              <div
                className="item bg-cover"
                style={{ backgroundImage: "url(/hayper/assets/img/services/3.jpg)" }}
              >
                <a href="#">
                  <i className="flaticon-technical-support" />
                  <h4>Technical Support</h4>
                </a>
              </div>
            </div>
            <div className="col-md-6 col-sm-6 equal-height">
              <div
                className="item bg-cover"
                style={{ backgroundImage: "url(/hayper/assets/img/services/4.jpg)" }}
              >
                <a href="#">
                  <i className="flaticon-checked" />
                  <h4>Best Quality</h4>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  {/* End About */}
  {/* Start Our services
    ============================================= */}
  <div
    id="services"
    className="our-services bg-gray carousel-shadow default-padding"
  >
    <div className="container">
      <div className="row">
        <div className="site-heading">
          <div className="col-md-8">
            <h2>
              Our <span>services</span>
            </h2>
            <p>
              Able an hope of body. Any nay shyness article matters own removal
              nothing his forming. Gay own additions education satisfied the
              perpetual. If he cause manor happy. Without farther she exposed
              saw man led. Along on happy could cease green oh.
            </p>
          </div>
        </div>
      </div>
      <div className="row">
        <div className="col-md-12">
          <div className="services-items owl-carousel owl-theme text-center">
            <div className="item">
              <div className="icon">
                <i className="flaticon-layers-1" />
              </div>
              <div className="info">
                <h4>Branding</h4>
                <p>
                  As greatly removed calling pleased improve an. Last ask him
                  cold feel met spot shy want. Children me laughing we prospect
                  answered followed. At it went is song that held Chapter too
                  parties its letters
                </p>
                <a href="#">
                  Read More <i className="fas fa-angle-double-right" />
                </a>
              </div>
            </div>
            <div className="item">
              <div className="icon">
                <i className="flaticon-seo" />
              </div>
              <div className="info">
                <h4>Marketing</h4>
                <p>
                  As greatly removed calling pleased improve an. Last ask him
                  cold feel met spot shy want. Children me laughing we prospect
                  answered followed. At it went is song that held Chapter too
                  parties its letters
                </p>
                <a href="#">
                  Read More <i className="fas fa-angle-double-right" />
                </a>
              </div>
            </div>
            <div className="item">
              <div className="icon">
                <i className="flaticon-growth" />
              </div>
              <div className="info">
                <h4>Development</h4>
                <p>
                  As greatly removed calling pleased improve an. Last ask him
                  cold feel met spot shy want. Children me laughing we prospect
                  answered followed. At it went is song that held Chapter too
                  parties its letters
                </p>
                <a href="#">
                  Read More <i className="fas fa-angle-double-right" />
                </a>
              </div>
            </div>
            <div className="item">
              <div className="icon">
                <i className="flaticon-browser" />
              </div>
              <div className="info">
                <h4>Web Design</h4>
                <p>
                  As greatly removed calling pleased improve an. Last ask him
                  cold feel met spot shy want. Children me laughing we prospect
                  answered followed. At it went is song that held Chapter too
                  parties its letters
                </p>
                <a href="#">
                  Read More <i className="fas fa-angle-double-right" />
                </a>
              </div>
            </div>
            <div className="item">
              <div className="icon">
                <i className="flaticon-network" />
              </div>
              <div className="info">
                <h4>Social Media</h4>
                <p>
                  As greatly removed calling pleased improve an. Last ask him
                  cold feel met spot shy want. Children me laughing we prospect
                  answered followed. At it went is song that held Chapter too
                  parties its letters
                </p>
                <a href="#">
                  Read More <i className="fas fa-angle-double-right" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  {/* End  Our services */}
  {/* Start Portfolio
    ============================================= */}
  <div id="portfolio" className="portfolio-area default-padding">
    <div className="container">
      <div className="row">
        <div className="site-heading">
          <div className="col-md-8">
            <h2>
              Recent <span>Work</span>
            </h2>
            <p>
              Able an hope of body. Any nay shyness article matters own removal
              nothing his forming. Gay own additions education satisfied the
              perpetual. If he cause manor happy. Without farther she exposed
              saw man led. Along on happy could cease green oh.
            </p>
          </div>
        </div>
      </div>
      <div className="portfolio-items-area">
        <div className="row">
          <div className="col-md-12 portfolio-content">
            <div className="mix-item-menu active-theme">
              <button className="active" data-filter="*">
                All
              </button>
              <button data-filter=".development">Food</button>
              <button data-filter=".design">Home</button>
              <button data-filter=".photography">Education</button>
              <button data-filter=".branding">Children</button>
              <button data-filter=".video">Water</button>
            </div>
            {/* End Mixitup Nav*/}
            <div className="row magnific-mix-gallery masonary text-light">
              <div id="portfolio-grid" className="portfolio-items col-3">
                <div className="pf-item branding photography">
                  <div className="effect-item">
                    <img src="/hayper/assets/img/portfolio/1.jpg" alt="thumb" />
                    <div className="overlay">
                      <h3>Creative Design</h3>
                      <a
                        href="/hayper/assets/img/portfolio/1.jpg"
                        className="item popup-link"
                      >
                        <i className="fa fa-expand" />
                      </a>
                      <a href="#">
                        <i className="fas fa-link" />
                      </a>
                    </div>
                  </div>
                </div>
                <div className="pf-item video development">
                  <div className="effect-item">
                    <img src="/hayper/assets/img/portfolio/2.jpg" alt="thumb" />
                    <div className="overlay">
                      <h3>Retina Ready</h3>
                      <a
                        href="/hayper/assets/img/portfolio/2.jpg"
                        className="item popup-link"
                      >
                        <i className="fa fa-expand" />
                      </a>
                      <a href="#">
                        <i className="fas fa-link" />
                      </a>
                    </div>
                  </div>
                </div>
                <div className="pf-item design photography">
                  <div className="effect-item">
                    <img src="/hayper/assets/img/portfolio/3.jpg" alt="thumb" />
                    <div className="overlay">
                      <h3>Responsive</h3>
                      <a
                        href="/hayper/assets/img/portfolio/3.jpg"
                        className="item popup-link"
                      >
                        <i className="fa fa-expand" />
                      </a>
                      <a href="#">
                        <i className="fas fa-link" />
                      </a>
                    </div>
                  </div>
                </div>
                <div className="pf-item branding video">
                  <div className="effect-item">
                    <img src="/hayper/assets/img/portfolio/4.jpg" alt="thumb" />
                    <div className="overlay">
                      <h3>User Friendly</h3>
                      <a
                        href="/hayper/assets/img/portfolio/4.jpg"
                        className="item popup-link"
                      >
                        <i className="fa fa-expand" />
                      </a>
                      <a href="#">
                        <i className="fas fa-link" />
                      </a>
                    </div>
                  </div>
                </div>
                <div className="pf-item design photography">
                  <div className="effect-item">
                    <img src="/hayper/assets/img/portfolio/5.jpg" alt="thumb" />
                    <div className="overlay">
                      <h3>Customer Support</h3>
                      <a
                        href="/hayper/assets/img/portfolio/5.jpg"
                        className="item popup-link"
                      >
                        <i className="fa fa-expand" />
                      </a>
                      <a href="#">
                        <i className="fas fa-link" />
                      </a>
                    </div>
                  </div>
                </div>
                <div className="pf-item branding design development">
                  <div className="effect-item">
                    <img src="/hayper/assets/img/portfolio/6.jpg" alt="thumb" />
                    <div className="overlay">
                      <h3>Well Documented</h3>
                      <a
                        href="/hayper/assets/img/portfolio/6.jpg"
                        className="item popup-link"
                      >
                        <i className="fa fa-expand" />
                      </a>
                      <a href="#">
                        <i className="fas fa-link" />
                      </a>
                    </div>
                  </div>
                </div>
                <div className="pf-item branding design development">
                  <div className="effect-item">
                    <img src="/hayper/assets/img/portfolio/7.jpg" alt="thumb" />
                    <div className="overlay">
                      <h3>Well Documented</h3>
                      <a
                        href="/hayper/assets/img/portfolio/7.jpg"
                        className="item popup-link"
                      >
                        <i className="fa fa-expand" />
                      </a>
                      <a href="#">
                        <i className="fas fa-link" />
                      </a>
                    </div>
                  </div>
                </div>
                <div className="pf-item branding design development">
                  <div className="effect-item">
                    <img src="/hayper/assets/img/portfolio/8.jpg" alt="thumb" />
                    <div className="overlay">
                      <h3>Well Documented</h3>
                      <a
                        href="/hayper/assets/img/portfolio/8.jpg"
                        className="item popup-link"
                      >
                        <i className="fa fa-expand" />
                      </a>
                      <a href="#">
                        <i className="fas fa-link" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  {/* End Portfolio */}
  {/* Start Video Area
    ============================================= */}
  <div
    className="video-area padding-xl text-center bg-fixed text-light shadow dark"
    style={{ backgroundImage: "url(/hayper/assets/img/banner/5.jpg)" }}
  >
    <div className="container">
      <div className="row">
        <div className="col-md-8 col-md-offset-2">
          <div className="video-heading">
            <h2>Watch Promo Video</h2>
          </div>
        </div>
      </div>
      <div className="row">
        <div className="video-info">
          <div className="overlay-video">
            <a
              className="popup-youtube video-play-button"
              href="https://www.youtube.com/watch?v=vQqZIFCab9o"
            >
              <i className="fa fa-play" />
            </a>
          </div>
        </div>
      </div>
    </div>
  </div>
  {/* End Video Area */}
  {/* Start Team Area
    ============================================= */}
  <div id="team" className="team-area default-padding carousel-shadow">
    <div className="container">
      <div className="row">
        <div className="site-heading">
          <div className="col-md-8">
            <h2>
              Creative <span>Members</span>
            </h2>
            <p>
              Able an hope of body. Any nay shyness article matters own removal
              nothing his forming. Gay own additions education satisfied the
              perpetual. If he cause manor happy. Without farther she exposed
              saw man led. Along on happy could cease green oh.
            </p>
          </div>
        </div>
      </div>
      <div className="row">
        <div className="col-md-12">
          <div className="team-items text-center team-carousel owl-carousel owl-theme">
            <div className="item">
              <div className="thumb">
                <img src="/hayper/assets/img/team/7.jpg" alt="Thumb" />
                <div className="bio-title">
                  <h4>Monia Jony</h4>
                  <span>Managing Director</span>
                </div>
              </div>
              <div className="info">
                <p>
                  As greatly removed calling pleased improve an. Last ask him
                  cold feel met spot shy want. Children me laughing we prospect
                  answered followed. At it went is song that held Chapter too
                  parties its letters
                </p>
                <ul>
                  <li className="facebook">
                    <a href="#">
                      <i className="fab fa-facebook-f" />
                    </a>
                  </li>
                  <li className="g-plus">
                    <a href="#">
                      <i className="fab fa-google-plus-g" />
                    </a>
                  </li>
                  <li className="pinterest">
                    <a href="#">
                      <i className="fab fa-pinterest-p" />
                    </a>
                  </li>
                  <li className="instagram">
                    <a href="#">
                      <i className="fab fa-instagram" />
                    </a>
                  </li>
                </ul>
              </div>
            </div>
            <div className="item">
              <div className="thumb">
                <img src="/hayper/assets/img/team/9.jpg" alt="Thumb" />
                <div className="bio-title">
                  <h4>Bubon Moni</h4>
                  <span>Executive Officer</span>
                </div>
              </div>
              <div className="info">
                <p>
                  As greatly removed calling pleased improve an. Last ask him
                  cold feel met spot shy want. Children me laughing we prospect
                  answered followed. At it went is song that held Chapter too
                  parties its letters
                </p>
                <ul>
                  <li className="facebook">
                    <a href="#">
                      <i className="fab fa-facebook-f" />
                    </a>
                  </li>
                  <li className="g-plus">
                    <a href="#">
                      <i className="fab fa-google-plus-g" />
                    </a>
                  </li>
                  <li className="pinterest">
                    <a href="#">
                      <i className="fab fa-pinterest-p" />
                    </a>
                  </li>
                  <li className="instagram">
                    <a href="#">
                      <i className="fab fa-instagram" />
                    </a>
                  </li>
                </ul>
              </div>
            </div>
            <div className="item">
              <div className="thumb">
                <img src="/hayper/assets/img/team/8.jpg" alt="Thumb" />
                <div className="bio-title">
                  <h4>Sonil Avaira</h4>
                  <span>OPP Developer</span>
                </div>
              </div>
              <div className="info">
                <p>
                  As greatly removed calling pleased improve an. Last ask him
                  cold feel met spot shy want. Children me laughing we prospect
                  answered followed. At it went is song that held Chapter too
                  parties its letters
                </p>
                <ul>
                  <li className="facebook">
                    <a href="#">
                      <i className="fab fa-facebook-f" />
                    </a>
                  </li>
                  <li className="g-plus">
                    <a href="#">
                      <i className="fab fa-google-plus-g" />
                    </a>
                  </li>
                  <li className="pinterest">
                    <a href="#">
                      <i className="fab fa-pinterest-p" />
                    </a>
                  </li>
                  <li className="instagram">
                    <a href="#">
                      <i className="fab fa-instagram" />
                    </a>
                  </li>
                </ul>
              </div>
            </div>
            <div className="item">
              <div className="thumb">
                <img src="/hayper/assets/img/team/2.jpg" alt="Thumb" />
                <div className="bio-title">
                  <h4>Mark Henry</h4>
                  <span>Senior Designer</span>
                </div>
              </div>
              <div className="info">
                <p>
                  As greatly removed calling pleased improve an. Last ask him
                  cold feel met spot shy want. Children me laughing we prospect
                  answered followed. At it went is song that held Chapter too
                  parties its letters
                </p>
                <ul>
                  <li className="facebook">
                    <a href="#">
                      <i className="fab fa-facebook-f" />
                    </a>
                  </li>
                  <li className="g-plus">
                    <a href="#">
                      <i className="fab fa-google-plus-g" />
                    </a>
                  </li>
                  <li className="pinterest">
                    <a href="#">
                      <i className="fab fa-pinterest-p" />
                    </a>
                  </li>
                  <li className="instagram">
                    <a href="#">
                      <i className="fab fa-instagram" />
                    </a>
                  </li>
                </ul>
              </div>
            </div>
            <div className="item">
              <div className="thumb">
                <img src="/hayper/assets/img/team/3.jpg" alt="Thumb" />
                <div className="bio-title">
                  <h4>Anno Jonam</h4>
                  <span>Marketing Manager</span>
                </div>
              </div>
              <div className="info">
                <p>
                  As greatly removed calling pleased improve an. Last ask him
                  cold feel met spot shy want. Children me laughing we prospect
                  answered followed. At it went is song that held Chapter too
                  parties its letters
                </p>
                <ul>
                  <li className="facebook">
                    <a href="#">
                      <i className="fab fa-facebook-f" />
                    </a>
                  </li>
                  <li className="g-plus">
                    <a href="#">
                      <i className="fab fa-google-plus-g" />
                    </a>
                  </li>
                  <li className="pinterest">
                    <a href="#">
                      <i className="fab fa-pinterest-p" />
                    </a>
                  </li>
                  <li className="instagram">
                    <a href="#">
                      <i className="fab fa-instagram" />
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  {/* End Team Area */}
  {/* Start Fun Factor 
    ============================================= */}
  <div
    className="fun-factor-area text-light default-padding bottom-less text-center bg-fixed shadow theme-hard"
    style={{ backgroundImage: "url(/hayper/assets/img/banner/9.jpg)" }}
  >
    <div className="container">
      <div className="row">
        <div className="col-md-12">
          <div className="col-md-3 col-sm-6 item">
            <div className="fun-fact">
              <i className="flaticon-jigsaws" />
              <div className="timer" data-to={2330} data-speed={5000} />
              <span className="medium">Projects Done</span>
            </div>
          </div>
          <div className="col-md-3 col-sm-6 item">
            <div className="fun-fact">
              <i className="flaticon-cloud-computing-2" />
              <div className="timer" data-to={12345} data-speed={5000} />
              <span className="medium">Download</span>
            </div>
          </div>
          <div className="col-md-3 col-sm-6 item">
            <div className="fun-fact">
              <i className="flaticon-baby-girl" />
              <div className="timer" data-to={50} data-speed={5000} />
              <span className="medium">Happy Clients</span>
            </div>
          </div>
          <div className="col-md-3 col-sm-6 item">
            <div className="fun-fact">
              <i className="flaticon-users" />
              <div className="timer" data-to={2348} data-speed={5000} />
              <span className="medium">Active User</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  {/* End Fun Factor */}
  {/* Start Pricing Area
    ============================================= */}
  <div id="pricing" className="pricing-area default-padding bottom-less">
    <div className="container">
      <div className="row">
        <div className="site-heading">
          <div className="col-md-8">
            <h2>
              Best <span>Pricing</span>
            </h2>
            <p>
              Able an hope of body. Any nay shyness article matters own removal
              nothing his forming. Gay own additions education satisfied the
              perpetual. If he cause manor happy. Without farther she exposed
              saw man led. Along on happy could cease green oh.
            </p>
          </div>
        </div>
      </div>
      <div className="row">
        <div className="pricing pricing-simple text-center">
          <div className="col-md-4">
            <div className="pricing-item">
              <ul>
                <li className="pricing-header">
                  <h4>Basic</h4>
                  <h2>$29.00</h2>
                  <span>Per Month</span>
                </li>
                <li>Business Analyzing</li>
                <li>24/7 Tech Suport</li>
                <li>Operational Excellence</li>
                <li>Knowledge Management</li>
                <li>Business Idea Ready</li>
                <li>2 database</li>
                <li>Customer Support</li>
                <li className="footer">
                  <a className="btn circle btn-dark border btn-sm" href="#">
                    Buy This Plan
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="col-md-4">
            <div className="pricing-item active">
              <ul>
                <li className="pricing-header">
                  <h4>Standard</h4>
                  <h2>$29.00</h2>
                  <span>Per Month</span>
                  <span className="badge">recommend</span>
                </li>
                <li>Full Business Analyzing</li>
                <li>24/7 Tech Suport</li>
                <li>Next Generation Accounting</li>
                <li>Online staff training sessions</li>
                <li>Business Idea Ready</li>
                <li>2 database</li>
                <li>Customer Support</li>
                <li className="footer">
                  <a className="btn circle btn-theme effect btn-sm" href="#">
                    Buy This Plan
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="col-md-4">
            <div className="pricing-item">
              <ul>
                <li className="pricing-header">
                  <h4>Complete</h4>
                  <h2>$29.00</h2>
                  <span>Per Month</span>
                </li>
                <li>Digital Transformation</li>
                <li>24/7 Tech Suport</li>
                <li>Supply Chain Optimization</li>
                <li>Management + People Strategy</li>
                <li>Business Idea Ready</li>
                <li>2 database</li>
                <li>Customer Support</li>
                <li className="footer">
                  <a className="btn circle btn-dark border btn-sm" href="#">
                    Buy This Plan
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  {/* End Pricing Table */}
  {/* Start Skill 
    ============================================= */}
  <div className="skill-area bg-gray">
    <div className="container-full">
      <div className="row">
        <div
          className="col-md-6 thumb bg-cover"
          style={{ backgroundImage: "url(/hayper/assets/img/banner/3.jpg)" }}
        />
        <div className="col-md-6 info">
          <div className="site-heading">
            <h2>
              Our <span>Skill</span>
            </h2>
            <p>
              Able an hope of body. Any nay shyness article matters own removal
              nothing his forming. Gay own additions education satisfied the
              perpetual. If he cause manor happy. Without farther she exposed
              saw man led. Along on happy could cease green oh.
            </p>
            <p>
              Sitting mistake towards his few country ask. You delighted two
              rapturous six depending objection happiness something the
              partiality unaffected. Him she distrusts questions sportsmen.
              Tolerably pretended neglected on my earnestly by. Sex scale sir
              style truth ought.
            </p>
          </div>
          <div className="skills-section">
            {/* Progress Bar Start */}
            <div className="progress-box">
              <h5>
                Strategy &amp; Analysis <span className="pull-right">88%</span>
              </h5>
              <div className="progress">
                <div
                  className="progress-bar"
                  role="progressbar"
                  data-width={87}
                />
              </div>
            </div>
            <div className="progress-box">
              <h5>
                Eeconomic growth <span className="pull-right">95%</span>
              </h5>
              <div className="progress">
                <div
                  className="progress-bar"
                  role="progressbar"
                  data-width={96}
                />
              </div>
            </div>
            <div className="progress-box">
              <h5>
                Achieves goals <span className="pull-right">70%</span>
              </h5>
              <div className="progress">
                <div
                  className="progress-bar"
                  role="progressbar"
                  data-width={52}
                />
              </div>
            </div>
            {/* End Progressbar */}
          </div>
        </div>
      </div>
    </div>
  </div>
  {/* End Skill */}
  {/* Start Testimonials 
    ============================================= */}
  <div className="testimonials-area default-padding">
    <div className="container">
      <div className="row">
        <div className="site-heading">
          <div className="col-md-8">
            <h2>
              Customer <span>Testimonials</span>
            </h2>
            <p>
              Able an hope of body. Any nay shyness article matters own removal
              nothing his forming. Gay own additions education satisfied the
              perpetual. If he cause manor happy. Without farther she exposed
              saw man led. Along on happy could cease green oh.
            </p>
          </div>
        </div>
      </div>
      <div className="row">
        <div className="testimonials-items owl-carousel owl-theme">
          <div className="item">
            <div className="col-md-4 thumb">
              <img src="/hayper/assets/img/team/4.jpg" alt="Thumb" />
            </div>
            <div className="col-md-8 info">
              <i className="fas fa-quote-left" />
              <p>
                Sitting mistake towards his few country ask. You delighted two
                rapturous six depending objection happiness something the
                partiality unaffected
              </p>
              <p>
                Sitting mistake towards his few country ask. You delighted two
                rapturous six depending objection happiness something the
                partiality unaffected. Him she distrusts questions sportsmen.
                Tolerably pretended neglected on my earnestly by. Sex scale sir
                style truth ought.
              </p>
              <h4>
                By <span>Spark Monali</span>
              </h4>
            </div>
          </div>
          <div className="item">
            <div className="col-md-4 thumb">
              <img src="/hayper/assets/img/team/5.jpg" alt="Thumb" />
            </div>
            <div className="col-md-8 info">
              <i className="fas fa-quote-left" />
              <p>
                Sitting mistake towards his few country ask. You delighted two
                rapturous six depending objection happiness something the
                partiality unaffected
              </p>
              <p>
                Sitting mistake towards his few country ask. You delighted two
                rapturous six depending objection happiness something the
                partiality unaffected. Him she distrusts questions sportsmen.
                Tolerably pretended neglected on my earnestly by. Sex scale sir
                style truth ought.
              </p>
              <h4>
                By <span>Spark Monali</span>
              </h4>
            </div>
          </div>
          <div className="item">
            <div className="col-md-4 thumb">
              <img src="/hayper/assets/img/team/6.jpg" alt="Thumb" />
            </div>
            <div className="col-md-8 info">
              <i className="fas fa-quote-left" />
              <p>
                Sitting mistake towards his few country ask. You delighted two
                rapturous six depending objection happiness something the
                partiality unaffected
              </p>
              <p>
                Sitting mistake towards his few country ask. You delighted two
                rapturous six depending objection happiness something the
                partiality unaffected. Him she distrusts questions sportsmen.
                Tolerably pretended neglected on my earnestly by. Sex scale sir
                style truth ought.
              </p>
              <h4>
                By <span>Spark Monali</span>
              </h4>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  {/* End Testimonials */}
  {/* Start Blog 
    ============================================= */}
  <div id="blog" className="blog-area default-padding bottom-less bg-gray">
    <div className="container">
      <div className="row">
        <div className="site-heading">
          <div className="col-md-8">
            <h2>
              Recent <span>Blogs</span>
            </h2>
            <p>
              Able an hope of body. Any nay shyness article matters own removal
              nothing his forming. Gay own additions education satisfied the
              perpetual. If he cause manor happy. Without farther she exposed
              saw man led. Along on happy could cease green oh.
            </p>
          </div>
        </div>
      </div>
      <div className="row">
        <div className="blog-items">
          <div className="col-md-6 equal-height">
            <div className="item">
              <div
                className="thumb bg-cover col-md-6"
                style={{ backgroundImage: "url(/hayper/assets/img/blog/1.jpg)" }}
              >
                <div className="date">
                  <h4>
                    24 <span>Nov</span>
                  </h4>
                </div>
              </div>
              <div className="info col-md-6">
                <h4>
                  <a href="#">Objection happiness something</a>
                </h4>
                <div className="meta">
                  <ul>
                    <li>
                      <a href="#">
                        <i className="fas fa-user" /> Author
                      </a>
                    </li>
                    <li>
                      <a href="#">
                        <i className="fas fa-comments" /> 23
                      </a>
                    </li>
                  </ul>
                </div>
                <p>
                  Sitting mistake towards his few country ask. You delighted two
                  rapturous six depending objection happiness something the
                  partiality unaffected
                </p>
                <a href="#">
                  Read More <i className="fas fa-angle-double-right" />
                </a>
              </div>
            </div>
          </div>
          <div className="col-md-6 equal-height">
            <div className="item">
              <div
                className="thumb bg-cover col-md-6"
                style={{ backgroundImage: "url(/hayper/assets/img/blog/2.jpg)" }}
              >
                <div className="date">
                  <h4>
                    12 <span>Sep</span>
                  </h4>
                </div>
              </div>
              <div className="info col-md-6">
                <h4>
                  <a href="#">Cheerful whatever ladyship</a>
                </h4>
                <div className="meta">
                  <ul>
                    <li>
                      <a href="#">
                        <i className="fas fa-user" /> Author
                      </a>
                    </li>
                    <li>
                      <a href="#">
                        <i className="fas fa-comments" /> 55
                      </a>
                    </li>
                  </ul>
                </div>
                <p>
                  Sitting mistake towards his few country ask. You delighted two
                  rapturous six depending objection happiness something the
                  partiality unaffected
                </p>
                <a href="#">
                  Read More <i className="fas fa-angle-double-right" />
                </a>
              </div>
            </div>
          </div>
          <div className="col-md-6 equal-height">
            <div className="item">
              <div
                className="thumb bg-cover col-md-6"
                style={{ backgroundImage: "url(/hayper/assets/img/blog/4.jpg)" }}
              >
                <div className="date">
                  <h4>
                    16 <span>Oct</span>
                  </h4>
                </div>
              </div>
              <div className="info col-md-6">
                <h4>
                  <a href="#">Remarkably did increasing</a>
                </h4>
                <div className="meta">
                  <ul>
                    <li>
                      <a href="#">
                        <i className="fas fa-user" /> Author
                      </a>
                    </li>
                    <li>
                      <a href="#">
                        <i className="fas fa-comments" /> 12
                      </a>
                    </li>
                  </ul>
                </div>
                <p>
                  Sitting mistake towards his few country ask. You delighted two
                  rapturous six depending objection happiness something the
                  partiality unaffected
                </p>
                <a href="#">
                  Read More <i className="fas fa-angle-double-right" />
                </a>
              </div>
            </div>
          </div>
          <div className="col-md-6 equal-height">
            <div className="item">
              <div
                className="thumb bg-cover col-md-6"
                style={{ backgroundImage: "url(/hayper/assets/img/blog/3.jpg)" }}
              >
                <div className="date">
                  <h4>
                    29 <span>Dec</span>
                  </h4>
                </div>
              </div>
              <div className="info col-md-6">
                <h4>
                  <a href="#">Affronting everything discretion</a>
                </h4>
                <div className="meta">
                  <ul>
                    <li>
                      <a href="#">
                        <i className="fas fa-user" /> Author
                      </a>
                    </li>
                    <li>
                      <a href="#">
                        <i className="fas fa-comments" /> 108
                      </a>
                    </li>
                  </ul>
                </div>
                <p>
                  Sitting mistake towards his few country ask. You delighted two
                  rapturous six depending objection happiness something the
                  partiality unaffected
                </p>
                <a href="#">
                  Read More <i className="fas fa-angle-double-right" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  {/* End Blog */}
  {/* Start Contact 
    ============================================= */}
  <div id="contact" className="contact-form-area default-padding">
    <div className="container">
      <div className="row">
        {/* Start Contact Form */}
        <div className="col-md-7 contact-form">
          <div className="content">
            <div className="site-heading">
              <h2>
                Contact <span>Us</span>
              </h2>
              <p>
                Able an hope of body. Any nay shyness article matters own
                removal nothing his forming. Gay own additions education
                satisfied the perpetual. If he cause manor happy. Without
                farther she exposed saw man led. Along on happy could cease
                green oh.
              </p>
            </div>
            <form
              action="assets/mail/contact.php"
              method="POST"
              className="contact-form"
            >
              <div className="col-md-12">
                <div className="row">
                  <div className="form-group">
                    <input
                      className="form-control"
                      id="name"
                      name="name"
                      placeholder="Name"
                      type="text"
                    />
                    <span className="alert-error" />
                  </div>
                </div>
              </div>
              <div className="col-md-12">
                <div className="row">
                  <div className="form-group">
                    <input
                      className="form-control"
                      id="email"
                      name="email"
                      placeholder="Email*"
                      type="email"
                    />
                    <span className="alert-error" />
                  </div>
                </div>
              </div>
              <div className="col-md-12">
                <div className="row">
                  <div className="form-group">
                    <input
                      className="form-control"
                      id="phone"
                      name="phone"
                      placeholder="Phone"
                      type="text"
                    />
                    <span className="alert-error" />
                  </div>
                </div>
              </div>
              <div className="col-md-12">
                <div className="row">
                  <div className="form-group comments">
                    <textarea
                      className="form-control"
                      id="comments"
                      name="comments"
                      placeholder="Tell Us About Project *"
                      defaultValue={""}
                    />
                  </div>
                </div>
              </div>
              <div className="col-md-12">
                <div className="row">
                  <button type="submit" name="submit" id="submit">
                    Send Message <i className="fa fa-paper-plane" />
                  </button>
                </div>
              </div>
              {/* Alert Message */}
              <div className="col-md-12 alert-notification">
                <div id="message" className="alert-msg" />
              </div>
            </form>
          </div>
        </div>
        {/* End Contact Form */}
        <div className="col-md-5 address-info text-center">
          <ul>
            <li>
              <i className="fas fa-map-marker-alt" />
              <p>
                Our Location
                <span>Alexima, NT 456678</span>
              </p>
            </li>
            <li>
              <i className="fas fa-envelope-open" />
              <p>
                Send Us Mail
                <span>Info@yourdomain.com</span>
              </p>
            </li>
            <li>
              <i className="fas fa-mobile-alt" />
              <p>
                Call Us
                <span>+456 456 4443</span>
              </p>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </div>
  {/* End Contact */}
  {/* Start Footer 
    ============================================= */}
  <footer className="text-light default-padding centered bg-dark text-center">
    <div className="container">
      <div className="row">
        <div className="col-md-12">
          <div className="logo">
            <img src="/hayper/assets/img/logo-light.png" alt="Logo" />
          </div>
          <div className="footer-social">
            <ul>
              <li className="facebook">
                <a href="#">Fb</a>
              </li>
              <li className="twitter">
                <a href="#">Tw</a>
              </li>
              <li className="google">
                <a href="#">G+</a>
              </li>
              <li className="vimeo">
                <a href="#">Vm</a>
              </li>
            </ul>
          </div>
          <div className="copyright">
            <p>
              © Copyright 2018. Adipotto Template By <a href="#">Validthemes</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  </footer>
    </HomePageClient>
  );
}