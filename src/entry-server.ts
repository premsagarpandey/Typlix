import { createElement } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { AppShell } from './App';
import SsrRoutes from './components/common/SsrRoutes';
import { PRERENDER_ROUTES, getRouteSeo } from './data/seoMetadata';

export { PRERENDER_ROUTES, getRouteSeo };

export function render(url: string): string {
  return renderToString(
    createElement(
      StaticRouter,
      { location: url },
      createElement(AppShell, { ssrRoutes: createElement(SsrRoutes) })
    )
  );
}
