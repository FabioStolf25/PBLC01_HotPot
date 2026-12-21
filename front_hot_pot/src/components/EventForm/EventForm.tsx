import React, { useState } from "react";
import {
  Box,
  Button,
  MenuItem,
  TextField,
  Typography,
  FormControl,
  FormLabel,
  RadioGroup,
  FormControlLabel,
  Radio,
  Checkbox,
  ListItemText,
} from "@mui/material";
import "./EventForm.css";
import { categoryOptions } from "../../utils/categoryOptions";

const typeOptions = ["SOCIAL", "HANGOUT"];
const privacyOptions = ["Public", "Private"];

export interface EventFormData {
  title: string;
  date: string;
  description: string;
  privacy: string;
  type: string;
  status: string;
}

interface EventFormProps {
  onSubmit?: (data: EventFormData) => void;
}

export const EventForm = ({ onSubmit }: EventFormProps = {}) => {
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [description, setDescription] = useState("");
  const [privacy, setPrivacy] = useState(privacyOptions[0]);
  const [interests, setInterests] = useState<string[]>([]);
  const [type, setType] = useState(typeOptions[0]);
  const [errors, setErrors] = useState<{
    title?: string;
    date?: string;
    description?: string;
    privacy?: string;
    type?: string;
    interests?: string;
  }>({});

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const newErrors: {
      title?: string;
      date?: string;
      description?: string;
      privacy?: string;
      type?: string;
      interests?: string;
    } = {};

    if (!title.trim()) {
      newErrors.title = "Informe o título do evento";
    }

    if (!date.trim()) {
      newErrors.date = "Informe a data do evento";
    }

    if (!description.trim()) {
      newErrors.description = "Informe a descrição do evento";
    }

    if (!privacy.trim()) {
      newErrors.privacy = "Informe o privacy do evento";
    }

    if (!type.trim()) {
      newErrors.type = "Informe o tipo de evento";
    }

    if (!interests.length) {
      newErrors.interests = "Selecione pelo menos um interesse";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});

    const eventData: EventFormData = {
      title: title.trim(),
      date: new Date(date).toISOString(),
      description: description.trim(),
      privacy,
      type,
      status: "Active",
    };

    if (onSubmit) {
      onSubmit(eventData);
    } else {
      console.log("Evento criado", eventData);
    }

    setTitle("");
    setDate("");
    setDescription("");
    setPrivacy(privacyOptions[0]);
    setType(typeOptions[0]);
    setInterests([]);
  };

  return (
    <Box
      component="form"
      className="event-form"
      onSubmit={handleSubmit}
      noValidate
      sx={{
        maxWidth: "40%",
        mx: "auto",
        p: 3,
        display: "flex",
        flexDirection: "column",
        gap: 2,
      }}
    >
      <Typography variant="h5" component="h1" align="center">
        Criar Evento
      </Typography>
      <TextField
        label="Título"
        value={title}
        onChange={(e) => {
          setTitle(e.target.value);
          setErrors((prev) => ({ ...prev, title: undefined }));
        }}
        error={Boolean(errors.title)}
        helperText={errors.title}
        fullWidth
      />
      <TextField
        label="Data"
        type="datetime-local"
        value={date}
        onChange={(e) => {
          setDate(e.target.value);
          setErrors((prev) => ({ ...prev, date: undefined }));
        }}
        error={Boolean(errors.date)}
        helperText={errors.date}
        slotProps={{ inputLabel: { shrink: true } }}
        fullWidth
      />
      <TextField
        label="Descrição"
        value={description}
        onChange={(e) => {
          setDescription(e.target.value);
          setErrors((prev) => ({ ...prev, description: undefined }));
        }}
        error={Boolean(errors.description)}
        helperText={errors.description}
        multiline
        minRows={4}
        fullWidth
      />
      <TextField
        label="Tipo"
        select
        value={type}
        onChange={(e) => {
          setType(e.target.value);
          setErrors((prev) => ({ ...prev, type: undefined }));
        }}
        error={Boolean(errors.type)}
        helperText={errors.type}
        fullWidth
      >
        {typeOptions.map((option) => (
          <MenuItem key={option} value={option}>
            {option}
          </MenuItem>
        ))}
      </TextField>
      <TextField
        label="Interesses"
        select
        slotProps={{
          select: {
            multiple: true,
            value: interests,
            onChange: (e) => {
              const {
                target: { value },
              } = e;
              setInterests(Array.isArray(value) ? value : [value]);
              setErrors((prev) => ({ ...prev, interests: undefined }));
            },
            renderValue: (selected) =>
              Array.isArray(selected)
                ? (selected as string[]).join(", ")
                : String(selected),
          },
        }}
        error={Boolean(errors.interests)}
        helperText={errors.interests || "Selecione um ou mais interesses"}
        fullWidth
      >
        {categoryOptions.map((option) => (
          <MenuItem key={option} value={option}>
            <Checkbox checked={interests.indexOf(option) > -1} />
            <ListItemText primary={option.replace(/_/g, " ")} />
          </MenuItem>
        ))}
      </TextField>
      <FormControl component="fieldset" error={Boolean(errors.privacy)}>
        <FormLabel component="legend">Privacidade</FormLabel>
        <RadioGroup
          row
          value={privacy}
          onChange={(e) => {
            setPrivacy(e.target.value);
            setErrors((prev) => ({ ...prev, privacy: undefined }));
          }}
        >
          {privacyOptions.map((option) => (
            <FormControlLabel
              key={option}
              value={option}
              control={<Radio />}
              label={option}
            />
          ))}
        </RadioGroup>
        {errors.privacy && (
          <Typography variant="caption" color="error">
            {errors.privacy}
          </Typography>
        )}
      </FormControl>
      <Button type="submit" variant="contained" size="large">
        Salvar Evento
      </Button>
    </Box>
  );
};
