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
      { title: "Kestine Andrew's — Noteworthy Dev & Designer" },
      { name: "description", content: "Kestine Andrew's builds brands, designs systems, and ships software for ambitious companies. Brand identity, web development, mobile apps, software engineering, SEO and paid ads." },
      { name: "author", content: "Kestine Andrew's" },
      { property: "og:title", content: "Kestine Andrew's — Noteworthy Dev & Designer" },
      { property: "og:description", content: "Building brands. Designing systems. Shipping software." },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Noteworthy Dev" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Kestine Andrew's — Noteworthy Dev & Designer" },
      { name: "twitter:description", content: "Building brands. Designing systems. Shipping software." },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Tektur:wght@500;600;700;800;900&display=swap" },
    ],
    scripts: [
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
