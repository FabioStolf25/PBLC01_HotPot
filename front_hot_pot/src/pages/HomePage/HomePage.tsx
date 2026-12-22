import { Box, Button, Typography } from "@mui/material";
import { Link } from "react-router-dom";
import { useAuth } from "../../auth/AuthContext";
import { SiteHeader } from "../../components/SiteHeader/SiteHeader";
import { SiteFooter } from "../../components/SiteFooter/SiteFooter";
import { PhotoCarousel } from "../../components/PhotoCarousel/PhotoCarousel";
import { homePhotos } from "./homePhotos";
import "./HomePage.css";

const steps = [
  {
    title: "Encontre um evento",
    text: "Veja os encontros disponíveis e escolha um que combine com os seus hobbies.",
  },
  {
    title: "Participe",
    text: "Abra o evento para conhecer os detalhes e pedir a sua inscrição.",
  },
  {
    title: "Crie o seu",
    text: "Não achou o que procurava? Cadastre um evento e reúna o seu grupo.",
  },
];

export const HomePage = () => {
  const { user } = useAuth();

  return (
    <Box className="home-page" sx={{ bgcolor: "background.default" }}>
      <SiteHeader />
      <main className="home-content">
        <div className="home-intro">
          <Typography variant="h3" component="h1">
            Bem-vindo{user?.name ? `, ${user.name}` : ""}!
          </Typography>
          <Typography variant="h6" component="p" color="text.secondary">
            O HotPot aproxima pessoas com hobbies parecidos em pequenos
            encontros.
          </Typography>
        </div>

        <PhotoCarousel photos={homePhotos} label="Fotos de encontros" />

        <section className="home-about">
          <div>
            <Typography variant="h4" component="h2" gutterBottom>
              Sobre o site
            </Typography>
            <Typography sx={{ mb: 3, lineHeight: 1.7 }}>
              Ter um hobby é bom, e dividir esse hobby com alguém é melhor
              ainda. Aqui você encontra gente que gosta de cozinhar, jogar,
              fazer trilha, ouvir música ou ler, e combina de se ver
              pessoalmente em grupos pequenos.
            </Typography>
            <Button
              component={Link}
              to="/eventos"
              variant="contained"
              size="large"
            >
              Ver eventos disponíveis
            </Button>
          </div>
          <ol className="home-steps">
            {steps.map((step) => (
              <li key={step.title}>
                <Typography variant="h6" component="h3">
                  {step.title}
                </Typography>
                <Typography color="text.secondary">{step.text}</Typography>
              </li>
            ))}
          </ol>
        </section>
      </main>
      <SiteFooter />
    </Box>
  );
};
