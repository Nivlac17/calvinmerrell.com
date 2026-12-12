import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import matter from 'gray-matter';
import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv, type Plugin } from 'vite';
import { languages, messages, type Language } from './src/lib/i18n';
import {
  dustSpeakersArticles,
  escapePublicHtml,
  renderDustSpeakersArticle,
  renderDustSpeakersArticlesIndex,
  renderDustSpeakersHome,
  renderDustSpeakersNotFound,
} from './src/lib/dustspeakersContent';

const projectRoot = process.cwd();

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (character) => {
    const entities: Record<string, string> = {
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;',
    };
    return entities[character];
  });
}

function pageHtml(
  template: string,
  language: Language,
  title: string,
  description: string,
  canonicalUrl: string,
  socialImage?: { url: string; alt: string },
): string {
  const escapedTitle = escapeHtml(title);
  const escapedDescription = escapeHtml(description);

  const html = template
    .replace(/<html lang="[^"]*"/, `<html lang="${language}"`)
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${escapedTitle}</title>`)
    .replace(
      /<meta\s+name="description"[\s\S]*?>/,
      `<meta name="description" content="${escapedDescription}" />`,
    )
    .replace(
      /<link rel="canonical" href="[^"]*"\s*\/>/,
      `<link rel="canonical" href="${canonicalUrl}" />`,
    )
    .replace(
      /<meta property="og:url" content="[^"]*"\s*\/>/,
      `<meta property="og:url" content="${canonicalUrl}" />`,
    )
    .replace(
      /<meta property="og:title" content="[^"]*"\s*\/>/,
      `<meta property="og:title" content="${escapedTitle}" />`,
    )
    .replace(
      /<meta\s+property="og:description"[\s\S]*?>/,
      `<meta property="og:description" content="${escapedDescription}" />`,
    )
    .replace(
      /<meta name="twitter:title" content="[^"]*"\s*\/>/,
      `<meta name="twitter:title" content="${escapedTitle}" />`,
    )
    .replace(
      /<meta\s+name="twitter:description"[\s\S]*?>/,
      `<meta name="twitter:description" content="${escapedDescription}" />`,
    );

  if (!socialImage) return html;

  return html
    .replace(
      /<meta property="og:type" content="[^"]*"\s*\/>/,
      '<meta property="og:type" content="article" />',
    )
    .replace(
      /<meta property="og:image" content="[^"]*"\s*\/>/,
      `<meta property="og:image" content="${escapeHtml(socialImage.url)}" />`,
    )
    .replace(
      /<meta property="og:image:alt" content="[^"]*"\s*\/>/,
      `<meta property="og:image:alt" content="${escapeHtml(socialImage.alt)}" />`,
    )
    .replace(
      /<meta name="twitter:image" content="[^"]*"\s*\/>/,
      `<meta name="twitter:image" content="${escapeHtml(socialImage.url)}" />`,
    );
}

function generateStaticArticleRoutes(): Plugin {
  return {
    name: 'generate-static-article-routes',
    apply: 'build',
    async writeBundle() {
      const articlesDirectory = resolve(projectRoot, 'articles');
      const outputDirectory = resolve(projectRoot, 'dist');
      const html = await readFile(resolve(outputDirectory, 'index.html'), 'utf8');
      const files = await readdir(articlesDirectory);

      for (const { code } of languages) {
        if (code === 'en') continue;
        const directory = resolve(outputDirectory, code);
        const url = `https://calvinmerrell.com/${code}/`;
        const localizedHtml = pageHtml(
          html,
          code,
          messages[code].siteTitle,
          messages[code].siteDescription,
          url,
        );
        await mkdir(directory, { recursive: true });
        await writeFile(resolve(directory, 'index.html'), localizedHtml);
      }

      for (const { code } of languages) {
        const localePrefix = code === 'en' ? '' : `${code}/`;
        const subscribeUrl = `https://calvinmerrell.com/${localePrefix}subscribe/`;
        const subscribeHtml = pageHtml(
          html,
          code,
          `${messages[code].subscribe} | Calvin W. Merrell`,
          messages[code].subscribeDescription,
          subscribeUrl,
        );
        const subscribeDirectory = resolve(outputDirectory, localePrefix, 'subscribe');
        await mkdir(subscribeDirectory, { recursive: true });
        await writeFile(resolve(subscribeDirectory, 'index.html'), subscribeHtml);
      }

      for (const file of files.filter((entry) => entry.endsWith('.md'))) {
        const source = await readFile(resolve(articlesDirectory, file), 'utf8');
        const { data } = matter(source);
        const slug = typeof data.slug === 'string' ? data.slug : '';

        if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
          throw new Error(`Cannot generate an article route for ${file}: invalid slug.`);
        }

        const localeMatch = file.match(/\.(de|es|ja|ru)\.md$/);
        const language = (localeMatch?.[1] ?? 'en') as Language;
        const title = typeof data.title === 'string' ? data.title : slug;
        const description = typeof data.description === 'string' ? data.description : title;
        const imagePath = typeof data.image === 'string' ? data.image : '';
        const imageAlt = typeof data.imageAlt === 'string' ? data.imageAlt : title;
        const socialImage = imagePath
          ? { url: new URL(imagePath, 'https://calvinmerrell.com').toString(), alt: imageAlt }
          : undefined;
        const articleTitle = `${title} | Calvin W. Merrell`;
        const localePrefix = language === 'en' ? '' : `${language}/`;
        const articleUrl = `https://calvinmerrell.com/${localePrefix}article/${slug}/`;
        const articleHtml = pageHtml(html, language, articleTitle, description, articleUrl, socialImage);
        const routeDirectory = resolve(
          outputDirectory,
          language === 'en' ? 'article' : `${language}/article`,
          slug,
        );
        await mkdir(routeDirectory, { recursive: true });
        await writeFile(resolve(routeDirectory, 'index.html'), articleHtml);
      }

      const DustSpeakersHtml = pageHtml(
        html,
        'en',
        'DustSpeakers | Calvin W. Merrell',
        'Keep family stories and memories close, and ask questions grounded in their words.',
        'https://calvinmerrell.com/DustSpeakers/',
      );
      const DustSpeakersDirectory = resolve(outputDirectory, 'DustSpeakers');
      await mkdir(DustSpeakersDirectory, { recursive: true });
      await writeFile(resolve(DustSpeakersDirectory, 'index.html'), DustSpeakersHtml);

      const legacyPersonaBuilderDirectory = resolve(outputDirectory, 'PersonaBuilder');
      await mkdir(legacyPersonaBuilderDirectory, { recursive: true });
      await writeFile(
        resolve(legacyPersonaBuilderDirectory, 'index.html'),
        '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0;url=/DustSpeakers/"><title>DustSpeakers</title><script>window.location.replace(`/DustSpeakers/${window.location.search}${window.location.hash}`)</script></head><body><p>This page moved to <a href="/DustSpeakers/">DustSpeakers</a>.</p></body></html>',
      );

      await writeFile(resolve(outputDirectory, '404.html'), html);
    },
  };
}

