"use client";

import Script from "next/script";
import { type ReactNode } from "react";

type HomePageClientProps = {
  children: ReactNode;
};

export function HomePageClient({ children }: HomePageClientProps) {
  const initHayper = () => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const $ = (window as any).jQuery;
    if (!$) return;

    $(".se-pre-con").fadeOut("slow");

    if ($.fn.owlCarousel) {
      $(".services-items.owl-carousel").owlCarousel({
        loop: true,
        margin: 30,
        nav: false,
        dots: true,
        autoplay: true,
        responsive: { 0: { items: 1 }, 768: { items: 2 }, 992: { items: 3 } },
      });

      $(".team-carousel.owl-carousel").owlCarousel({
        loop: true,
        margin: 30,
        nav: false,
        dots: true,
        autoplay: true,
        responsive: { 0: { items: 1 }, 768: { items: 2 }, 992: { items: 3 } },
      });

      $(".testimonials-items.owl-carousel").owlCarousel({
        loop: true,
        margin: 30,
        nav: false,
        dots: true,
        autoplay: true,
        items: 1,
      });
    }

    if ($.fn.magnificPopup) {
      $(".popup-link").magnificPopup({ type: "image" });
      $(".popup-youtube").magnificPopup({ type: "iframe" });
    }
  };

  return (
    <div className="hayper-template">
      {children}

      <Script
        src="/hayper/assets/js/jquery-1.12.4.min.js"
        strategy="afterInteractive"
        onLoad={() => {
          const scripts = [
            "/hayper/assets/js/bootstrap.min.js",
            "/hayper/assets/js/equal-height.min.js",
            "/hayper/assets/js/jquery.appear.js",
            "/hayper/assets/js/jquery.easing.min.js",
            "/hayper/assets/js/jquery.magnific-popup.min.js",
            "/hayper/assets/js/progress-bar.min.js",
            "/hayper/assets/js/owl.carousel.min.js",
            "/hayper/assets/js/wow.min.js",
            "/hayper/assets/js/isotope.pkgd.min.js",
            "/hayper/assets/js/imagesloaded.pkgd.min.js",
            "/hayper/assets/js/count-to.js",
            "/hayper/assets/js/bootsnav.js",
          ];

          let index = 0;
          const loadNext = () => {
            if (index >= scripts.length) {
              const main = document.createElement("script");
              main.src = "/hayper/assets/js/main.js";
              main.onload = initHayper;
              document.body.appendChild(main);
              return;
            }
            const script = document.createElement("script");
            script.src = scripts[index];
            script.onload = () => {
              index += 1;
              loadNext();
            };
            document.body.appendChild(script);
          };

          loadNext();
        }}
      />
    </div>
  );
}
