import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Divider,
  Snackbar,
  TextField,
  Typography,
} from "@mui/material";
import { PageHeader } from "../../components/PageHeader/PageHeader";
import { ConfirmDialog } from "../../components/ConfirmDialog/ConfirmDialog";
import { useAuth } from "../../auth/AuthContext";
import api from "../../api/axios";
import "./ProfilePage.css";

interface UserProfile {
  id: string;
  name: string;
  email: string;
  contactInformation: string;
  occupation?: string | null;
  cpf?: string | null;
  age?: number | null;
}

export const ProfilePage = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [deleteOpen, setDeleteOpen] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [contactInformation, setContactInformation] = useState("");
  const [occupation, setOccupation] = useState("");
  const [cpf, setCpf] = useState("");
  const [age, setAge] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  useEffect(() => {
    if (!user?.id) return;
    (async () => {
      try {
        const response = await api.get<UserProfile>(`/user/users/${user.id}`);
        const profile = response.data;
        setName(profile.name ?? "");
        setEmail(profile.email ?? "");
        setContactInformation(profile.contactInformation ?? "");
        setOccupation(profile.occupation ?? "");
        setCpf(profile.cpf ?? "");
        setAge(profile.age != null ? String(profile.age) : "");
      } catch {
        setLoadError("Não foi possível carregar seus dados.");
      } finally {
        setLoading(false);
      }
    })();
  }, [user?.id]);

  const handleSave = async () => {
    if (!user?.id) return;
    setFormError(null);

    if (newPassword && newPassword !== confirmPassword) {
      setFormError("As senhas não coincidem.");
      return;
    }
    if (newPassword && (newPassword.length < 8 || newPassword.length > 16)) {
      setFormError("A senha deve conter entre 8 e 16 caracteres.");
      return;
    }

    try {
      await api.put(`/user/users/${user.id}`, {
        name,
        email,
        contactInformation,
        occupation: occupation || undefined,
        cpf: cpf || undefined,
        age: age ? Number(age) : undefined,
        ...(newPassword ? { password: newPassword } : {}),
      });
      setNewPassword("");
      setConfirmPassword("");
      setFeedback("Perfil atualizado com sucesso.");
    } catch {
      setFormError("Não foi possível salvar as alterações.");
    }
  };

  const handleDeleteAccount = async () => {
    if (!user?.id) return;
    try {
      await api.delete(`/user/users/${user.id}`);
      setDeleteOpen(false);
      logout();
      navigate("/login");
    } catch {
      setDeleteOpen(false);
      setFeedback("Não foi possível excluir sua conta.");
    }
  };

  return (
    <Box className="profile-page">
      <PageHeader title="Perfil" />
      <Box className="profile-content">
        {loading ? (
          <Box className="loading-box">
            <CircularProgress />
          </Box>
        ) : loadError ? (
          <Alert severity="error">{loadError}</Alert>
        ) : (
          <>
            {formError && <Alert severity="error">{formError}</Alert>}
            <TextField
              label="Nome"
              value={name}
              onChange={(e) => setName(e.target.value)}
              fullWidth
            />
            <TextField
              label="Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              fullWidth
            />
            <TextField
              label="Informações de contato"
              value={contactInformation}
              onChange={(e) => setContactInformation(e.target.value)}
              fullWidth
            />
            <TextField
              label="Ocupação"
              value={occupation}
              onChange={(e) => setOccupation(e.target.value)}
              fullWidth
            />
            <TextField
              label="CPF"
              value={cpf}
              onChange={(e) => setCpf(e.target.value)}
              fullWidth
            />
            <TextField
              label="Idade"
              type="number"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              fullWidth
            />

            <Divider sx={{ my: 1 }} />
            <Typography variant="subtitle2">
              Alterar senha (opcional)
            </Typography>
            <TextField
              label="Nova senha"
              type="password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              fullWidth
            />
            <TextField
              label="Confirmar nova senha"
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              fullWidth
            />

            <Button variant="contained" size="large" onClick={handleSave}>
              Salvar alterações
            </Button>

            <Divider sx={{ my: 1 }} />
            <Button
              variant="outlined"
              color="error"
              onClick={() => setDeleteOpen(true)}
            >
              Excluir conta
            </Button>
          </>
        )}
      </Box>

      <ConfirmDialog
        open={deleteOpen}
        title="Excluir conta"
        message="Tem certeza que deseja excluir sua conta? Essa ação é permanente e não pode ser desfeita."
        confirmLabel="Excluir conta"
        onConfirm={handleDeleteAccount}
        onCancel={() => setDeleteOpen(false)}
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
