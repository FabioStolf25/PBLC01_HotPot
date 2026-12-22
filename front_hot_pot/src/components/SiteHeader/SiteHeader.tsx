import { Button, IconButton } from "@mui/material";
import LightModeIcon from "@mui/icons-material/LightMode";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../auth/AuthContext";
import { useThemeMode } from "../../theme/ThemeContext";
import "./SiteHeader.css";

const links = [
  { label: "Eventos disponíveis", path: "/eventos" },
  { label: "Cadastrar evento", path: "/eventos/novo" },
  { label: "Perfil", path: "/perfil" },
];

export const SiteHeader = () => {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const { isDark, toggleTheme } = useThemeMode();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="site-header">
      <div className="site-header-content">
        <Link to="/" className="site-header-brand">
          HotPot
        </Link>
        <nav className="site-header-nav" aria-label="Navegação principal">
          {links.map((link) => (
            <NavLink key={link.path} to={link.path} end>
              {link.label}
            </NavLink>
          ))}
        </nav>
        <div className="site-header-actions">
          <IconButton
            color="inherit"
            onClick={toggleTheme}
            aria-label="Alternar tema claro/escuro"
          >
            {isDark ? <LightModeIcon /> : <DarkModeIcon />}
          </IconButton>
          <Button color="inherit" onClick={handleLogout}>
            Sair
          </Button>
        </div>
      </div>
    </header>
  );
};
