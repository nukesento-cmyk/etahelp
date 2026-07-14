// components/seo/AEOStructuredData.jsx
import { Helmet } from 'react-helmet-async';
import { geoAeoConfig } from '../../config/geo-aeo';

export const AEOStructuredData = ({ 
  type = 'howto',
  title,
  description,
  steps = [],
  faqs = [],
  data = {}
}) => {
  const config = geoAeoConfig;

  // Generate HowTo schema
  const getHowToSchema = () => ({
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: title || 'How to apply for Kenya eTA',
    description: description || 'Step-by-step guide to apply for Kenya eTA',
    estimatedCost: {
      '@type': 'MonetaryAmount',
      currency: 'USD',
      value: '29',
    },
    step: steps.map((step, index) => ({
      '@type': 'HowToStep',
      position: index + 1,
      name: step.title || `Step ${index + 1}`,
      text: step.description || step,
      image: step.image || undefined,
    })),
  });

  // Generate FAQ schema
  const getFAQSchema = () => ({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(faq => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  });

  // Generate Q&A schema for voice search
  const getQASchema = () => ({
    '@context': 'https://schema.org',
    '@type': 'QAPage',
    mainEntity: {
      '@type': 'Question',
      name: data.question || 'How to get Kenya eTA?',
      text: data.question || 'How to get Kenya eTA?',
      answerCount: 1,
      acceptedAnswer: {
        '@type': 'Answer',
        text: data.answer || 'Apply online through eTAhelp or official government portal.',
        upvoteCount: 100,
      },
    },
  });

  // Generate Article schema
  const getArticleSchema = () => ({
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: data.headline || 'Kenya eTA Application Guide',
    description: data.description || 'Complete guide to applying for Kenya eTA',
    articleSection: data.section || 'Travel',
    keywords: 'Kenya eTA, eTA application, travel to Kenya',
    author: {
      '@type': 'Person',
      name: data.author || 'eTAhelp Team',
    },
  });

  // Determine which schema to use
  let schema = {};
  switch (type) {
    case 'howto':
      schema = getHowToSchema();
      break;
    case 'faq':
      schema = getFAQSchema();
      break;
    case 'qa':
      schema = getQASchema();
      break;
    case 'article':
      schema = getArticleSchema();
      break;
    default:
      schema = getHowToSchema();
  }

  return (
    <Helmet>
      <script type="application/ld+json">
        {JSON.stringify(schema)}
      </script>
    </Helmet>
  );
};

// GEO Schema - Optimized for AI crawlers
export const GEOSchema = ({ 
  aiSummary,
  benefits = [],
  features = [],
  data = {}
}) => {
  const config = geoAeoConfig;
  
  const geoData = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'Kenya eTA Application System',
    applicationCategory: 'GovernmentService',
    description: aiSummary || config.geo.aiPrompts.summary,
    featureList: features.length > 0 ? features : [
      'Fast processing (24-72 hours)',
      'Secure payments (Stripe & M-Pesa)',
      '24/7 customer support',
      'Digital application process',
    ],
    offers: {
      '@type': 'Offer',
      price: '29.00',
      priceCurrency: 'USD',
      availability: 'https://schema.org/InStock',
    },
    ...data,
  };

  return (
    <Helmet>
      <script type="application/ld+json">
        {JSON.stringify(geoData)}
      </script>
    </Helmet>
  );
};

// Voice Search Optimization
export const VoiceSearchData = () => {
  const config = geoAeoConfig;
  const voiceQueries = config.aeo.voiceSearch.naturalLanguageQueries;

  const voiceData = {
    '@context': 'https://schema.org',
    '@type': 'Collection',
    name: 'Kenya eTA Voice Search Knowledge Base',
    description: 'Natural language answers for common Kenya eTA questions',
    itemListElement: Object.entries(voiceQueries).map(([query, data], index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'Question',
        name: query,
        acceptedAnswer: {
          '@type': 'Answer',
          text: data.answer,
        },
      },
    })),
  };

  return (
    <Helmet>
      <script type="application/ld+json">
        {JSON.stringify(voiceData)}
      </script>
    </Helmet>
  );
};