import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import {
  dustSpeakersArticles,
  renderDustSpeakersArticle,
  renderDustSpeakersArticlesIndex,
  renderDustSpeakersHome,
  renderDustSpeakersNotFound,
} from './lib/dustspeakersContent';
import './DustSpeakersPublicSite.css';

function PublicMarkup({ markup, title, description }: { markup: string; title: string; description: string }) {
  useEffect(() => {
    document.title = title;
    let descriptionTag = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (!descriptionTag) {
      descriptionTag = document.createElement('meta');
      descriptionTag.name = 'description';
      document.head.append(descriptionTag);
    }
    descriptionTag.content = description;
  }, [description, title]);

  return <div className="ds-public-root" dangerouslySetInnerHTML={{ __html: markup }} />;
}

export function DustSpeakersHomePage() {
  return (
    <PublicMarkup
      markup={renderDustSpeakersHome()}
      title="DustSpeakers | Preserve Family Stories and Memories"
      description="Keep family stories close with a private, source-grounded AI memory archive. Explore the words and memories you provide, one question at a time."
    />
  );
}

export function DustSpeakersArticlesPage() {
  return (
    <PublicMarkup
      markup={renderDustSpeakersArticlesIndex()}
      title="Family Stories & Memory Guides | DustSpeakers Journal"
      description="Practical guides to preserving family stories, asking older relatives thoughtful questions, and exploring family memories with AI."
    />
  );
}

export function DustSpeakersArticlePage() {
  const { slug = '' } = useParams();
  const article = dustSpeakersArticles.find((entry) => entry.slug === slug);

  if (!article) {
    return (
      <PublicMarkup
        markup={renderDustSpeakersNotFound()}
        title="Story not found | DustSpeakers"
        description="This DustSpeakers story could not be found."
      />
    );
  }

  return (
    <PublicMarkup
      markup={renderDustSpeakersArticle(article)}
      title={`${article.title} | DustSpeakers`}
      description={article.description}
    />
  );
}

export function DustSpeakersNotFoundPage() {
  return (
    <PublicMarkup
      markup={renderDustSpeakersNotFound()}
      title="Page not found | DustSpeakers"
      description="This DustSpeakers page could not be found."
    />
  );
}
