import { renderToString } from 'react-dom/server';
import App from './App';

/** HTML da rota, igual à primeira renderização do React no browser. */
export function render(url: string): string {
  return renderToString(<App ssrPath={url} />);
}
