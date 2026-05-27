const HAYPER_STYLES = [
  "https://fonts.googleapis.com/css?family=Open+Sans|Poppins:400,500,600,700,800&display=swap",
  "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.4/css/all.min.css",
  "/hayper/assets/css/bootstrap.min.css",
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
