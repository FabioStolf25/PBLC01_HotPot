import { useEffect, useState } from "react";
import { Alert, Box, Button, Divider, Paper, Typography } from "@mui/material";
import api from "../../api/axios";
import { getApiErrorMessage } from "../../api/errorMessage";

interface PendingRequest {
  id: string;
  date: string;
  user: { id: string; name: string };
}

interface JoinRequestsProps {
  eventPath: string;
  onApproved: () => Promise<void>;
}

// Pedidos de inscrição pendentes, visíveis só para o organizador
export const JoinRequests = ({ eventPath, onApproved }: JoinRequestsProps) => {
  const [requests, setRequests] = useState<PendingRequest[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [decidingId, setDecidingId] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    api
      .get<PendingRequest[]>(`${eventPath}/requests`)
      .then((response) => active && setRequests(response.data))
      .catch(
        () => active && setError("Não foi possível carregar os pedidos."),
      );
    return () => {
      active = false;
    };
  }, [eventPath]);

  const decide = async (id: string, status: "Approved" | "Declined") => {
    setDecidingId(id);
    setError(null);
    try {
      await api.put(`/joinrequest/join-requests/${id}`, { status });
      setRequests((current) => current?.filter((r) => r.id !== id) ?? null);
    } catch (err) {
      setError(getApiErrorMessage(err, "Não foi possível responder ao pedido."));
      return;
    } finally {
      setDecidingId(null);
    }
    // A decisão já foi salva; falhar aqui só deixa a contagem desatualizada
    if (status === "Approved") await onApproved().catch(() => undefined);
  };

  return (
    <Paper component="section" sx={{ p: 3 }}>
      <Typography variant="h6" component="h3" gutterBottom>
        Pedidos de inscrição{requests ? ` (${requests.length})` : ""}
      </Typography>
      {error && <Alert severity="error">{error}</Alert>}
      {requests?.length === 0 && (
        <Typography color="textSecondary">Nenhum pedido pendente.</Typography>
      )}
      {requests?.map((request) => (
        <Box key={request.id}>
          <Divider />
          <Box
            sx={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              gap: 1,
              py: 1.5,
            }}
          >
            <Box sx={{ flexGrow: 1 }}>
              <Typography>{request.user.name}</Typography>
              <Typography variant="caption" color="textSecondary">
                Pediu em {new Date(request.date).toLocaleDateString("pt-BR")}
              </Typography>
            </Box>
            <Button
              color="error"
              disabled={decidingId !== null}
              onClick={() => decide(request.id, "Declined")}
            >
              Recusar
            </Button>
            <Button
              variant="contained"
              disabled={decidingId !== null}
              onClick={() => decide(request.id, "Approved")}
            >
              Aprovar
            </Button>
          </Box>
        </Box>
      ))}
    </Paper>
  );
};
