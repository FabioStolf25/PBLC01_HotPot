import { useEffect, useState, type ReactNode } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  Alert,
  Box,
  Button,
  Chip,
  CircularProgress,
  Paper,
  Snackbar,
  Typography,
} from "@mui/material";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import PlaceIcon from "@mui/icons-material/Place";
import PersonIcon from "@mui/icons-material/Person";
import GroupIcon from "@mui/icons-material/Group";
import ConfirmationNumberIcon from "@mui/icons-material/ConfirmationNumber";
import api from "../../api/axios";
import { getApiErrorMessage } from "../../api/errorMessage";
import { PageHeader } from "../../components/PageHeader/PageHeader";
import { ConfirmDialog } from "../../components/ConfirmDialog/ConfirmDialog";
import { EventComments } from "../../components/EventComments/EventComments";
import { JoinRequests } from "../../components/JoinRequests/JoinRequests";
import "./EventDetailsPage.css";

interface EventDetails {
  id: string;
  title: string;
  date: string;
  description: string;
  type: string;
  privacy: string | null;
  guestsLimit: number | null;
  ticketPrice: number | null;
  address: {
    street: string;
    number: string;
    city: string;
    state: string;
    cep: string;
  } | null;
  interests: { id: string; name: string; icon: string }[];
  organizer: { id: string; name: string } | null;
  isOrganizer: boolean;
  participantsCount: number;
  registrationStatus: string | null;
  registrationOpen: boolean;
}

const typeLabels: Record<string, string> = {
  HANGOUT: "Encontro",
  SOCIAL: "Evento social",
};
const privacyLabels: Record<string, string> = {
  Public: "Público",
  Private: "Privado",
};

const InfoRow = ({ icon, children }: { icon: ReactNode; children: ReactNode }) => (
  <Box className="event-details-info">
    {icon}
    <Box>{children}</Box>
  </Box>
);

