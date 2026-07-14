// src/pages/FAQ/components/FAQScehma.jsx
import React from 'react';
import { Helmet } from 'react-helmet-async';
import { seoConfig } from '../../../config/seo';

const FAQSchema = ({ faqs }) => {
  const site = seoConfig.site;

  // Generate FAQ schema
  const generateFAQSchema = () => {
    const mainEntity = faqs.map(faq => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    }));

    return {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: mainEntity,
    };
  };

  // Generate QAPage schema for voice search
  const generateQASchema = () => {
    const mainEntity = faqs.map(faq => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    }));

    return {
      '@context': 'https://schema.org',
      '@type': 'QAPage',
      mainEntity: mainEntity[0] || {},
    };
  };

  return (
    <Helmet>
      {/* FAQ Schema */}
      <script type="application/ld+json">
        {JSON.stringify(generateFAQSchema())}
      </script>
      
      {/* Q&A Schema for voice search */}
      <script type="application/ld+json">
        {JSON.stringify(generateQASchema())}
      </script>

      {/* Breadcrumb Schema */}
      <script type="application/ld+json">
        {JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: 'Home',
              item: site.url,
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: 'FAQ',
              item: `${site.url}/faq`,
            },
          ],
        })}
      </script>
    </Helmet>
  );
};

export default FAQSchema;