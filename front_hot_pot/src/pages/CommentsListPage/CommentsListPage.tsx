import { useEffect, useState } from "react";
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
import { CommentForm } from "../../components/CommentForm/CommentForm";
import { useCrudList } from "../../hooks/useCrudList";
import { useAuth } from "../../auth/AuthContext";
import api from "../../api/axios";
import "./CommentsListPage.css";

interface CommentItem {
  id: string;
  content: string;
  createdAt: string;
  authorId: string;
  eventId: string;
}

export const CommentsListPage = () => {
  const basePath = "/comment/comments";
  const { user } = useAuth();
  const { items, loading, error, fetchAll, fetchById, update, remove } =
    useCrudList<CommentItem>(basePath);

  const [searchId, setSearchId] = useState("");
  const [searchResult, setSearchResult] = useState<CommentItem[] | null>(
    null,
  );
  const [searchError, setSearchError] = useState<string | null>(null);

  const [editing, setEditing] = useState<CommentItem | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  const [creating, setCreating] = useState(false);
  const [createError, setCreateError] = useState<string | null>(null);
  const [eventOptions, setEventOptions] = useState<
    { id: string; title: string }[]
  >([]);

  useEffect(() => {
    api
      .get<{ id: string; title: string }[]>("/event/events")
      .then((response) =>
        setEventOptions(
          response.data.map((event) => ({ id: event.id, title: event.title })),
        ),
      )
      .catch(() => setEventOptions([]));
  }, []);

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
      setSearchError("Nenhum comentário encontrado com esse ID.");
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
        content: editing.content,
        authorId: editing.authorId,
        eventId: editing.eventId,
      });
      setEditing(null);
      setFeedback("Comentário atualizado com sucesso.");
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
      setFeedback("Comentário removido com sucesso.");
      clearSearch();
      await fetchAll();
    } catch {
      setDeletingId(null);
      setFeedback("Não foi possível remover o comentário.");
    }
  };

  const handleCreate = async (data: { content: string; eventId: string }) => {
    if (!user) return;
    setCreateError(null);
    try {
      await api.post(basePath, { ...data, authorId: user.id });
      setCreating(false);
      setFeedback("Comentário criado com sucesso.");
      await fetchAll();
    } catch {
      setCreateError("Não foi possível criar o comentário.");
    }
  };

  return (
    <Box className="comments-list-page">
      <PageHeader title="Comentários" />
      <Box className="comments-list-content">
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
            Novo Comentário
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
                  <TableCell>Comentário</TableCell>
                  <TableCell>Autor</TableCell>
                  <TableCell>Evento</TableCell>
                  <TableCell>Criado em</TableCell>
                  <TableCell align="right">Ações</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {rows.map((comment) => (
                  <TableRow key={comment.id}>
                    <TableCell>{comment.id}</TableCell>
                    <TableCell>{comment.content}</TableCell>
                    <TableCell>{comment.authorId}</TableCell>
                    <TableCell>{comment.eventId}</TableCell>
                    <TableCell>
                      {Number.isNaN(new Date(comment.createdAt).getTime())
                        ? comment.createdAt
                        : new Date(comment.createdAt).toLocaleString("pt-BR")}
                    </TableCell>
                    <TableCell align="right">
                      {user && comment.authorId === user.id && (
                        <>
                          <IconButton
                            aria-label="Editar"
                            onClick={() => setEditing(comment)}
                          >
                            <EditIcon />
                          </IconButton>
                          <IconButton
                            aria-label="Remover"
                            onClick={() => setDeletingId(comment.id)}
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
                      Nenhum comentário encontrado.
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
          {creating && (
            <CommentForm eventOptions={eventOptions} onSubmit={handleCreate} />
          )}
        </DialogContent>
      </Dialog>

      <Dialog
        open={Boolean(editing)}
        onClose={() => setEditing(null)}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle>Editar Comentário</DialogTitle>
        <DialogContent
          sx={{ display: "flex", flexDirection: "column", gap: 2, pt: 1 }}
        >
          {formError && <Alert severity="error">{formError}</Alert>}
          {editing && (
            <>
              <TextField
                label="Comentário"
                value={editing.content}
                onChange={(e) =>
                  setEditing({ ...editing, content: e.target.value })
                }
                multiline
                minRows={3}
                fullWidth
              />
              <TextField
                label="Autor (ID)"
                value={editing.authorId}
                onChange={(e) =>
                  setEditing({ ...editing, authorId: e.target.value })
                }
                fullWidth
              />
              <TextField
                label="Evento (ID)"
                value={editing.eventId}
                onChange={(e) =>
                  setEditing({ ...editing, eventId: e.target.value })
                }
                fullWidth
              />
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
        title="Remover comentário"
        message="Tem certeza que deseja remover este comentário? Essa ação não pode ser desfeita."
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
