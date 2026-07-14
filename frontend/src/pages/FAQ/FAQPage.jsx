// src/pages/FAQ/FAQPage.jsx
import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MetaTags } from '../../components/seo/MetaTags';
import { Container } from '../../components/common/Container';
import FAQHero from './components/FAQHero';
import FAQSearch from './components/FAQSearch';
import FAQCategories from './components/FAQCategories';
import FAQAccordion from './components/FAQAccordion';
import FAQContact from './components/FAQContact';
import FAQSchema from './components/FAQSchema'; 
import { useFAQ } from './hooks/useFAQ';

const FAQPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [selectedCategory, setSelectedCategory] = useState(
    searchParams.get('category') || 'all'
  );
  const [searchQuery, setSearchQuery] = useState('');

  const {
    faqs,
    categories,
    filteredFaqs,
    loading,
    filterByCategory,
    searchFaqs
  } = useFAQ();

  useEffect(() => {
    // Apply filters when category or search changes
    if (searchQuery) {
      searchFaqs(searchQuery);
    } else {
      filterByCategory(selectedCategory);
    }
  }, [selectedCategory, searchQuery]);

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    setSearchParams({ category });
    setSearchQuery('');
  };

  const handleSearch = (query) => {
    setSearchQuery(query);
    if (query) {
      searchFaqs(query);
      setSelectedCategory('all');
      setSearchParams({});
    } else {
      filterByCategory(selectedCategory);
    }
  };

  return (
    <>
      <MetaTags page="faq" />

      <FAQSchema faqs={faqs} />

      <div className="min-h-screen bg-background-primary">
        <FAQHero />

        <Container className="py-8 md:py-12">
          <div className="max-w-4xl mx-auto">
            {/* Search */}
            <FAQSearch onSearch={handleSearch} />

            {/* Categories */}
            <FAQCategories
              categories={categories}
              selectedCategory={selectedCategory}
              onCategoryChange={handleCategoryChange}
            />

            {/* FAQ Accordion */}
            <FAQAccordion
              faqs={filteredFaqs}
              loading={loading}
              searchQuery={searchQuery}
              selectedCategory={selectedCategory}
            />

            {/* Contact Section */}
            <FAQContact />
          </div>
        </Container>
      </div>
    </>
  );
};

export default FAQPage;