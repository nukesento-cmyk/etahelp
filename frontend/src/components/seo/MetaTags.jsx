import React from 'react';
import { Helmet } from 'react-helmet-async';
import { seoConfig } from '../../config/seo';

export const MetaTags = ({
  page = 'home',
  customTitle,
  customDescription,
  customKeywords,
  customImage,
  customUrl,
  noIndex = false,
  children,
}) => {
  const site = seoConfig.site;
  const defaultMeta = seoConfig.defaultMeta;
  const pageMeta = seoConfig.pages[page] || {};

  const title = customTitle || pageMeta.title || defaultMeta.title;
  const description = customDescription || pageMeta.description || defaultMeta.description;
  const keywords = customKeywords || pageMeta.keywords || defaultMeta.keywords;
  const image = customImage || site.image;
  const url = customUrl || `${site.url}${window.location.pathname}`;

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="keywords" content={keywords} />
      <meta name="author" content={defaultMeta.author} />
      {noIndex ? (
        <meta name="robots" content="noindex, nofollow" />
      ) : (
        <meta name="robots" content="index, follow" />
      )}
      <link rel="canonical" href={url} />

      {/* Open Graph */}
      <meta property="og:type" content="website" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />
      <meta property="og:image:width" content={site.imageWidth} />
      <meta property="og:image:height" content={site.imageHeight} />
      <meta property="og:url" content={url} />
      <meta property="og:site_name" content={site.name} />
      <meta property="og:locale" content={site.locale} />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:site" content={site.twitter} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />

      {children}
    </Helmet>
  );
};