function generateDustSpeakersStandalonePage(): Plugin {
  return {
    name: 'generate-dustspeakers-standalone-page',
    apply: 'build',
    async writeBundle() {
      const outputDirectory = resolve(projectRoot, 'dist');
      const html = await readFile(resolve(outputDirectory, 'index.html'), 'utf8');
      const homeTitle = 'DustSpeakers | Preserve Family Stories and Memories';
      const homeDescription = 'Keep family stories close with a private, source-grounded AI memory archive. Explore the words and memories you provide, one question at a time.';
      const articlesTitle = 'Family Stories & Memory Guides | DustSpeakers Journal';
      const articlesDescription = 'Practical guides to preserving family stories, asking older relatives thoughtful questions, and exploring family memories with AI.';
      const jsonLd = (data: unknown) => `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;
      const page = (
        title: string,
        description: string,
        canonical: string,
        body: string,
        options: { noindex?: boolean; schema?: unknown; type?: 'website' | 'article' } = {},
      ) => {
        let output = pageHtml(html, 'en', title, description, canonical);
        output = output
          .replace(/<meta name="theme-color" content="[^"]*"\s*\/>/, '<meta name="theme-color" content="#193829" />')
          .replace(/<link rel="icon"[^>]*\/>/, '<link rel="icon" type="image/svg+xml" href="/dustspeakers-favicon.svg" />')
          .replace(/<meta property="og:site_name" content="[^"]*"\s*\/>/, '<meta property="og:site_name" content="DustSpeakers" />')
          .replace(/<meta property="og:type" content="[^"]*"\s*\/>/, `<meta property="og:type" content="${options.type ?? 'website'}" />`)
          .replace(/<meta name="twitter:card" content="[^"]*"\s*\/>/, '<meta name="twitter:card" content="summary" />')
          .replace(/\s*<meta property="og:image(?::alt)?"[^>]*\/>/g, '')
          .replace(/\s*<meta name="twitter:image"[^>]*\/>/g, '')
          .replace(/<div id="root"><\/div>/, `<div id="root">${body}</div>`);
        if (options.noindex) output = output.replace('</head>', '<meta name="robots" content="noindex, nofollow" /></head>');
        if (options.schema) output = output.replace('</head>', `${jsonLd(options.schema)}</head>`);
        return output;
      };

      const homeSchema = {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: 'DustSpeakers',
        url: 'https://dustspeakers.com/',
        description: homeDescription,
        publisher: { '@type': 'Organization', name: 'DustSpeakers', url: 'https://dustspeakers.com/' },
      };
      await writeFile(resolve(outputDirectory, 'index.html'), page(homeTitle, homeDescription, 'https://dustspeakers.com/', renderDustSpeakersHome(), { schema: homeSchema }));

      const articlesDirectory = resolve(outputDirectory, 'articles');
      await mkdir(articlesDirectory, { recursive: true });
      await writeFile(resolve(articlesDirectory, 'index.html'), page(articlesTitle, articlesDescription, 'https://dustspeakers.com/articles/', renderDustSpeakersArticlesIndex()));

      for (const article of dustSpeakersArticles) {
        const canonical = `https://dustspeakers.com/articles/${article.slug}/`;
        const schema = {
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: article.title,
          description: article.description,
          datePublished: article.published,
          dateModified: article.updated,
          author: { '@type': 'Organization', name: 'DustSpeakers' },
          publisher: { '@type': 'Organization', name: 'DustSpeakers', url: 'https://dustspeakers.com/' },
          mainEntityOfPage: canonical,
        };
        const directory = resolve(articlesDirectory, article.slug);
        await mkdir(directory, { recursive: true });
        await writeFile(resolve(directory, 'index.html'), page(`${article.title} | DustSpeakers`, article.description, canonical, renderDustSpeakersArticle(article), { schema, type: 'article' }));
      }

      const demoDirectory = resolve(outputDirectory, 'demo');
      await mkdir(demoDirectory, { recursive: true });
      const demoDescription = 'Try the public DustSpeakers demo. Ask questions about Harold’s stories and review the source passages behind AI-generated answers.';
      await writeFile(resolve(demoDirectory, 'index.html'), page(
        'Try the Harold Family Memory Demo | DustSpeakers', demoDescription, 'https://dustspeakers.com/demo/',
        '<main class="pb-app pb-demo-page"><section class="pb-demo-intro"><p class="pb-eyebrow">Public read-only demo</p><h1>Meet Harold Merrell</h1><p class="pb-demo-description">Ask questions about Harold’s life and stories. Answers are AI-generated interpretations grounded in selected source material; this is not Harold himself.</p></section><p>Loading the interactive demo…</p></main>',
      ));

      const appDirectory = resolve(outputDirectory, 'app');
      await mkdir(appDirectory, { recursive: true });
      await writeFile(resolve(appDirectory, 'index.html'), page(
        'Sign in or Create an Archive | DustSpeakers', 'Sign in to explore your family memory archives or create a new private persona.',
        'https://dustspeakers.com/app/', '<main><h1>DustSpeakers archive</h1><p>Loading your archive…</p></main>', { noindex: true },
      ));

      const callbackDirectory = resolve(outputDirectory, 'PersonaBuilder');
      await mkdir(callbackDirectory, { recursive: true });
      await writeFile(
        resolve(callbackDirectory, 'index.html'),
        '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0;url=/app/"><title>DustSpeakers</title><script>window.location.replace(`/app/${window.location.search}${window.location.hash}`)</script></head><body><p>Continue to <a href="/app/">DustSpeakers</a>.</p></body></html>',
      );

      const loginDirectory = resolve(outputDirectory, 'login');
      await mkdir(loginDirectory, { recursive: true });
      await writeFile(resolve(loginDirectory, 'index.html'), '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0;url=/app/"><title>DustSpeakers sign in</title><script>window.location.replace(`/app/${window.location.search}${window.location.hash}`)</script></head><body><p>Continue to <a href="/app/">DustSpeakers sign in</a>.</p></body></html>');

      await writeFile(resolve(outputDirectory, 'robots.txt'), 'User-agent: *\nAllow: /\nSitemap: https://dustspeakers.com/sitemap.xml\n');
      const sitemapUrls = ['https://dustspeakers.com/', 'https://dustspeakers.com/demo/', 'https://dustspeakers.com/articles/', ...dustSpeakersArticles.map((article) => `https://dustspeakers.com/articles/${article.slug}/`)];
      const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapUrls.map((url) => `  <url><loc>${escapePublicHtml(url)}</loc></url>`).join('\n')}\n</urlset>\n`;
      await writeFile(resolve(outputDirectory, 'sitemap.xml'), sitemap);
      await writeFile(resolve(outputDirectory, '404.html'), page('Page not found | DustSpeakers', 'This DustSpeakers page could not be found.', 'https://dustspeakers.com/404.html', renderDustSpeakersNotFound(), { noindex: true }));
    },
  };
}

function googleAnalyticsTag(
  measurementId: string | undefined,
  options: { sanitizePageUrls?: boolean } = {},
): Plugin {
  const id = measurementId?.trim();

  if (!id) {
    return { name: 'google-analytics-tag' };
  }

  if (!/^G-[A-Z0-9]+$/i.test(id)) {
    throw new Error('VITE_GA_MEASUREMENT_ID must be a Google Analytics ID such as G-ABC123DEF4.');
  }

  return {
    name: 'google-analytics-tag',
    apply: 'build',
    transformIndexHtml() {
      const configCall = options.sanitizePageUrls
        ? [
            'const cleanAnalyticsUrl = (value) => {',
            '  try { const url = new URL(value, window.location.origin); return url.origin + url.pathname; }',
            '  catch { return undefined; }',
            '};',
            `gtag('config', '${id}', { send_page_view: false, page_location: cleanAnalyticsUrl(window.location.href), page_referrer: cleanAnalyticsUrl(document.referrer) });`,
          ].join('\n')
        : `gtag('config', '${id}');`;

      return [
        {
          tag: 'script',
          attrs: {
            async: true,
            src: `https://www.googletagmanager.com/gtag/js?id=${id}`,
          },
          injectTo: 'head',
        },
        {
          tag: 'script',
          children: [
            'window.dataLayer = window.dataLayer || [];',
            'function gtag(){window.dataLayer.push(arguments);}',
            "gtag('js', new Date());",
            configCall,
          ].join('\n'),
          injectTo: 'head',
        },
      ];
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, projectRoot, 'VITE_');
  const dustSpeakersStandalone = mode === 'dustspeakers';

  return {
    plugins: dustSpeakersStandalone
      ? [
          react(),
          googleAnalyticsTag(env.VITE_GA_MEASUREMENT_ID, { sanitizePageUrls: true }),
          generateDustSpeakersStandalonePage(),
        ]
      : [react(), googleAnalyticsTag(env.VITE_GA_MEASUREMENT_ID), generateStaticArticleRoutes()],
  };
});
