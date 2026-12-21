import React, { useState, useEffect } from "react";
import { Box, Button, TextField, MenuItem, FormHelperText } from "@mui/material";
import "./InterestForm.css";
import { categoryOptions } from "../../utils/categoryOptions";

export interface InterestFormData {
  category: string;
  name: string;
  icon: string;
}

interface InterestFormProps {
  initialData?: Partial<InterestFormData>;
  onSubmit?: (data: InterestFormData) => void;
}

const InterestForm: React.FC<InterestFormProps> = ({
  initialData = {},
  onSubmit,
}) => {
  const [category, setCategory] = useState(initialData.category ?? "");
  const [name, setName] = useState(initialData.name ?? "");
  const [icon, setIcon] = useState(initialData.icon ?? "");
  const [preview, setPreview] = useState("");
  const [errors, setErrors] = useState<{
    category?: string;
    name?: string;
    icon?: string;
  }>({});

  useEffect(() => {
    return () => {
      if (preview) {
        URL.revokeObjectURL(preview);
      }
    };
  }, [preview]);

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const newErrors: { category?: string; name?: string; icon?: string } = {};

    if (!category.trim()) {
      newErrors.category = "Informe a categoria";
    }

    if (!name.trim()) {
      newErrors.name = "Informe o nome";
    } else if (name.trim().length < 3) {
      newErrors.name = "O nome deve ter pelo menos 3 letras";
    }

    if (!icon.trim()) {
      newErrors.icon = "Informe o ícone";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    onSubmit?.({
      category: category.trim(),
      name: name.trim(),
      icon: icon.trim(),
    });
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setIcon(file.name);
      setPreview(URL.createObjectURL(file));
    } else {
      setIcon("");
      setPreview("");
    }
    setErrors((prev) => ({ ...prev, icon: undefined }));
  };

  return (
    <Box
      component="form"
      onSubmit={handleSubmit}
      noValidate
      className="interest-form"
    >
      <TextField
        label="Categoria"
        select
        value={category}
        onChange={(event) => {
          setCategory(event.target.value);
          setErrors((prev) => ({ ...prev, category: undefined }));
        }}
        error={Boolean(errors.category)}
        helperText={errors.category || "Selecione uma categoria"}
        fullWidth
      >
        {categoryOptions.map((option: string) => (
          <MenuItem key={option} value={option}>
            {option.replace(/_/g, " ")}
          </MenuItem>
        ))}
      </TextField>

      <TextField
        id="interest-name"
        label="Nome"
        value={name}
        onChange={(event) => {
          setName(event.target.value);
          setErrors((prev) => ({ ...prev, name: undefined }));
        }}
        error={Boolean(errors.name)}
        helperText={errors.name || " "}
        fullWidth
      />

      <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
        <Button variant="outlined" component="label" fullWidth>
          Selecionar ícone
          <input
            type="file"
            accept="image/*"
            hidden
            onChange={handleFileChange}
          />
        </Button>
        {icon && <span>{icon}</span>}
        <FormHelperText error={Boolean(errors.icon)}>
          {errors.icon || "Selecione um arquivo de imagem"}
        </FormHelperText>
        {preview && (
          <Box
            component="img"
            src={preview}
            alt="Preview do ícone"
            sx={{
              width: 100,
              height: 100,
              objectFit: "cover",
              borderRadius: 1,
              mt: 1,
            }}
          />
        )}
      </Box>

      <Button type="submit" variant="contained" color="primary">
        Salvar Interesse
      </Button>
    </Box>
  );
};

export default InterestForm;
