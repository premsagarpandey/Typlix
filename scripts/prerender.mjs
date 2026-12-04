/**
 * Typlix Build-Time Static Pre-Renderer (SSG)
 * Renders every public route to static HTML so Googlebot Wave 1, Bingbot,
 * ChatGPT (OAI-SearchBot), Perplexity, and Claude receive complete semantic HTML,
 * route-specific <title>, <meta name="description">, <link rel="canonical">,
 * Open Graph tags, and structured JSON-LD without requiring JavaScript execution.
 */

import { readFileSync, writeFileSync, rmSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'vite';

const projectRoot = resolve(import.meta.dirname, '..');
const distDir = join(projectRoot, 'dist');
const ssrOutDir = join(projectRoot, 'dist-ssr');
const templatePath = join(distDir, 'index.html');

function escapeHtmlAttr(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function buildRouteJsonLd(route, meta) {
  const baseUrl = 'https://typlix.web.app';
  const graph = [
    {
      '@type': meta.schemaType || 'WebPage',
      '@id': `${meta.canonical}#webpage`,
      url: meta.canonical,
      name: meta.title,
      description: meta.description,
      isPartOf: { '@id': `${baseUrl}/#website` },
      inLanguage: 'en-US',
      dateModified: '2026-12-05',
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${meta.canonical}#breadcrumbs`,
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: `${baseUrl}/`,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: meta.title.split('—')[0].trim(),
          item: meta.canonical,
        },
      ],
    },
  ];

  if (route === '/about') {
    graph.push({
      '@type': 'Person',
      '@id': `${baseUrl}/about#premsagarpandey`,
      name: 'Prem Sagar Pandey',
      jobTitle: 'Full Stack Software Engineer',
      description:
        'Prem Sagar Pandey is a Full Stack Software Engineer and the creator and founder of Typlix Typing (https://typlix.web.app).',
      email: 'premsagarpandey.cs@gmail.com',
      url: `${baseUrl}/about`,
      sameAs: [
        'https://github.com/premsagarpandey',
        'https://www.linkedin.com/in/prem-sagar-pandey-2b0022382/',
        'https://www.instagram.com/premsagar__1/?hl=en',
        'https://twitter.com/premsagar__1',
      ],
    });
  }

  return `<script type="application/ld+json">\n${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }, null, 2)}\n    </script>`;
}

function injectRouteHead(html, route, meta) {
  const safeTitle = escapeHtmlAttr(meta.title);
  const safeDesc = escapeHtmlAttr(meta.description);
  const safeCanonical = escapeHtmlAttr(meta.canonical);
  const safeRobots = escapeHtmlAttr(meta.robots);

  let updated = html
    .replace(/<title>.*?<\/title>/s, `<title>${safeTitle}</title>`)
    .replace(
      /<meta name="description" content="[^"]*"\s*\/>/,
      `<meta name="description" content="${safeDesc}" />`
    )
    .replace(
      /<meta name="robots" content="[^"]*"\s*\/>/,
      `<meta name="robots" content="${safeRobots}" />`
    )
    .replace(
      /<meta name="googlebot" content="[^"]*"\s*\/>/,
      `<meta name="googlebot" content="${safeRobots}" />`
    )
    .replace(
      /<meta name="bingbot" content="[^"]*"\s*\/>/,
      `<meta name="bingbot" content="${safeRobots}" />`
    )
    .replace(
      /<link rel="canonical" href="[^"]*"\s*\/>/,
      `<link rel="canonical" href="${safeCanonical}" />`
    )
    .replace(
      /<meta property="og:url" content="[^"]*"\s*\/>/,
      `<meta property="og:url" content="${safeCanonical}" />`
    )
    .replace(
      /<meta property="og:title" content="[^"]*"\s*\/>/,
      `<meta property="og:title" content="${safeTitle}" />`
    )
    .replace(
      /<meta property="og:description" content="[^"]*"\s*\/>/,
      `<meta property="og:description" content="${safeDesc}" />`
    )
    .replace(
      /<meta name="twitter:url" content="[^"]*"\s*\/>/,
      `<meta name="twitter:url" content="${safeCanonical}" />`
    )
    .replace(
      /<meta name="twitter:title" content="[^"]*"\s*\/>/,
      `<meta name="twitter:title" content="${safeTitle}" />`
    )
    .replace(
      /<meta name="twitter:description" content="[^"]*"\s*\/>/,
      `<meta name="twitter:description" content="${safeDesc}" />`
    );

  // For subpages, swap the homepage graph with lightweight per-route JSON-LD
  if (route !== '/') {
    updated = updated.replace(
      /<!-- ROUTE_JSON_LD_START -->[\s\S]*?<!-- ROUTE_JSON_LD_END -->/,
      `<!-- ROUTE_JSON_LD_START -->\n    ${buildRouteJsonLd(route, meta)}\n    <!-- ROUTE_JSON_LD_END -->`
    );
  }

  return updated;
}

async function runPrerender() {
  const templateHtml = readFileSync(templatePath, 'utf8');

  console.log('\n🌐 Pre-rendering public routes for Search & AI crawlers...');

  await build({
    root: projectRoot,
    logLevel: 'silent',
    build: {
      ssr: 'src/entry-server.ts',
      outDir: 'dist-ssr',
      emptyOutDir: true,
      rollupOptions: {
        output: {
          format: 'es',
          entryFileNames: 'entry-server.mjs',
        },
      },
    },
  });

  const serverEntryPath = join(ssrOutDir, 'entry-server.mjs');
  const { render, PRERENDER_ROUTES, getRouteSeo } = await import(
    pathToFileURL(serverEntryPath).href
  );

  for (const route of PRERENDER_ROUTES) {
    const appHtml = render(route);
    const meta = getRouteSeo(route);
    let pageHtml = injectRouteHead(templateHtml, route, meta);
    pageHtml = pageHtml.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);

    const outputFile =
      route === '/' ? 'index.html' : `${route.replace(/^\//, '')}.html`;
    writeFileSync(join(distDir, outputFile), pageHtml, 'utf8');
    console.log(`   ✓ ${route.padEnd(10)} -> dist/${outputFile}`);
  }

  // Clean up temporary SSR build directory
  rmSync(ssrOutDir, { recursive: true, force: true });
  console.log('✅ Pre-rendering complete!\n');
}

runPrerender().catch((err) => {
  console.error('❌ Pre-render failed:', err);
  rmSync(ssrOutDir, { recursive: true, force: true });
  process.exit(1);
});
