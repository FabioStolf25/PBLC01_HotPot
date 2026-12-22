import { useState } from "react";
import { Link as RouterLink, useNavigate } from "react-router-dom";
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  Link,
  MenuItem,
  Paper,
  Snackbar,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import ClearIcon from "@mui/icons-material/Clear";
import AddIcon from "@mui/icons-material/Add";
import { PageHeader } from "../../components/PageHeader/PageHeader";
import { ConfirmDialog } from "../../components/ConfirmDialog/ConfirmDialog";
import { EventForm, type EventFormData } from "../../components/EventForm/EventForm";
import { useCrudList } from "../../hooks/useCrudList";
import { useAuth } from "../../auth/AuthContext";
import api from "../../api/axios";
import "./EventsListPage.css";

interface EventItem {
  id: string;
  title: string;
  date: string;
  description: string;
  status: string;
  type: string;
  privacy?: string | null;
  organizerId?: string | null;
}

const statusOptions = ["Pending", "Approved", "Declined", "Active", "Inactive"];
const typeOptions = ["HANGOUT", "SOCIAL"];
const privacyOptions = ["Public", "Private"];

function toDatetimeLocal(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

export const EventsListPage = () => {
  const basePath = "/event/events";
  const navigate = useNavigate();
  const { user } = useAuth();
  const { items, loading, error, fetchAll, fetchById, update, remove } =
    useCrudList<EventItem>(basePath);

  const [searchId, setSearchId] = useState("");
  const [searchResult, setSearchResult] = useState<EventItem[] | null>(null);
  const [searchError, setSearchError] = useState<string | null>(null);

  const [editing, setEditing] = useState<EventItem | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  const [creating, setCreating] = useState(false);
  const [createError, setCreateError] = useState<string | null>(null);

  const rows = searchResult ?? items;

  const handleSearch = async () => {
    if (!searchId.trim()) {
      setSearchResult(null);
      setSearchError(null);
      return;
    }
    const found = await fetchById(searchId.trim());
    if (found) {
      setSearchResult([found]);
      setSearchError(null);
    } else {
      setSearchResult([]);
      setSearchError("Nenhum evento encontrado com esse ID.");
    }
  };

  const clearSearch = () => {
    setSearchId("");
    setSearchResult(null);
    setSearchError(null);
  };

  const handleSave = async () => {
    if (!editing) return;
    setFormError(null);
    try {
      await update(editing.id, {
        title: editing.title,
        date: new Date(editing.date).toISOString(),
        description: editing.description,
        status: editing.status,
        type: editing.type,
        privacy: editing.privacy,
      });
      setEditing(null);
      setFeedback("Evento atualizado com sucesso.");
      clearSearch();
      await fetchAll();
    } catch {
      setFormError("Não foi possível salvar as alterações.");
    }
  };

  const handleDelete = async () => {
    if (!deletingId) return;
    try {
      await remove(deletingId);
      setDeletingId(null);
      setFeedback("Evento removido com sucesso.");
      clearSearch();
      await fetchAll();
    } catch {
      setDeletingId(null);
      setFeedback("Não foi possível remover o evento.");
    }
  };

  const handleCreate = async (data: EventFormData) => {
    setCreateError(null);
    try {
      await api.post(basePath, data);
      setCreating(false);
      setFeedback("Evento criado com sucesso.");
      await fetchAll();
    } catch {
      setCreateError("Não foi possível criar o evento.");
    }
  };

  return (
    <Box className="events-list-page">
      <PageHeader title="Eventos" />
      <Box className="events-list-content">
        <Box className="search-bar">
          <TextField
            label="Buscar por ID"
            value={searchId}
            onChange={(e) => setSearchId(e.target.value)}
            size="small"
            fullWidth
          />
          <Button variant="contained" onClick={handleSearch}>
            Buscar
          </Button>
          {searchResult !== null && (
            <IconButton onClick={clearSearch} aria-label="Limpar busca">
              <ClearIcon />
            </IconButton>
          )}
          <Button
            variant="outlined"
            startIcon={<AddIcon />}
            onClick={() => setCreating(true)}
            sx={{ whiteSpace: "nowrap" }}
          >
            Novo Evento
          </Button>
        </Box>

        {searchError && <Alert severity="warning">{searchError}</Alert>}
        {error && <Alert severity="error">{error}</Alert>}

        {loading ? (
          <Box className="loading-box">
            <CircularProgress />
          </Box>
        ) : (
          <TableContainer component={Paper}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>ID</TableCell>
                  <TableCell>Título</TableCell>
                  <TableCell>Data</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell>Tipo</TableCell>
                  <TableCell align="right">Ações</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {rows.map((event) => (
                  <TableRow
                    key={event.id}
                    hover
                    onClick={() => navigate(`/eventos/${event.id}`)}
                    sx={{ cursor: "pointer" }}
                  >
                    <TableCell>{event.id}</TableCell>
                    <TableCell>
                      <Link
                        component={RouterLink}
                        to={`/eventos/${event.id}`}
                        color="inherit"
                        onClick={(e) => e.stopPropagation()}
                      >
                        {event.title}
                      </Link>
                    </TableCell>
                    <TableCell>
                      {Number.isNaN(new Date(event.date).getTime())
                        ? event.date
                        : new Date(event.date).toLocaleString("pt-BR")}
                    </TableCell>
                    <TableCell>{event.status}</TableCell>
                    <TableCell>{event.type}</TableCell>
                    <TableCell
                      align="right"
                      onClick={(e) => e.stopPropagation()}
                    >
                      {user && event.organizerId === user.id && (
                        <>
                          <IconButton
                            aria-label="Editar"
                            onClick={() => setEditing(event)}
                          >
                            <EditIcon />
                          </IconButton>
                          <IconButton
                            aria-label="Remover"
                            onClick={() => setDeletingId(event.id)}
                          >
                            <DeleteIcon />
                          </IconButton>
                        </>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
                {rows.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={6} align="center">
                      Nenhum evento encontrado.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </Box>

      <Dialog
        open={creating}
        onClose={() => setCreating(false)}
        fullWidth
        maxWidth="sm"
      >
        <DialogContent sx={{ pt: 1 }}>
          {createError && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {createError}
            </Alert>
          )}
          {creating && <EventForm onSubmit={handleCreate} />}
        </DialogContent>
      </Dialog>

      <Dialog
        open={Boolean(editing)}
        onClose={() => setEditing(null)}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle>Editar Evento</DialogTitle>
        <DialogContent
          sx={{ display: "flex", flexDirection: "column", gap: 2, pt: 1 }}
        >
          {formError && <Alert severity="error">{formError}</Alert>}
          {editing && (
            <>
              <TextField
                label="Título"
                value={editing.title}
                onChange={(e) =>
                  setEditing({ ...editing, title: e.target.value })
                }
                fullWidth
              />
              <TextField
                label="Data"
                type="datetime-local"
                value={toDatetimeLocal(editing.date)}
                onChange={(e) =>
                  setEditing({ ...editing, date: e.target.value })
                }
                slotProps={{ inputLabel: { shrink: true } }}
                fullWidth
              />
              <TextField
                label="Descrição"
                value={editing.description}
                onChange={(e) =>
                  setEditing({ ...editing, description: e.target.value })
                }
                multiline
                minRows={3}
                fullWidth
              />
              <TextField
                label="Status"
                select
                value={editing.status}
                onChange={(e) =>
                  setEditing({ ...editing, status: e.target.value })
                }
                fullWidth
              >
                {statusOptions.map((option) => (
                  <MenuItem key={option} value={option}>
                    {option}
                  </MenuItem>
                ))}
              </TextField>
              <TextField
                label="Tipo"
                select
                value={editing.type}
                onChange={(e) =>
                  setEditing({ ...editing, type: e.target.value })
                }
                fullWidth
              >
                {typeOptions.map((option) => (
                  <MenuItem key={option} value={option}>
                    {option}
                  </MenuItem>
                ))}
              </TextField>
              <TextField
                label="Privacidade"
                select
                value={editing.privacy ?? ""}
                onChange={(e) =>
                  setEditing({ ...editing, privacy: e.target.value })
                }
                fullWidth
              >
                {privacyOptions.map((option) => (
                  <MenuItem key={option} value={option}>
                    {option}
                  </MenuItem>
                ))}
              </TextField>
            </>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setEditing(null)}>Cancelar</Button>
          <Button variant="contained" onClick={handleSave}>
            Salvar
          </Button>
        </DialogActions>
      </Dialog>

      <ConfirmDialog
        open={Boolean(deletingId)}
        title="Remover evento"
        message="Tem certeza que deseja remover este evento? Essa ação não pode ser desfeita."
        confirmLabel="Remover"
        onConfirm={handleDelete}
        onCancel={() => setDeletingId(null)}
      />

      <Snackbar
        open={Boolean(feedback)}
        autoHideDuration={4000}
        onClose={() => setFeedback(null)}
        message={feedback}
      />
    </Box>
  );
};
