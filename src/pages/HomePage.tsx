import { Hero } from '@/features/hero/Hero';
import { About } from '@/features/about/About';
import { Skills } from '@/features/skills/Skills';
import { Projects } from '@/features/projects/Projects';
import { Experience } from '@/features/experience/Experience';
import { Education } from '@/features/education/Education';
import { Contact } from '@/features/contact/Contact';
import { useMetadata } from '@/hooks/useMetadata';
import { lazy, Suspense } from 'react';
const Playground = lazy(() => import('@/features/playground/Playground'));
export default function HomePage() {
  useMetadata(
    'Matheus Segatto | Full Stack Developer',
    'Desenvolvimento Full Stack, inteligência artificial e automação para desafios reais de negócio. Conheça os projetos e contribuições de Matheus Segatto.',
  );
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Suspense
        fallback={
          <section id="playground" className="section container">
            <h2>Developer Playground</h2>
            <p>Preparando a bancada interativa…</p>
          </section>
        }
      >
        <Playground />
      </Suspense>
      <Experience />
      <Education />
      <Contact />
    </>
  );
}
