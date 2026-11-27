// BASE_URL é definido pelo Vite. Assim as mesmas imagens funcionam na raiz e no GitHub Pages.
export function assetPath(path: string): string {
  if (!path || /^(?:https?:)?\/\//.test(path) || path.startsWith('data:')) return path;
  return `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;
}
