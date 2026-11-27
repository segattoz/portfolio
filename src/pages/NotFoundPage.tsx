import { Link, useLocation } from 'react-router-dom';
import { useMetadata } from '@/hooks/useMetadata';
export default function NotFoundPage() {
  const { pathname } = useLocation();
  useMetadata(
    'Página não encontrada | Matheus Segatto',
    'O endereço solicitado não foi encontrado.',
    pathname,
    true,
  );
  return (
    <div className="container not-found">
      <span className="eyebrow">404 · ROTA NÃO ENCONTRADA</span>
      <h1>
        Essa conexão
        <br />
        não existe por aqui.
      </h1>
      <p>Você pode voltar ao início e explorar os projetos.</p>
      <Link className="button button-primary" to="/">
        Voltar ao início
      </Link>
    </div>
  );
}
