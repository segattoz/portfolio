import { Routes, Route } from 'react-router-dom';
import { lazy, Suspense } from 'react';
const HomePage = lazy(() => import('@/pages/HomePage'));
const ProjectDetailsPage = lazy(() => import('@/pages/ProjectDetailsPage'));
import NotFoundPage from '@/pages/NotFoundPage';
// Os mesmos componentes são usados no navegador e na pré-renderização de cada URL.
export function AppRoutes() {
  return (
    <Suspense
      fallback={
        <div className="container section route-loading" role="status">
          Preparando a página…
        </div>
      }
    >
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/projetos/:slug" element={<ProjectDetailsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  );
}
