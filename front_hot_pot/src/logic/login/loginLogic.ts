export type FieldType = "email" | "password";

export function formatValue(value: string, type: FieldType): string {
  switch (type) {
    case "email":
      return value
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9@._-]/g, "");
    case "password":
      return value;
    default:
      return value;
  }
}

export function validateFormat(value: string, type: FieldType): boolean {
  switch (type) {
    case "email":
      return (
        /^[a-z0-9@._-]+@[a-z0-9.-]+\.[a-z]{2,}$/.test(value) &&
        value.length >= 5
      );
    case "password":
      return value.length >= 8 && value.length <= 16;
    default:
      return true;
  }
}

export function getErrorMessage(type: FieldType): string {
  switch (type) {
    case "email":
      return "Email inválido";
    case "password":
      return "Senha deve conter entre 8 e 16 caracteres";
    default:
      return "Formato inválido";
  }
}
