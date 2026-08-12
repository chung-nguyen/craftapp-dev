const HAYPER_STYLES = [
  "/hayper/assets/css/bootstrap.min.css",
  "/hayper/assets/css/font-awesome.min.css",
  "/hayper/assets/css/flaticon-set.css",
  "/hayper/assets/css/magnific-popup.css",
  "/hayper/assets/css/owl.carousel.min.css",
  "/hayper/assets/css/owl.theme.default.min.css",
  "/hayper/assets/css/animate.css",
  "/hayper/assets/css/bootsnav.css",
  "/hayper/style.css",
  "/hayper/assets/css/responsive.css",
] as const;

export function HayperStyles() {
  return (
    <>
      {HAYPER_STYLES.map((href) => (
        <link key={href} rel="stylesheet" href={href} />
      ))}
    </>
  );
}
