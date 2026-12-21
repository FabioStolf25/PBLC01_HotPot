import React, { useState } from "react";
import { Box, Button, MenuItem, TextField, Typography } from "@mui/material";
import "./CommentForm.css";

interface CommentFormProps {
  eventOptions: { id: string; title: string }[];
  onSubmit: (commentData: { content: string; eventId: string }) => void;
}

export const CommentForm = ({ eventOptions, onSubmit }: CommentFormProps) => {
  const [content, setContent] = useState("");
  const [eventId, setEventId] = useState(eventOptions[0]?.id ?? "");
  const [errors, setErrors] = useState<{ content?: string; eventId?: string }>(
    {},
  );

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const newErrors: { content?: string; eventId?: string } = {};

    if (!content.trim()) {
      newErrors.content = "Informe o comentário";
    }

    if (!eventId.trim()) {
      newErrors.eventId = "Selecione o evento";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});

    onSubmit({
      content: content.trim(),
      eventId,
    });

    setContent("");
  };

  return (
    <Box
      component="form"
      onSubmit={handleSubmit}
      noValidate
      className="comment-form"
    >
      <Typography variant="h5" component="h1" align="center">
        Novo Comentário
      </Typography>
      <TextField
        label="Comentário"
        value={content}
        onChange={(e) => {
          setContent(e.target.value);
          setErrors((prev) => ({ ...prev, content: undefined }));
        }}
        error={Boolean(errors.content)}
        helperText={errors.content}
        multiline
        minRows={4}
        fullWidth
      />
      <TextField
        label="Evento"
        select
        value={eventId}
        onChange={(e) => {
          setEventId(e.target.value);
          setErrors((prev) => ({ ...prev, eventId: undefined }));
        }}
        error={Boolean(errors.eventId)}
        helperText={errors.eventId}
        fullWidth
      >
        {eventOptions.map((option) => (
          <MenuItem key={option.id} value={option.id}>
            {option.title}
          </MenuItem>
        ))}
      </TextField>
      <Button type="submit" variant="contained" size="large">
        Enviar Comentário
      </Button>
    </Box>
  );
};
