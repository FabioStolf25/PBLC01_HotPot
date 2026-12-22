import { useState } from "react";
import { Alert, ThemeProvider } from "@mui/material";
import { useNavigate } from "react-router-dom";
import {
  EventForm,
  type EventFormData,
} from "../../components/EventForm/EventForm";
import { SiteHeader } from "../../components/SiteHeader/SiteHeader";
import { SiteFooter } from "../../components/SiteFooter/SiteFooter";
import { lightTheme } from "../../theme/Theme";
import api from "../../api/axios";
import "./EventPage.css";

export const EventPage = () => {
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);

  const handleCreate = async (data: EventFormData) => {
    setError(null);
    try {
      await api.post("/event/events", data);
      navigate("/eventos");
    } catch {
      setError("Não foi possível criar o evento.");
    }
  };

  return (
    <div className="event-page">
      <SiteHeader />
      <main className="event-page-content">
        {/* O cartão do formulário é sempre claro, então usa o tema claro. */}
        <ThemeProvider theme={lightTheme}>
          {error && <Alert severity="error">{error}</Alert>}
          <EventForm onSubmit={handleCreate} />
        </ThemeProvider>
      </main>
      <SiteFooter />
    </div>
  );
};
