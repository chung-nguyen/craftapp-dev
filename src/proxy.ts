import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

export default createMiddleware(routing);

export const config = {
  // The root page already renders the default locale. Requiring at least one
  // path character prevents next-intl from rewriting `/` to `/en` while also
  // redirecting `/en` back to `/` when localePrefix is `as-needed`.
  matcher: "/((?!api|trpc|_next|_vercel|generate-video-ai-tools(?:/|$)|download-video(?:/|$)|.*\\..*).+)",
};
