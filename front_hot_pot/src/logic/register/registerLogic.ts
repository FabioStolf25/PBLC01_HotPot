export type FieldType = 
  | "cpf"
  | "email"
  | "dateOfBirth"
  | "name"
  | "contactInformation"
  | "occupation"
  | "password"
  | "confirmPassword"
  | "location"
  | "interests";

export function formatValue(value: string, type: FieldType): string {
  switch (type) {
    case "cpf":
      return value
        .replace(/\D/g, "")
        .replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, "$1.$2.$3-$4")
        .slice(0, 14);
    case "email":
      return value
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9@._-]/g, "");
    case "dateOfBirth":
      return value;
    case "contactInformation": {
      const digits = value.replace(/\D/g, "").slice(0, 11);
      if (!digits) {
        return "";
      }
      if (digits.length <= 2) {
        return `(${digits}`;
      }
      if (digits.length <= 7) {
        return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
      }
      return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
    }
    case "name":
    case "occupation":
      return value.trimStart();
    case "password":
    case "confirmPassword":
    case "location":
      return value;
    default:
      return value;
  }
}

export function validateFormat(
  value: string,
  type: FieldType,
  passwordCompare?: string,
): boolean {
  switch (type) {
    case "cpf": {
      const cpfDigits = value.replace(/\D/g, "");
      return value === "" || cpfDigits.length === 11;
    }
    case "email":
      return (
        /^[a-z0-9@._-]+@[a-z0-9.-]+\.[a-z]{2,}$/.test(value) &&
        value.length >= 5
      );
    case "password":
      return value.length >= 8 && value.length <= 16;
    case "confirmPassword":
      return value === (passwordCompare ?? "");
    case "name":
      return value.trim().length >= 3;
    case "contactInformation":
      return value.trim().length >= 5;
    case "occupation":
      return value.trim().length >= 2;
    case "dateOfBirth":
      return value === "" || /^\d{4}-\d{2}-\d{2}$/.test(value);
    case "location":
      return (
        value === "" || /^-?\d+(\.\d+)?,\s*-?\d+(\.\d+)?$/.test(value.trim())
      );
    case "interests":
      return value.trim().length > 0;
    default:
      return true;
  }
}

export function getErrorMessage(type: FieldType): string {
  switch (type) {
    case "cpf":
      return "CPF deve conter 11 dígitos ou ficar em branco";
    case "email":
      return "Email inválido";
    case "password":
      return "Senha deve conter entre 8 e 16 caracteres";
    case "confirmPassword":
      return "As senhas não coincidem";
    case "name":
      return "Nome deve conter pelo menos 3 caracteres";
    case "contactInformation":
      return "Informe um meio de contato válido";
    case "occupation":
      return "Ocupação deve conter pelo menos 2 caracteres";
    case "dateOfBirth":
      return "Informe uma data de nascimento válida";
    case "location":
      return "Localização deve estar no formato latitude, longitude";
    case "interests":
      return "Selecione pelo menos um interesse";
    default:
      return "Formato inválido";
  }
}
