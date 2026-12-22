// Dados exibidos no rodapé do site.
// TODO: trocar os valores null pelos dados reais. Enquanto estiverem null,
// o rodapé mostra "a definir" no lugar.
interface SiteInfo {
  email: string | null;
  phone: string | null;
  githubUrl: string;
  linkedinUrl: string | null;
}

export const siteInfo: SiteInfo = {
  email: null, // ex.: "contato@exemplo.com"
  phone: null, // ex.: "(00) 00000-0000"
  githubUrl: "https://github.com/FabioStolf25",
  linkedinUrl: null, // ex.: "https://www.linkedin.com/in/usuario"
};
