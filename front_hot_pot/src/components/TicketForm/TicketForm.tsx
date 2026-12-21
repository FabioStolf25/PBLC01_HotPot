import React, { useState } from "react";
import { Box, Button, MenuItem, TextField, Typography } from "@mui/material";
import "./TicketForm.css";
const statusOptions = ["PURCHASED", "CANCELLED", "REFUNDED"];

export const TicketForm = () => {
  const [code, setCode] = useState("");
  const [status, setStatus] = useState(statusOptions[0]);
  const [purchaseDate, setPurchaseDate] = useState("");
  const [pricePaid, setPricePaid] = useState("");
  const [userId, setUserId] = useState("");
  const [eventId, setEventId] = useState("");
  const [errors, setErrors] = useState<{
    code?: string;
    status?: string;
    purchaseDate?: string;
    pricePaid?: string;
    userId?: string;
    eventId?: string;
  }>({});

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const newErrors: {
      code?: string;
      status?: string;
      purchaseDate?: string;
      pricePaid?: string;
      userId?: string;
      eventId?: string;
    } = {};

    if (!code.trim()) {
      newErrors.code = "Informe o código do ingresso";
    }

    if (!status.trim()) {
      newErrors.status = "Informe o status do ingresso";
    }

    if (!purchaseDate.trim()) {
      newErrors.purchaseDate = "Informe a data de compra";
    }

    if (!pricePaid.trim()) {
      newErrors.pricePaid = "Informe o valor pago";
    } else if (Number.isNaN(Number(pricePaid)) || Number(pricePaid) < 0) {
      newErrors.pricePaid = "Informe um valor válido";
    }

    if (!userId.trim()) {
      newErrors.userId = "Informe o ID do usuário";
    }

    if (!eventId.trim()) {
      newErrors.eventId = "Informe o ID do evento";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});

    const ticketData = {
      code: code.trim(),
      status,
      purchaseDate: new Date(purchaseDate).toISOString(),
      pricePaid: Number(pricePaid),
      userId: userId.trim(),
      eventId: eventId.trim(),
    };

    console.log("Ingresso criado", ticketData);
  };

  return (
    <Box
      component="form"
      className="ticket-form"
      onSubmit={handleSubmit}
      noValidate
    >
      <Typography variant="h5" component="h1" align="center">
        Criar Ticket
      </Typography>
      <TextField
        label="Código"
        value={code}
        onChange={(e) => {
          setCode(e.target.value);
          setErrors((prev) => ({ ...prev, code: undefined }));
        }}
        error={Boolean(errors.code)}
        helperText={errors.code}
        fullWidth
      />
      <TextField
        label="Status"
        select
        value={status}
        onChange={(e) => {
          setStatus(e.target.value);
          setErrors((prev) => ({ ...prev, status: undefined }));
        }}
        error={Boolean(errors.status)}
        helperText={errors.status}
        fullWidth
      >
        {statusOptions.map((option) => (
          <MenuItem key={option} value={option}>
            {option}
          </MenuItem>
        ))}
      </TextField>
      <TextField
        label="Data de compra"
        type="datetime-local"
        value={purchaseDate}
        onChange={(e) => {
          setPurchaseDate(e.target.value);
          setErrors((prev) => ({ ...prev, purchaseDate: undefined }));
        }}
        error={Boolean(errors.purchaseDate)}
        helperText={errors.purchaseDate}
        slotProps={{ inputLabel: { shrink: true } }}
        fullWidth
      />
      <TextField
        label="Valor pago"
        type="number"
        value={pricePaid}
        onChange={(e) => {
          setPricePaid(e.target.value);
          setErrors((prev) => ({ ...prev, pricePaid: undefined }));
        }}
        error={Boolean(errors.pricePaid)}
        helperText={errors.pricePaid}
        fullWidth
      />
      <TextField
        label="ID do usuário"
        value={userId}
        onChange={(e) => {
          setUserId(e.target.value);
          setErrors((prev) => ({ ...prev, userId: undefined }));
        }}
        error={Boolean(errors.userId)}
        helperText={errors.userId}
        fullWidth
      />
      <TextField
        label="ID do evento"
        value={eventId}
        onChange={(e) => {
          setEventId(e.target.value);
          setErrors((prev) => ({ ...prev, eventId: undefined }));
        }}
        error={Boolean(errors.eventId)}
        helperText={errors.eventId}
        fullWidth
      />
      <Button type="submit" variant="contained" size="large">
        Salvar Ticket
      </Button>
    </Box>
  );
};
