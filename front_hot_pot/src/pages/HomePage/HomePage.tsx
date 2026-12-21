import { Box, Button, IconButton, Stack, Typography } from "@mui/material";
import LightModeIcon from "@mui/icons-material/LightMode";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../auth/AuthContext";
import { useThemeMode } from "../../theme/ThemeContext";
import "./HomePage.css";

const sections = [
  { label: "Eventos", path: "/eventos" },
  { label: "Comentários", path: "/comentarios" },
  { label: "Interesses", path: "/interesses" },
  { label: "Perfil", path: "/perfil" },
];

export const HomePage = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { isDark, toggleTheme } = useThemeMode();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <Box
      className="home-page"
      sx={{
        background: isDark
          ? "linear-gradient(135deg, #1f1f1f 0%, #3a3a3a 100%)"
          : "linear-gradient(135deg, #e2cc0b 0%, #fbffc9 100%)",
      }}
    >
      <Box className="home-card" sx={{ bgcolor: "background.paper" }}>
        <IconButton
          onClick={toggleTheme}
          aria-label="Alternar tema claro/escuro"
          sx={{ alignSelf: "flex-end", mb: 1 }}
        >
          {isDark ? <LightModeIcon /> : <DarkModeIcon />}
        </IconButton>
        <Typography variant="h4" component="h1" align="center" gutterBottom>
          Bem-vindo{user?.name ? `, ${user.name}` : ""}!
        </Typography>
        <Typography variant="body1" align="center" sx={{ mb: 4 }}>
          O que você gostaria de gerenciar?
        </Typography>
        <Stack spacing={2} sx={{ width: "100%" }}>
          {sections.map((section) => (
            <Button
              key={section.path}
              variant="contained"
              size="large"
              onClick={() => navigate(section.path)}
            >
              {section.label}
            </Button>
          ))}
        </Stack>
        <Button
          variant="text"
          color="info"
          sx={{ mt: 3 }}
          onClick={handleLogout}
        >
          Sair
        </Button>
      </Box>
    </Box>
  );
};
