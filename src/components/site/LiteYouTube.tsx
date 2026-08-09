import { useState } from "react";
import { Play } from "lucide-react";

/**
 * Lazy YouTube facade — renders a static thumbnail until clicked,
 * then swaps in the iframe. Avoids loading ~1MB of YouTube JS on page load.
 */
export function LiteYouTube({ id, title }: { id: string; title: string }) {
  const [active, setActive] = useState(false);

  if (active) {
    return (
      <iframe
        className="aspect-video h-full w-full border-0"
        src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
        title={title}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        loading="lazy"
      />
    );
  }

  return (
    <button
      type="button"
      onClick={() => setActive(true)}
      aria-label={`Play video: ${title}`}
      className="group relative block aspect-video w-full overflow-hidden bg-background"
    >
      <img
        src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
        alt=""
        width={480}
        height={360}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover opacity-70 transition duration-500 group-hover:opacity-100"
      />
      <span className="absolute inset-0 grid place-items-center">
        <span className="grid h-14 w-14 place-items-center border border-foreground bg-background/70 transition group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
          <Play className="h-5 w-5" />
        </span>
      </span>
    </button>
  );
}
