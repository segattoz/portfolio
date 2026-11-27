import { education } from '@/data/education';
export function Education() {
  if (!education.length) return null;
  return (
    <section id="formacao" className="container education-section">
      <span className="eyebrow">FORMAÇÃO & CERTIFICAÇÕES</span>
      {education.map((item) => (
        <article key={item.title + item.institution}>
          <h2>{item.title}</h2>
          <p>
            {item.institution} · {item.date}
          </p>
          {item.validationUrl && (
            <a className="text-link" href={item.validationUrl} target="_blank" rel="noreferrer">
              Validar certificado
            </a>
          )}
        </article>
      ))}
    </section>
  );
}
