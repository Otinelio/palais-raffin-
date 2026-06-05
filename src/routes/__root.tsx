import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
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
    <div className="flex min-h-screen items-center justify-center bg-midnight px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-serif text-gold">404</h1>
        <h2 className="mt-4 text-xl font-serif text-ivory">Page introuvable</h2>
        <p className="mt-2 text-sm text-ivory/60">Cette page n'existe pas ou a été déplacée.</p>
        <div className="mt-6">
          <a href="/" className="btn-gold">Retour à l'accueil</a>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  const router = useRouter();
  useEffect(() => { reportLovableError(error, { boundary: "tanstack_root_error_component" }); }, [error]);
  return (
    <div className="flex min-h-screen items-center justify-center bg-midnight px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-serif text-ivory">Une erreur s'est produite</h1>
        <p className="mt-2 text-sm text-ivory/60">Veuillez réessayer ou retourner à l'accueil.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button onClick={() => { router.invalidate(); reset(); }} className="btn-gold">Réessayer</button>
          <a href="/" className="btn-gold-outline">Accueil</a>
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
      { title: "Le Palais Raffiné — Restaurant • Bar • Terrasse — Lomé" },
      { name: "description", content: "L'art de recevoir au cœur de Lomé. Restaurant, bar et terrasse — cuisine raffinée, ambiance intimiste." },
      { name: "theme-color", content: "#0A1835" },
      { property: "og:title", content: "Le Palais Raffiné — Restaurant • Bar • Terrasse — Lomé" },
      { property: "og:description", content: "L'art de recevoir au cœur de Lomé. Restaurant, bar et terrasse — cuisine raffinée, ambiance intimiste." },
      { property: "og:type", content: "website" },
      { name: "twitter:title", content: "Le Palais Raffiné — Restaurant • Bar • Terrasse — Lomé" },
      { name: "twitter:description", content: "L'art de recevoir au cœur de Lomé. Restaurant, bar et terrasse — cuisine raffinée, ambiance intimiste." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/ede8ac6c-527e-4f27-8b9c-c1d1a9d0481c/id-preview-49b77e2e--d559c620-0234-4350-bd4c-a6ac26df170a.lovable.app-1780587633540.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/ede8ac6c-527e-4f27-8b9c-c1d1a9d0481c/id-preview-49b77e2e--d559c620-0234-4350-bd4c-a6ac26df170a.lovable.app-1780587633540.png" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@400;500;600;700&family=Montserrat:wght@300;400;500;600;700&display=swap" },
      { rel: "stylesheet", href: appCss },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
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
