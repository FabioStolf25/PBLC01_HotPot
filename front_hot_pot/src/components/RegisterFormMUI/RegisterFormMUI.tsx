import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Button,
  Checkbox,
  ListItemText,
  MenuItem,
  TextField,
  Typography,
  type SelectChangeEvent,
} from "@mui/material";
import { categoryOptions } from "../../utils/categoryOptions";
import {
  type FieldType,
  formatValue,
  getErrorMessage,
  validateFormat,
} from "../../logic/register/registerLogic";
import "./RegisterFormMUI.css";
import api from "../../api/axios";

function calculateAge(dateOfBirth: string): number | undefined {
  if (!dateOfBirth) return undefined;
  const birthDate = new Date(dateOfBirth);
  if (Number.isNaN(birthDate.getTime())) return undefined;
  const today = new Date();
  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDiff = today.getMonth() - birthDate.getMonth();
  if (
    monthDiff < 0 ||
    (monthDiff === 0 && today.getDate() < birthDate.getDate())
  ) {
    age--;
  }
  return age;
}

export const RegisterFormMUI = () => {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [cpf, setCpf] = useState("");
  const [email, setEmail] = useState("");
  const [contactInformation, setContactInformation] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [dateOfBirth, setDateOfBirth] = useState("");
  const [occupation, setOccupation] = useState("");
  const [cep, setCep] = useState("");
  const [street, setStreet] = useState("");
  const [number, setNumber] = useState("");
  const [complement, setComplement] = useState("");
  const [interests, setInterests] = useState<string[]>([]);
  const [errors, setErrors] = useState<{
    name?: string;
    cpf?: string;
    email?: string;
    password?: string;
    confirmPassword?: string;
    contactInformation?: string;
    dateOfBirth?: string;
    occupation?: string;
    cep?: string;
    street?: string;
    number?: string;
    complement?: string;
    interests?: string;
    submit?: string;
  }>({});

  const handleChange =
    (type: FieldType) => (event: React.ChangeEvent<HTMLInputElement>) => {
      const formattedValue = formatValue(event.target.value, type);

      if (type === "name") {
        setName(formattedValue);
      } else if (type === "cpf") {
        setCpf(formattedValue);
      } else if (type === "email") {
        setEmail(formattedValue);
      } else if (type === "contactInformation") {
        setContactInformation(formattedValue);
      } else if (type === "password") {
        setPassword(formattedValue);
      } else if (type === "confirmPassword") {
        setConfirmPassword(formattedValue);
      } else if (type === "dateOfBirth") {
        setDateOfBirth(formattedValue);
      } else if (type === "occupation") {
        setOccupation(formattedValue);
      }
      setErrors((prevErrors) => ({ ...prevErrors, [type]: undefined }));
    };

  const handleInterestsChange = (event: SelectChangeEvent<unknown>) => {
    const { value } = event.target;
    setInterests(
      typeof value === "string" ? value.split(",") : (value as string[]),
    );
    setErrors((prevErrors) => ({ ...prevErrors, interests: undefined }));
  };

  const handleSubmit = async (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const newErrors: {
      number: string;
      street: string;
      cep: string;
      name?: string;
      cpf?: string;
      email?: string;
      password?: string;
      confirmPassword?: string;
      contactInformation?: string;
      dateOfBirth?: string;
      occupation?: string;
      location?: string;
      interests?: string;
    } = {
      number: "",
      street: "",
      cep: "",
    };

    if (!validateFormat(name, "name")) {
      newErrors.name = getErrorMessage("name");
    }

    if (!validateFormat(cpf, "cpf")) {
      newErrors.cpf = getErrorMessage("cpf");
    }

    if (!validateFormat(email, "email")) {
      newErrors.email = getErrorMessage("email");
    }

    if (!validateFormat(contactInformation, "contactInformation")) {
      newErrors.contactInformation = getErrorMessage("contactInformation");
    }

    if (!validateFormat(password, "password")) {
      newErrors.password = getErrorMessage("password");
    }

    if (!validateFormat(confirmPassword, "confirmPassword", password)) {
      newErrors.confirmPassword = getErrorMessage("confirmPassword");
    }
    if (!validateFormat(dateOfBirth, "dateOfBirth")) {
      newErrors.dateOfBirth = getErrorMessage("dateOfBirth");
    }

    if (!validateFormat(occupation, "occupation")) {
      newErrors.occupation = getErrorMessage("occupation");
    }

    if (cep.trim().length < 8) {
      newErrors.cep = "CEP inválido";
    }
    if (street.trim().length < 3) {
      newErrors.street = "Informe uma rua válida";
    }
    if (number.trim().length === 0) {
      newErrors.number = "Informe o número";
    }

    if (!validateFormat(interests.join(","), "interests")) {
      newErrors.interests = getErrorMessage("interests");
    }

    if (Object.values(newErrors).some((error) => Boolean(error))) {
      setErrors(newErrors);
      return;
    }

    setErrors({});

    const newUser = {
      name,
      email,
      contactInformation,
      password,
      cpf: cpf.trim() ? cpf : undefined,
      occupation: occupation.trim() ? occupation : undefined,
      age: calculateAge(dateOfBirth),
    };

    try {
      await api.post("/user/users", newUser);

      setName("");
      setCpf("");
      setEmail("");
      setContactInformation("");
      setPassword("");
      setConfirmPassword("");
      setDateOfBirth("");
      setOccupation("");
      setCep("");
      setStreet("");
      setNumber("");
      setComplement("");
      setInterests([]);

      navigate("/login");
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (err: any) {
      if (err.response?.status === 409) {
        setErrors({ email: "Email ou CPF já cadastrado" });
      } else {
        setErrors({ submit: "Não foi possível concluir o cadastro. Tente novamente." });
      }
    }
  };

  return (
    <Box
      component="form"
      className="register-form"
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
        Registrar
      </Typography>
      <Box sx={{ display: "flex", gap: 2, flexDirection: "row" }}>
        <TextField
          label="Nome"
          value={name}
          onChange={handleChange("name")}
          error={Boolean(errors.name)}
          helperText={errors.name}
          sx={{ flex: "0 0 70%" }}
        />
        <TextField
          label="Data de nascimento"
          type="date"
          value={dateOfBirth}
          onChange={handleChange("dateOfBirth")}
          error={Boolean(errors.dateOfBirth)}
          helperText={errors.dateOfBirth}
          slotProps={{ inputLabel: { shrink: true } }}
          sx={{ flex: "0 0 30%" }}
        />
      </Box>
      <TextField
        label="CPF"
        value={cpf}
        onChange={handleChange("cpf")}
        error={Boolean(errors.cpf)}
        helperText={errors.cpf || "Formato: 000.000.000-00"}
        fullWidth
      />
      <TextField
        label="Email"
        type="email"
        value={email}
        onChange={handleChange("email")}
        error={Boolean(errors.email)}
        helperText={errors.email}
        fullWidth
      />
      <TextField
        label="Informações de contato"
        value={contactInformation}
        onChange={handleChange("contactInformation")}
        error={Boolean(errors.contactInformation)}
        helperText={errors.contactInformation}
        fullWidth
      />
      <TextField
        label="Ocupação"
        value={occupation}
        onChange={handleChange("occupation")}
        error={Boolean(errors.occupation)}
        helperText={errors.occupation}
        fullWidth
      />
      <Box sx={{ display: "grid", gap: 2, gridTemplateColumns: "1fr 1fr" }}>
        <TextField
          label="CEP"
          value={cep}
          onChange={(e) => {
            setCep(e.target.value);
            setErrors((p) => ({ ...p, cep: undefined }));
          }}
          error={Boolean(errors.cep)}
          helperText={errors.cep || "Somente números"}
          fullWidth
        />
        <TextField
          label="Rua"
          value={street}
          onChange={(e) => {
            setStreet(e.target.value);
            setErrors((p) => ({ ...p, street: undefined }));
          }}
          error={Boolean(errors.street)}
          helperText={errors.street}
          fullWidth
        />
        <TextField
          label="Número"
          value={number}
          onChange={(e) => {
            setNumber(e.target.value);
            setErrors((p) => ({ ...p, number: undefined }));
          }}
          error={Boolean(errors.number)}
          helperText={errors.number}
          fullWidth
        />
        <TextField
          label="Complemento"
          value={complement}
          onChange={(e) => {
            setComplement(e.target.value);
            setErrors((p) => ({ ...p, complement: undefined }));
          }}
          error={Boolean(errors.complement)}
          helperText={errors.complement}
          fullWidth
        />
      </Box>
      <TextField
        label="Interesses"
        select
        slotProps={{
          select: {
            multiple: true,
            value: interests,
            onChange: handleInterestsChange,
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
      <Box sx={{ display: "flex", gap: 2, flexDirection: "row" }}>
        <TextField
          label="Senha"
          type="password"
          value={password}
          onChange={handleChange("password")}
          error={Boolean(errors.password)}
          helperText={errors.password}
        />
        <TextField
          label="Confirme sua senha"
          type="password"
          value={confirmPassword}
          onChange={handleChange("confirmPassword")}
          error={Boolean(errors.confirmPassword)}
          helperText={errors.confirmPassword}
        />
      </Box>
      {errors.submit && (
        <Typography color="error" align="center" variant="body2">
          {errors.submit}
        </Typography>
      )}
      <Button type="submit" variant="contained" size="large">
        Registrar
      </Button>
      <Box sx={{ display: "flex", justifyContent: "center", gap: 1, marginTop: 2 }}>
        <Typography>Já tem conta?</Typography>
        <Typography
          component="a"
          href="/login"
          sx={{ color: "#1976d2", cursor: "pointer", textDecoration: "none", "&:hover": { textDecoration: "underline" } }}
        >
          Faça login aqui
        </Typography>
      </Box>
    </Box>
  );
};
