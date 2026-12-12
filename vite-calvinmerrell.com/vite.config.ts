import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import matter from 'gray-matter';
import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv, type Plugin } from 'vite';
import { languages, messages, type Language } from './src/lib/i18n';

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
      const standaloneHtml = pageHtml(
        html,
        'en',
        'DustSpeakers',
        'Keep family stories and memories close, and ask questions grounded in their words.',
        'https://dustspeakers.com/',
      );
      await writeFile(resolve(outputDirectory, 'index.html'), standaloneHtml);

      const callbackDirectory = resolve(outputDirectory, 'PersonaBuilder');
      await mkdir(callbackDirectory, { recursive: true });
      await writeFile(
        resolve(callbackDirectory, 'index.html'),
        '<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0;url=/"><title>DustSpeakers</title><script>window.location.replace(String.fromCharCode(47)+window.location.search+window.location.hash)</script></head><body><p>Continue to <a href="/">DustSpeakers</a>.</p></body></html>',
      );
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
            `gtag('config', '${id}', { page_location: cleanAnalyticsUrl(window.location.href), page_referrer: cleanAnalyticsUrl(document.referrer) });`,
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
