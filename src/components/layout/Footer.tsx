import { Link } from 'react-router-dom';
import { profile } from '@/data/profile';
import { SocialLinks } from '@/components/ui/SocialLinks';
export function Footer() {
  return (
    <footer className="container footer">
      <div className="footer-top">
        <Link to="/" className="brand">
          ms<span>.</span>
        </Link>
        <span>
          {profile.name}
          <small>FULL STACK / AI & AUTOMATION</small>
        </span>
        <SocialLinks />
        <a className="back-top" href="#main">
          Voltar ao topo +
        </a>
      </div>
      <div className="footer-bottom">
        <span>
          © {new Date().getFullYear()} {profile.name}
        </span>
        <span>CÓDIGO, CONTEXTO E CONSTRUÇÃO.</span>
        <div>
          <Link to="/#sobre">Sobre</Link>
          <Link to="/#projetos">Projetos</Link>
          <Link to="/#contato">Contato</Link>
        </div>
      </div>
    </footer>
  );
}
