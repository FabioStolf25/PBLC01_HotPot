import { useEffect, useState } from "react";
import { IconButton } from "@mui/material";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import PauseIcon from "@mui/icons-material/Pause";
import PlayArrowIcon from "@mui/icons-material/PlayArrow";
import "./PhotoCarousel.css";

export interface CarouselPhoto {
  src: string;
  alt: string;
  caption: string;
}

interface PhotoCarouselProps {
  photos: CarouselPhoto[];
  label: string;
  intervalMs?: number;
}

export const PhotoCarousel = ({
  photos,
  label,
  intervalMs = 5000,
}: PhotoCarouselProps) => {
  const [current, setCurrent] = useState(0);
  const [hovered, setHovered] = useState(false);
  // Quem pede menos movimento no sistema começa com o carrossel parado.
  const [playing, setPlaying] = useState(
    () => !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  const go = (step: number) =>
    setCurrent((prev) => (prev + step + photos.length) % photos.length);

  useEffect(() => {
    if (!playing || hovered) return;
    const timer = setTimeout(
      () => setCurrent((prev) => (prev + 1) % photos.length),
      intervalMs,
    );
    return () => clearTimeout(timer);
  }, [playing, hovered, current, photos.length, intervalMs]);

  return (
    <section
      className="photo-carousel"
      aria-roledescription="carrossel"
      aria-label={label}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div className="photo-carousel-stage">
        {photos.map((photo, index) => (
          <figure
            key={photo.src}
            className={index === current ? "active" : undefined}
            aria-hidden={index !== current}
          >
            <img src={photo.src} alt={photo.alt} />
            <figcaption>{photo.caption}</figcaption>
          </figure>
        ))}
      </div>
      <div className="photo-carousel-controls">
        <IconButton onClick={() => go(-1)} aria-label="Foto anterior">
          <ChevronLeftIcon />
        </IconButton>
        {photos.map((photo, index) => (
          <button
            key={photo.src}
            type="button"
            className="photo-carousel-dot"
            aria-label={`Ver foto ${index + 1} de ${photos.length}`}
            aria-current={index === current}
            onClick={() => setCurrent(index)}
          />
        ))}
        <IconButton onClick={() => go(1)} aria-label="Próxima foto">
          <ChevronRightIcon />
        </IconButton>
        <IconButton
          onClick={() => setPlaying((prev) => !prev)}
          aria-label={playing ? "Pausar carrossel" : "Iniciar carrossel"}
        >
          {playing ? <PauseIcon /> : <PlayArrowIcon />}
        </IconButton>
      </div>
    </section>
  );
};
