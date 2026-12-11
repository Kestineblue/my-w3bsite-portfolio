import { ArrowUpRight } from "lucide-react";
import { youtubeChannelUrl, youtubeVideos } from "../../lib/youtube-data";
import { Button } from "../ui/button";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "../ui/carousel";
import { LiteYouTube } from "./LiteYouTube";
import { SectionLabel } from "./SectionLabel";

export function YouTubeCarousel() {
  return (
    <section id="content" className="border-b border-border bg-surface" aria-label="YouTube videos">
      <div className="mx-auto max-w-[1400px] px-5 py-20 sm:px-8 sm:py-24">
        <SectionLabel id="YOUTUBE">Documenting the process</SectionLabel>
        <Carousel opts={{ align: "start", loop: false }} className="mt-8" aria-label="Design and development videos">
          <div className="mb-7 flex flex-wrap items-center justify-between gap-5">
            <div className="flex flex-wrap items-center gap-4">
              <p className="max-w-xl text-sm text-muted-foreground">Design and development videos from my channel.</p>
              <Button asChild variant="outline" size="sm"><a href={youtubeChannelUrl} target="_blank" rel="noopener noreferrer">Visit channel <ArrowUpRight /></a></Button>
            </div>
            <div className="flex shrink-0 gap-2">
              <CarouselPrevious className="static h-11 w-11 translate-y-0 rounded-none" title="Previous video" />
              <CarouselNext className="static h-11 w-11 translate-y-0 rounded-none" title="Next video" />
            </div>
          </div>
          <CarouselContent className="-ml-5">
            {youtubeVideos.map((video, index) => (
              <CarouselItem key={video.id} className="basis-[90%] pl-5 sm:basis-[65%] lg:basis-[42%]">
                <article className="overflow-hidden border border-border bg-background">
                  <LiteYouTube id={video.id} title={video.title} thumbnail={video.thumbnail} />
                  <div className="p-5 sm:p-6">
                    <div className="flex items-center justify-between gap-3">
                      <span className="tick-label">[{String(index + 1).padStart(2, "0")}]</span>
                      <span className="tick-label text-primary">{video.category}</span>
                    </div>
                    <h3 className="mt-4 min-h-14 font-display text-xl font-bold uppercase leading-snug">{video.title}</h3>
                    <Button asChild variant="link" className="mt-4 h-auto justify-start p-0 text-xs uppercase">
                      <a href={`https://www.youtube.com/watch?v=${video.id}`} target="_blank" rel="noopener noreferrer">
                        Watch on YouTube <ArrowUpRight />
                      </a>
                    </Button>
                  </div>
                </article>
              </CarouselItem>
            ))}
          </CarouselContent>
        </Carousel>
      </div>
    </section>
  );
}