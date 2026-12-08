import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

export default createMiddleware(routing);

export const config = {
  // `icon$`: src/app/icon.tsx has no dot in its URL, so it would get a locale redirect and 404.
  matcher: ["/((?!api|trpc|_next|_vercel|icon$|.*\\..*).*)"],
};