const EventDetailsContent = ({ eventId }: { eventId: string }) => {
  const [event, setEvent] = useState<EventDetails | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [registrationError, setRegistrationError] = useState<string | null>(
    null,
  );
  const [confirmingCancel, setConfirmingCancel] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  const eventPath = `/event/events/${encodeURIComponent(eventId)}`;

  useEffect(() => {
    let active = true;
    api
      .get<EventDetails>(`${eventPath}/details`)
      .then((response) => active && setEvent(response.data))
      .catch(
        (error) =>
          active &&
          setLoadError(
            getApiErrorMessage(error, "Não foi possível carregar o evento."),
          ),
      );
    return () => {
      active = false;
    };
  }, [eventPath]);

  const refreshEvent = async () => {
    const response = await api.get<EventDetails>(`${eventPath}/details`);
    setEvent(response.data);
  };

  const changeRegistration = async (action: "join" | "leave") => {
    setConfirmingCancel(false);
    setSubmitting(true);
    setRegistrationError(null);
    try {
      const path = `${eventPath}/registration`;
      const response =
        action === "join"
          ? await api.post<EventDetails>(path)
          : await api.delete<EventDetails>(path);
      setEvent(response.data);
      setFeedback(
        action === "leave"
          ? "Inscrição cancelada."
          : response.data.registrationStatus === "Pending"
            ? "Solicitação enviada ao organizador."
            : "Inscrição confirmada!",
      );
    } catch (error) {
      setRegistrationError(
        getApiErrorMessage(error, "Não foi possível alterar sua inscrição."),
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (loadError) return <Alert severity="error">{loadError}</Alert>;
  if (!event) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", py: 6 }}>
        <CircularProgress />
      </Box>
    );
  }

  const isFull =
    event.guestsLimit !== null && event.participantsCount >= event.guestsLimit;

  const renderRegistration = () => {
    if (event.isOrganizer) {
      return <Alert severity="info">Você organiza este evento.</Alert>;
    }
    if (event.registrationStatus === "Declined") {
      return <Alert severity="warning">Sua solicitação foi recusada.</Alert>;
    }
    if (event.registrationStatus) {
      const pending = event.registrationStatus === "Pending";
      return (
        <>
          <Alert severity={pending ? "info" : "success"}>
            {pending
              ? "Sua solicitação aguarda a aprovação do organizador."
              : "Você está inscrito neste evento."}
          </Alert>
          <Button
            variant="outlined"
            color="error"
            disabled={submitting}
            onClick={() => setConfirmingCancel(true)}
          >
            {pending ? "Cancelar solicitação" : "Cancelar inscrição"}
          </Button>
        </>
      );
    }
    const label = !event.registrationOpen
      ? "Inscrições encerradas"
      : isFull
        ? "Evento lotado"
        : event.privacy === "Private"
          ? "Solicitar inscrição"
          : "Inscrever-se";
    return (
      <Button
        variant="contained"
        size="large"
        disabled={submitting || !event.registrationOpen || isFull}
        onClick={() => changeRegistration("join")}
      >
        {label}
      </Button>
    );
  };

  return (
    <>
      <Box className="event-details-banner">
        <Typography variant="h4" component="h2">
          {event.title}
        </Typography>
        <Box className="event-details-chips">
          <Chip
            label={typeLabels[event.type] ?? event.type}
            sx={{ bgcolor: "#222", color: "#fff" }}
          />
          {event.privacy && (
            <Chip
              label={privacyLabels[event.privacy] ?? event.privacy}
              sx={{ bgcolor: "#222", color: "#fff" }}
            />
          )}
          {event.interests.map((interest) => (
            <Chip
              key={interest.id}
              label={`${interest.icon} ${interest.name}`}
              sx={{ bgcolor: "#fff", color: "#222" }}
            />
          ))}
        </Box>
      </Box>

      <Box className="event-details-grid">
        <Paper sx={{ p: 3 }}>
          <Typography variant="h6" component="h3" gutterBottom>
            Sobre o evento
          </Typography>
          <Typography className="event-details-description">
            {event.description}
          </Typography>
        </Paper>

        <Paper className="event-details-side">
          <InfoRow icon={<CalendarMonthIcon />}>
            <Typography>
              {new Date(event.date).toLocaleString("pt-BR", {
                dateStyle: "long",
                timeStyle: "short",
              })}
            </Typography>
          </InfoRow>
          <InfoRow icon={<PlaceIcon />}>
            {event.address ? (
              <>
                <Typography>
                  {event.address.street}, {event.address.number}
                </Typography>
                <Typography variant="body2" color="textSecondary">
                  {event.address.city} - {event.address.state}, CEP{" "}
                  {event.address.cep}
                </Typography>
              </>
            ) : (
              <Typography>Local a definir</Typography>
            )}
          </InfoRow>
          {event.organizer && (
            <InfoRow icon={<PersonIcon />}>
              <Typography>Organizado por {event.organizer.name}</Typography>
            </InfoRow>
          )}
          <InfoRow icon={<GroupIcon />}>
            <Typography>
              {event.participantsCount}
              {event.guestsLimit !== null && ` de ${event.guestsLimit}`}{" "}
              {event.guestsLimit === null && event.participantsCount === 1
                ? "inscrito"
                : "inscritos"}
            </Typography>
          </InfoRow>
          <InfoRow icon={<ConfirmationNumberIcon />}>
            <Typography>
              {event.ticketPrice
                ? event.ticketPrice.toLocaleString("pt-BR", {
                    style: "currency",
                    currency: "BRL",
                  })
                : "Gratuito"}
            </Typography>
          </InfoRow>
          {registrationError && (
            <Alert severity="error">{registrationError}</Alert>
          )}
          {renderRegistration()}
        </Paper>
      </Box>

      {event.isOrganizer && (
        <JoinRequests eventPath={eventPath} onApproved={refreshEvent} />
      )}

      <EventComments eventPath={eventPath} />

      <ConfirmDialog
        open={confirmingCancel}
        title="Cancelar inscrição"
        message="Tem certeza que deseja cancelar? Sua vaga ficará livre para outra pessoa."
        confirmLabel="Sim, cancelar"
        onConfirm={() => changeRegistration("leave")}
        onCancel={() => setConfirmingCancel(false)}
      />
      <Snackbar
        open={Boolean(feedback)}
        autoHideDuration={4000}
        onClose={() => setFeedback(null)}
        message={feedback}
      />
    </>
  );
};

export const EventDetailsPage = () => {
  const { id = "" } = useParams();
  const navigate = useNavigate();

  return (
    <Box className="event-details-page">
      <PageHeader title="Detalhes do evento" />
      <Box className="event-details-content">
        <Button
          color="inherit"
          sx={{ alignSelf: "flex-start" }}
          onClick={() => navigate("/eventos")}
        >
          ← Ver todos os eventos
        </Button>
        <EventDetailsContent key={id} eventId={id} />
      </Box>
    </Box>
  );
};
