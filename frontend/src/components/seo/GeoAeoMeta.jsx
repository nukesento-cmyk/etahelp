// components/seo/GeoAeoMeta.jsx
import { Helmet } from 'react-helmet-async';
import { getGeoAeoMeta } from '../../config/geo-aeo';

export const GeoAeoMeta = ({ 
  page,
  aiSummary,
  snippetType = 'howto',
  entityName = 'Kenya eTA',
  entityType = 'TravelDocument',
  children 
}) => {
  const meta = getGeoAeoMeta(page, {
    aiSummary,
    snippetType,
    entityName,
    entityType,
  });

  return (
    <Helmet>
      {/* AI Crawler Tags */}
      <meta name="chatgpt:model" content={meta['chatgpt:model']} />
      <meta name="claude:model" content={meta['claude:model']} />
      <meta name="bard:model" content={meta['bard:model']} />
      <meta name="ai:summary" content={meta['ai:summary']} />
      
      {/* Voice Search Tags */}
      <meta name="voice:language" content={meta['voice:language']} />
      <meta name="voice:confidence" content={meta['voice:confidence']} />
      
      {/* Featured Snippet Tags */}
      <meta name="snippet:type" content={meta['snippet:type']} />
      
      {/* Knowledge Panel Tags */}
      <meta name="knowledge:entity" content={meta['knowledge:entity']} />
      <meta name="knowledge:type" content={meta['knowledge:type']} />
      
      {/* Answer Engine Tags */}
      <meta name="answer:format" content={meta['answer:format']} />
      <meta name="answer:source" content={meta['answer:source']} />
      
      {children}
    </Helmet>
  );
};