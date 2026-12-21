import { Box, Button, IconButton, Typography } from "@mui/material";
import LightModeIcon from "@mui/icons-material/LightMode";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../auth/AuthContext";
import { useThemeMode } from "../../theme/ThemeContext";

interface PageHeaderProps {
  title: string;
}

export const PageHeader = ({ title }: PageHeaderProps) => {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const { isDark, toggleTheme } = useThemeMode();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        maxWidth: "70%",
        mx: "auto",
        pt: 3,
        pb: 2,
      }}
    >
      <Button variant="text" onClick={() => navigate("/")}>
        ← Início
      </Button>
      <Typography variant="h5" component="h1">
        {title}
      </Typography>
      <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
        <IconButton
          onClick={toggleTheme}
          aria-label="Alternar tema claro/escuro"
        >
          {isDark ? <LightModeIcon /> : <DarkModeIcon />}
        </IconButton>
        <Button variant="outlined" color="secondary" onClick={handleLogout}>
          Sair
        </Button>
      </Box>
    </Box>
  );
};
