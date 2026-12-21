import { useState } from "react";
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
import InterestForm, {
  type InterestFormData,
} from "../../components/InterestForm/InterestForm";
import { useCrudList } from "../../hooks/useCrudList";
import { categoryOptions } from "../../utils/categoryOptions";
import api from "../../api/axios";
import "./InterestsListPage.css";

interface InterestItem {
  id: string;
  category: string;
  name: string;
  icon: string;
}

export const InterestsListPage = () => {
  const basePath = "/interest/interests";
  const { items, loading, error, fetchAll, fetchById, update, remove } =
    useCrudList<InterestItem>(basePath);

  const [searchId, setSearchId] = useState("");
  const [searchResult, setSearchResult] = useState<InterestItem[] | null>(
    null,
  );
  const [searchError, setSearchError] = useState<string | null>(null);

  const [editing, setEditing] = useState<InterestItem | null>(null);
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
      setSearchError("Nenhum interesse encontrado com esse ID.");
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
        category: editing.category,
        name: editing.name,
        icon: editing.icon,
      });
      setEditing(null);
      setFeedback("Interesse atualizado com sucesso.");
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
      setFeedback("Interesse removido com sucesso.");
      clearSearch();
      await fetchAll();
    } catch {
      setDeletingId(null);
      setFeedback("Não foi possível remover o interesse.");
    }
  };

  const handleCreate = async (data: InterestFormData) => {
    setCreateError(null);
    try {
      await api.post(basePath, data);
      setCreating(false);
      setFeedback("Interesse criado com sucesso.");
      await fetchAll();
    } catch {
      setCreateError("Não foi possível criar o interesse.");
    }
  };

  return (
    <Box className="interests-list-page">
      <PageHeader title="Interesses" />
      <Box className="interests-list-content">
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
            Novo Interesse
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
                  <TableCell>Nome</TableCell>
                  <TableCell>Categoria</TableCell>
                  <TableCell>Ícone</TableCell>
                  <TableCell align="right">Ações</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {rows.map((interest) => (
                  <TableRow key={interest.id}>
                    <TableCell>{interest.id}</TableCell>
                    <TableCell>{interest.name}</TableCell>
                    <TableCell>{interest.category}</TableCell>
                    <TableCell>{interest.icon}</TableCell>
                    <TableCell align="right">
                      <IconButton
                        aria-label="Editar"
                        onClick={() => setEditing(interest)}
                      >
                        <EditIcon />
                      </IconButton>
                      <IconButton
                        aria-label="Remover"
                        onClick={() => setDeletingId(interest.id)}
                      >
                        <DeleteIcon />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
                {rows.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={5} align="center">
                      Nenhum interesse encontrado.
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
          {creating && <InterestForm onSubmit={handleCreate} />}
        </DialogContent>
      </Dialog>

      <Dialog
        open={Boolean(editing)}
        onClose={() => setEditing(null)}
        fullWidth
        maxWidth="sm"
      >
        <DialogTitle>Editar Interesse</DialogTitle>
        <DialogContent
          sx={{ display: "flex", flexDirection: "column", gap: 2, pt: 1 }}
        >
          {formError && <Alert severity="error">{formError}</Alert>}
          {editing && (
            <>
              <TextField
                label="Nome"
                value={editing.name}
                onChange={(e) =>
                  setEditing({ ...editing, name: e.target.value })
                }
                fullWidth
              />
              <TextField
                label="Categoria"
                select
                value={editing.category}
                onChange={(e) =>
                  setEditing({ ...editing, category: e.target.value })
                }
                fullWidth
              >
                {categoryOptions.map((option) => (
                  <MenuItem key={option} value={option}>
                    {option.replace(/_/g, " ")}
                  </MenuItem>
                ))}
              </TextField>
              <TextField
                label="Ícone"
                value={editing.icon}
                onChange={(e) =>
                  setEditing({ ...editing, icon: e.target.value })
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
        title="Remover interesse"
        message="Tem certeza que deseja remover este interesse? Essa ação não pode ser desfeita."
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
