import React from 'react';
import type { Page } from '../types';

interface ContentPageProps {
  page: Page;
}

const ContentPage: React.FC<ContentPageProps> = ({ page }) => {
  return (
    <article className="prose prose-invert max-w-none prose-h2:text-brand-primary prose-h3:text-cyan-500 prose-strong:text-brand-secondary prose-a:text-brand-primary hover:prose-a:text-cyan-500">
      {page.title && <h1>{page.title}</h1>}
      <div>{page.content}</div>
    </article>
  );
};

export default ContentPage;