// src/pages/FAQ/hooks/useFAQ.js
import { useState, useEffect } from 'react';
import { faqData } from '../data/faqData';

export const useFAQ = () => {
  const [faqs, setFaqs] = useState([]);
  const [categories, setCategories] = useState([]);
  const [filteredFaqs, setFilteredFaqs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Load FAQ data
    setFaqs(faqData);
    
    // Extract unique categories
    const uniqueCategories = ['all', ...new Set(faqData.map(faq => faq.category))];
    setCategories(uniqueCategories);
    
    setFilteredFaqs(faqData);
    setLoading(false);
  }, []);

  const filterByCategory = (category) => {
    setLoading(true);
    setTimeout(() => {
      if (category === 'all') {
        setFilteredFaqs(faqs);
      } else {
        setFilteredFaqs(faqs.filter(faq => faq.category === category));
      }
      setLoading(false);
    }, 300);
  };

  const searchFaqs = (query) => {
    if (!query.trim()) {
      setFilteredFaqs(faqs);
      return;
    }

    setLoading(true);
    setTimeout(() => {
      const searchTerm = query.toLowerCase().trim();
      const results = faqs.filter(faq => 
        faq.question.toLowerCase().includes(searchTerm) ||
        faq.answer.toLowerCase().includes(searchTerm) ||
        (faq.category && faq.category.toLowerCase().includes(searchTerm))
      );
      setFilteredFaqs(results);
      setLoading(false);
    }, 300);
  };

  return {
    faqs,
    categories,
    filteredFaqs,
    loading,
    filterByCategory,
    searchFaqs,
  };
};