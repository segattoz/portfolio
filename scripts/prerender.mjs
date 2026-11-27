import { build, loadEnv } from 'vite';
import { readFile, writeFile, mkdir, rm } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import path from 'node:path';
// O HTML de cada estudo é entregue pronto: indexação não depende da execução de JavaScript.
const temporary = path.resolve('.prerender');
await build({ build: { ssr: 'src/entry-server.tsx', outDir: temporary, emptyOutDir: true } });
try {
  const { render, projects } = await import(
    pathToFileURL(path.join(temporary, 'entry-server.js')).href
  );
  const template = await readFile('dist/index.html', 'utf8');
  const origin = (
    process.env.VITE_SITE_URL ||
    loadEnv('production', process.cwd()).VITE_SITE_URL ||
    'https://matheus-segatto-portfolio.felinebroth16.chatgpt.site'
  ).replace(/\/$/, '');
  const routes = ['/', ...projects.map((project) => `/projetos/${project.slug}`), '/404'];
  const escape = (value) =>
    value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('"', '&quot;');
  for (const route of routes) {
    const project = projects.find((item) => route === `/projetos/${item.slug}`);
    const title = project
      ? `${project.name} | Matheus Segatto`
      : route === '/404'
        ? 'Página não encontrada | Matheus Segatto'
        : 'Matheus Segatto | Full Stack Developer';
    const description =
      project?.summary ||
      'Desenvolvimento Full Stack, inteligência artificial e automação para desafios reais de negócio. Conheça os projetos e contribuições de Matheus Segatto.';
    const meta = `<link rel="canonical" href="${origin}${route}"/><meta property="og:type" content="website"/><meta property="og:locale" content="pt_BR"/><meta property="og:title" content="${escape(title)}"/><meta property="og:description" content="${escape(description)}"/><meta property="og:url" content="${origin}${route}"/><meta property="og:image" content="${origin}/images/social-card.svg"/><meta name="twitter:card" content="summary_large_image"/>${route === '/404' ? '<meta name="robots" content="noindex"/>' : ''}<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': project ? 'CreativeWork' : 'Person', name: project?.name || 'Matheus Segatto', url: `${origin}${route}`, ...(project ? { contributor: { '@type': 'Person', name: 'Matheus Segatto' } } : { jobTitle: 'Full Stack Developer', sameAs: ['https://github.com/segattoz', 'https://www.linkedin.com/in/matheus-segatto-428465266/'] }) }).replaceAll('<', '\\u003c')}</script>`;
    const rendered = await render(route);
    const html = template
      .replace(/<title>.*?<\/title>/, `<title>${escape(title)}</title>`)
      .replace(
        /<meta\s+name="description"[^>]*\/>/,
        `<meta name="description" content="${escape(description)}"/>`,
      )
      .replace('</head>', `${meta}</head>`)
      .replace('<div id="root"></div>', () => `<div id="root">${rendered}</div>`);
    const directory = route === '/' ? 'dist' : `dist${route}`;
    await mkdir(directory, { recursive: true });
    await writeFile(`${directory}/index.html`, html);
    if (route === '/404') await writeFile('dist/404.html', html);
  }
  await writeFile('dist/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`);
  await writeFile(
    'dist/sitemap.xml',
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${routes
      .filter((route) => route != '/404')
      .map((route) => `<url><loc>${origin}${route}</loc></url>`)
      .join('')}</urlset>`,
  );
  console.log(`Pré-renderização concluída: ${routes.length} páginas.`);
} finally {
  await rm(temporary, { recursive: true, force: true });
}
