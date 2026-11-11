import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import siteIcon from "../assets/logo.png";
import { reportLovableError } from "../lib/lovable-error-reporting";

function NotFoundComponent() {
  return (
    <main className="flex min-h-dvh items-center justify-center bg-background blueprint px-4">
      <div className="max-w-md text-center">
        <p className="tick-label">[ ERROR / 404 ]</p>
        <h1 className="display-xl mt-4 text-foreground">404</h1>
        <p className="mt-4 text-sm text-muted-foreground">
          This route is not in the system. Check the URL or return home.
        </p>
        <Link
          to="/"
          className="mt-8 inline-flex items-center gap-2 border border-foreground bg-foreground px-5 py-3 text-xs font-medium uppercase tracking-widest text-background transition hover:bg-primary hover:border-primary hover:text-primary-foreground"
        >
          ← Return Home
        </Link>
      </div>
    </main>
  );
}

function ErrorComponent({ error, reset }: import("@tanstack/react-router").ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-dvh items-center justify-center bg-background blueprint px-4">
      <div className="max-w-md text-center">
        <p className="tick-label">[ SYSTEM / FAULT ]</p>
        <h1 className="display-lg mt-4">Something broke</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          The page failed to render. You can retry or head back home.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <button
            onClick={() => { router.invalidate(); reset(); }}
            className="border border-primary bg-primary px-5 py-3 text-xs uppercase tracking-widest text-primary-foreground"
          >
            Try again
          </button>
          <a href="/" className="border border-foreground px-5 py-3 text-xs uppercase tracking-widest text-foreground">
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "theme-color", content: "#1B1B1B" },
      { name: "author", content: "Kestine Andrew's" },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Noteworthy Dev" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", type: "image/png", href: siteIcon },
    ],
    scripts: [
      { src: "https://cdn.aidesigner.ai/effects/runtime/v1.js", async: true },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: "Kestine Andrew's",
          alternateName: ["Noteworthy Dev", "Noteworthy Designer"],
          jobTitle: "Designer & Software Engineer",
          description: "Brand identity, web development, mobile apps, software engineering, SEO and paid ads.",
        }),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="dark">
      <head><HeadContent /></head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return (
    <QueryClientProvider client={queryClient}>
      <Outlet />
    </QueryClientProvider>
  );
}
