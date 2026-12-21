import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Box, Button, TextField, Typography } from "@mui/material";
import {
  type FieldType,
  formatValue,
  getErrorMessage,
  validateFormat,
} from "../../logic/login/loginLogic";
import "./LoginForm.css";
import { useAuth } from "../../auth/AuthContext";
import api from "../../api/axios";

export const LoginForm = () => {
  const { setToken } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [errors, setErrors] = useState<{
    email?: string;
    password?: string;
  }>({});

  const navigate = useNavigate();

  const handleChange =
    (type: FieldType) => (event: React.ChangeEvent<HTMLInputElement>) => {
      const formattedValue = formatValue(event.target.value, type);

      if (type === "email") {
        setEmail(formattedValue);
      } else if (type === "password") {
        setPassword(formattedValue);
      }
      setErrors((prevErrors) => ({ ...prevErrors, [type]: undefined }));
    };

  const handleLogin = async () => {
    try {
      const response = await api.post("/auth/login", {
        email,
        password,
      });
      const { token } = response.data;
      setToken(token);
      navigate("/");
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (err: any) {
      if (err.response && err.response.status === 401) {
        setErrors({ password: "Email ou senha incorretos" });
      } else {
        setErrors({ password: "Não foi possível fazer login. Tente novamente." });
      }
    }
  };

  const handleSubmit = async (event: React.SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const newErrors: {
      email?: string;
      password?: string;
    } = {};

    if (!validateFormat(email, "email")) {
      newErrors.email = getErrorMessage("email");
    }
    if (!validateFormat(password, "password")) {
      newErrors.password = getErrorMessage("password");
    }
    if (Object.values(newErrors).some((error) => Boolean(error))) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    await handleLogin();
  };

  return (
    <Box
      component="form"
      className="login-form"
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
        Login
      </Typography>
      <TextField
        label="Email"
        type="email"
        value={email}
        onChange={handleChange("email")}
        error={Boolean(errors.email)}
        helperText={errors.email}
        sx={{ flex: "0 0 70%" }}
      />

      <TextField
        label="Senha"
        type="password"
        value={password}
        onChange={handleChange("password")}
        error={Boolean(errors.password)}
        helperText={errors.password}
      />
      <Button type="submit" variant="contained" size="large">
        Entrar
      </Button>
      <Typography variant="body2" align="center" sx={{ mt: 2 }}>
        Não tem conta? <a href="/cadastro" style={{ textDecoration: 'none', color: 'inherit', fontWeight: 'bold', cursor: 'pointer' }}>Cadastre-se aqui</a>
      </Typography>
    </Box>
  );
};
