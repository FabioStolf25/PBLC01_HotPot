import GitHubIcon from "@mui/icons-material/GitHub";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import { Link } from "react-router-dom";
import { siteInfo } from "../../config/siteInfo";
import "./SiteFooter.css";

export const SiteFooter = () => {
  const { email, phone, githubUrl, linkedinUrl } = siteInfo;

  return (
    <footer className="site-footer">
      <div className="site-footer-content">
        <section>
          <h2>HotPot</h2>
          <p>Pequenos encontros para quem tem hobbies em comum.</p>
        </section>
        <section>
          <h2>Contato</h2>
          <p>
            E-mail:{" "}
            {email ? <a href={`mailto:${email}`}>{email}</a> : "a definir"}
          </p>
          <p>Telefone: {phone ?? "a definir"}</p>
        </section>
        <section>
          <h2>Mais no site</h2>
          <p>
            <Link to="/interesses">Interesses</Link>
          </p>
          <p>
            <Link to="/comentarios">Comentários</Link>
          </p>
        </section>
        <section>
          <h2>Redes</h2>
          <p>
            <a
              className="site-footer-social"
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <GitHubIcon /> GitHub
            </a>
          </p>
          <p>
            {linkedinUrl ? (
              <a
                className="site-footer-social"
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <LinkedInIcon /> LinkedIn
              </a>
            ) : (
              <span className="site-footer-social">
                <LinkedInIcon /> LinkedIn: a definir
              </span>
            )}
          </p>
        </section>
      </div>
    </footer>
  );
};
