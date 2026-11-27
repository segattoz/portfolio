import { renderToPipeableStream } from 'react-dom/server';
import { PassThrough } from 'node:stream';
import { StaticRouter } from 'react-router-dom';
import App from './App';
import { projects } from './data/projects';
export { projects };
// Aguarda os módulos lazy no build, mantendo todo o texto no HTML de cada URL.
export function render(url: string): Promise<string> {
  return new Promise((resolve, reject) => {
    const stream = new PassThrough();
    let html = '';
    stream.on('data', (chunk) => {
      html += chunk.toString();
    });
    stream.on('end', () => resolve(html));
    stream.on('error', reject);
    const { pipe } = renderToPipeableStream(
      <StaticRouter
        basename={import.meta.env.BASE_URL}
        location={`${import.meta.env.BASE_URL.replace(/\/$/, '')}${url}`}
      >
        <App />
      </StaticRouter>,
      {
        onAllReady() {
          pipe(stream);
        },
        onShellError: reject,
        onError: reject,
      },
    );
  });
}
