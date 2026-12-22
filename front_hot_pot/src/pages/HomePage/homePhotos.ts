// Fotos do Pexels, de uso gratuito (https://www.pexels.com/license/).
// Origem: https://www.pexels.com/photo/<número indicado em cada foto>/
import cozinha from "../../assets/home/cozinha.jpg"; // 5082877
import jogos from "../../assets/home/jogos.jpg"; // 8111367
import leitura from "../../assets/home/leitura.jpg"; // 35204044
import musica from "../../assets/home/musica.jpg"; // 7149165
import trilha from "../../assets/home/trilha.jpg"; // 7276582
import type { CarouselPhoto } from "../../components/PhotoCarousel/PhotoCarousel";

export const homePhotos: CarouselPhoto[] = [
  {
    src: jogos,
    alt: "Quatro pessoas em volta de uma mesa com um jogo de tabuleiro",
    caption: "Jogos de tabuleiro",
  },
  {
    src: trilha,
    alt: "Grupo com mochilas parado em uma trilha na floresta",
    caption: "Trilhas ao ar livre",
  },
  {
    src: musica,
    alt: "Grupo rindo ao redor de uma fogueira enquanto uma pessoa toca violão",
    caption: "Música em grupo",
  },
  {
    src: cozinha,
    alt: "Cinco pessoas preparando uma refeição juntas na cozinha",
    caption: "Culinária",
  },
  {
    src: leitura,
    alt: "Quatro pessoas conversando, uma delas com um livro aberto",
    caption: "Clubes de leitura",
  },
];
