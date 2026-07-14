// components/blog/BlogPostAEO.jsx
import React from 'react';
import { AEOStructuredData } from '../seo/AEOStructuredData';
import { GeoAeoMeta } from '../seo/GeoAeoMeta';

export const BlogPostAEO = ({ post, children }) => {
  // Extract FAQ from post content
  const extractFAQs = (content) => {
    const faqRegex = /<faq>[\s\S]*?<\/faq>/g;
    const matches = content.match(faqRegex) || [];
    return matches.map(match => {
      const qMatch = match.match(/<q>([\s\S]*?)<\/q>/);
      const aMatch = match.match(/<a>([\s\S]*?)<\/a>/);
      return {
        question: qMatch ? qMatch[1] : '',
        answer: aMatch ? aMatch[1] : '',
      };
    }).filter(faq => faq.question && faq.answer);
  };

  // Extract steps from post content
  const extractSteps = (content) => {
    const stepRegex = /<step>[\s\S]*?<\/step>/g;
    const matches = content.match(stepRegex) || [];
    return matches.map(match => {
      const titleMatch = match.match(/<title>([\s\S]*?)<\/title>/);
      const descMatch = match.match(/<desc>([\s\S]*?)<\/desc>/);
      return {
        title: titleMatch ? titleMatch[1] : '',
        description: descMatch ? descMatch[1] : '',
      };
    }).filter(step => step.title || step.description);
  };

  const faqs = extractFAQs(post.content || '');
  const steps = extractSteps(post.content || '');

  return (
    <>
      {/* GEO/AEO Meta Tags */}
      <GeoAeoMeta
        page="blog"
        aiSummary={post.excerpt || post.meta_description}
        snippetType="article"
        entityName={post.title}
        entityType="Article"
      />

      {/* AEO Structured Data */}
      <AEOStructuredData
        type={faqs.length > 0 ? 'faq' : 'article'}
        title={post.title}
        description={post.excerpt}
        steps={steps}
        faqs={faqs}
        data={{
          headline: post.title,
          description: post.excerpt,
          author: post.author_name,
          section: 'Travel',
          datePublished: post.published_at,
          dateModified: post.updated_at,
        }}
      />

      {/* Voice Search Optimization */}
      <script type="application/ld+json">
        {JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'Article',
          headline: post.title,
          description: post.excerpt,
          author: {
            '@type': 'Person',
            name: post.author_name,
          },
          datePublished: post.published_at,
          dateModified: post.updated_at,
          mainEntityOfPage: {
            '@type': 'WebPage',
            '@id': `https://etahelp.co.ke/blog/${post.slug}`,
          },
          // For voice search
          potentialAction: {
            '@type': 'SpeakableSpecification',
            cssSelector: ['.blog-content', '.blog-title'],
          },
        })}
      </script>

      {children}
    </>
  );
};