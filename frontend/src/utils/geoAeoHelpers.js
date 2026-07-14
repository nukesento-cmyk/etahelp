// utils/geoAeoHelpers.js

// Generate AI-friendly content summary
export const generateAISummary = (content, maxLength = 200) => {
    // Remove HTML tags
    const plainText = content.replace(/<[^>]*>/g, '');
    
    // Extract key sentences
    const sentences = plainText.match(/[^.!?]+[.!?]+/g) || [];
    let summary = '';
    
    // Prioritize sentences with key terms
    const keywords = ['eTA', 'Kenya', 'application', 'visa', 'travel', 'passport'];
    const prioritized = sentences.sort((a, b) => {
      const aScore = keywords.filter(k => a.toLowerCase().includes(k)).length;
      const bScore = keywords.filter(k => b.toLowerCase().includes(k)).length;
      return bScore - aScore;
    });
    
    // Build summary
    for (const sentence of prioritized) {
      if (summary.length + sentence.length < maxLength) {
        summary += sentence.trim() + ' ';
      } else {
        break;
      }
    }
    
    return summary.trim() || plainText.slice(0, maxLength) + '...';
  };
  
  // Generate FAQ from content
  export const generateFAQFromContent = (content) => {
    const faqs = [];
    const faqRegex = /<faq>[\s\S]*?<\/faq>/g;
    const matches = content.match(faqRegex) || [];
    
    for (const match of matches) {
      const qMatch = match.match(/<q>([\s\S]*?)<\/q>/);
      const aMatch = match.match(/<a>([\s\S]*?)<\/a>/);
      if (qMatch && aMatch) {
        faqs.push({
          question: qMatch[1].trim(),
          answer: aMatch[1].trim(),
        });
      }
    }
    
    return faqs;
  };
  
  // Generate "People Also Ask" from content
  export const generatePeopleAlsoAsk = (content) => {
    const paas = [];
    const patterns = [
      /What is (.*?)\?/g,
      /How (?:do|can|to) (.*?)\?/g,
      /Why (?:is|are|does) (.*?)\?/g,
      /Can (?:I|you) (.*?)\?/g,
    ];
    
    const sentences = content.match(/[^.!?]+[.!?]+/g) || [];
    
    for (const sentence of sentences) {
      for (const pattern of patterns) {
        const matches = sentence.match(pattern);
        if (matches) {
          const answer = sentence.replace(pattern, '').trim();
          paas.push({
            question: matches[0],
            answer: answer || 'Find more information on our website.',
          });
          break;
        }
      }
    }
    
    return paas.slice(0, 5); // Limit to 5
  };
  
  // Generate natural language answers for voice search
  export const generateVoiceAnswers = (content) => {
    const answers = {};
    const questions = [
      'What is Kenya eTA?',
      'How to apply for Kenya eTA?',
      'How much does Kenya eTA cost?',
      'How long does Kenya eTA take?',
      'Do I need a Kenya eTA?',
    ];
    
    const plainText = content.replace(/<[^>]*>/g, '');
    
    for (const question of questions) {
      // Find relevant paragraph
      const paragraphs = plainText.split('\n');
      let answer = '';
      
      for (const paragraph of paragraphs) {
        if (paragraph.toLowerCase().includes(question.toLowerCase())) {
          answer = paragraph.trim();
          break;
        }
      }
      
      if (answer) {
        answers[question] = {
          answer: answer,
          source: 'Official Kenya eTA Guide',
        };
      }
    }
    
    return answers;
  };