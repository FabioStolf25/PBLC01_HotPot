import { useEffect, useState, type FormEvent } from "react";
import {
  Alert,
  Avatar,
  Box,
  Button,
  Divider,
  Paper,
  TextField,
  Typography,
} from "@mui/material";
import api from "../../api/axios";

const MAX_LENGTH = 1000;

interface EventComment {
  id: string;
  content: string;
  createdAt: string;
  author: { id: string; name: string };
}

export const EventComments = ({ eventPath }: { eventPath: string }) => {
  const [comments, setComments] = useState<EventComment[] | null>(null);
  const [loadError, setLoadError] = useState(false);
  const [content, setContent] = useState("");
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState(false);

  useEffect(() => {
    let active = true;
    api
      .get<EventComment[]>(`${eventPath}/comments`)
      .then((response) => active && setComments(response.data))
      .catch(() => active && setLoadError(true));
    return () => {
      active = false;
    };
  }, [eventPath]);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setSending(true);
    setSendError(false);
    try {
      const response = await api.post<EventComment>(`${eventPath}/comments`, {
        content: content.trim(),
      });
      setComments((current) => [response.data, ...(current ?? [])]);
      setContent("");
    } catch {
      setSendError(true);
    } finally {
      setSending(false);
    }
  };

  return (
    <Paper component="section" sx={{ p: 3 }}>
      <Typography variant="h6" component="h3" gutterBottom>
        Comentários{comments ? ` (${comments.length})` : ""}
      </Typography>

      <Box
        component="form"
        onSubmit={handleSubmit}
        sx={{ display: "flex", flexDirection: "column", gap: 1.5, mb: 3 }}
      >
        <TextField
          label="Escreva um comentário"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          slotProps={{ htmlInput: { maxLength: MAX_LENGTH } }}
          multiline
          minRows={2}
          fullWidth
        />
        {sendError && (
          <Alert severity="error">Não foi possível enviar o comentário.</Alert>
        )}
        <Button
          type="submit"
          variant="contained"
          disabled={sending || !content.trim()}
          sx={{ alignSelf: "flex-end" }}
        >
          Comentar
        </Button>
      </Box>

      {loadError && (
        <Alert severity="error">Não foi possível carregar os comentários.</Alert>
      )}
      {comments?.length === 0 && (
        <Typography color="textSecondary">
          Ainda não há comentários. Seja a primeira pessoa a comentar!
        </Typography>
      )}
      {comments?.map((comment) => (
        <Box key={comment.id}>
          <Divider />
          <Box sx={{ display: "flex", gap: 2, py: 2 }}>
            <Avatar sx={{ bgcolor: "primary.main", color: "#222" }}>
              {comment.author.name.charAt(0).toUpperCase()}
            </Avatar>
            <Box sx={{ minWidth: 0 }}>
              <Typography variant="subtitle2" component="span">
                {comment.author.name}
              </Typography>{" "}
              <Typography
                variant="caption"
                component="span"
                color="textSecondary"
              >
                {new Date(comment.createdAt).toLocaleString("pt-BR", {
                  dateStyle: "short",
                  timeStyle: "short",
                })}
              </Typography>
              <Typography
                sx={{ whiteSpace: "pre-line", overflowWrap: "anywhere" }}
              >
                {comment.content}
              </Typography>
            </Box>
          </Box>
        </Box>
      ))}
    </Paper>
  );
};
