"use client";

import Masonry from "react-masonry-css";

const ITEMS = [
  {
    classes: "branding photography",
    image: "/hayper/assets/img/portfolio/1.jpg",
    title: "Creative Design",
  },
  {
    classes: "video development",
    image: "/hayper/assets/img/portfolio/2.jpg",
    title: "Retina Ready",
  },
  {
    classes: "design photography",
    image: "/hayper/assets/img/portfolio/3.jpg",
    title: "Responsive",
  },
  {
    classes: "branding video",
    image: "/hayper/assets/img/portfolio/4.jpg",
    title: "User Friendly",
  },
  {
    classes: "design photography",
    image: "/hayper/assets/img/portfolio/5.jpg",
    title: "Customer Support",
  },
  {
    classes: "branding design development",
    image: "/hayper/assets/img/portfolio/6.jpg",
    title: "Well Documented",
  },
  {
    classes: "branding design development",
    image: "/hayper/assets/img/portfolio/7.jpg",
    title: "Well Documented",
  },
  {
    classes: "branding design development",
    image: "/hayper/assets/img/portfolio/8.jpg",
    title: "Well Documented",
  },
] as const;

const BREAKPOINTS = {
  default: 3,
  992: 2,
  768: 1,
} as const;

export function ToolsPageView() {
  return (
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
                perpetual. If he cause manor happy. Without farther she exposed saw
                man led. Along on happy could cease green oh.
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
              <div className="row magnific-mix-gallery masonary text-light">
                <Masonry
                  breakpointCols={BREAKPOINTS}
                  className="portfolio-items hayper-masonry-grid"
                  columnClassName="hayper-masonry-grid_column"
                >
                  {ITEMS.map((item) => (
                    <div key={`${item.image}-${item.title}`} className={`pf-item ${item.classes}`}>
                      <div className="effect-item">
                        <img src={item.image} alt="thumb" />
                        <div className="overlay">
                          <h3>{item.title}</h3>
                          <a href={item.image} className="item popup-link">
                            <i className="fa fa-expand" />
                          </a>
                          <a href="#">
                            <i className="fas fa-link" />
                          </a>
                        </div>
                      </div>
                    </div>
                  ))}
                </Masonry>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
