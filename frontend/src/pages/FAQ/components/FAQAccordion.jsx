// src/pages/FAQ/components/FAQAccordion.jsx
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp, Copy, Check, Share2 } from 'lucide-react';
import toast from 'react-hot-toast';

const FAQAccordion = ({ faqs, loading, searchQuery, selectedCategory }) => {
  const [openIndex, setOpenIndex] = useState(null);
  const [copiedIndex, setCopiedIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const copyToClipboard = (text, index) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    toast.success('Answer copied to clipboard!');
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const shareQuestion = (question) => {
    const url = window.location.href;
    const shareText = `❓ ${question}\n\nFind the answer on eTAhelp FAQ: ${url}`;
    
    if (navigator.share) {
      navigator.share({
        title: 'Kenya eTA FAQ',
        text: shareText,
        url: url,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(shareText);
      toast.success('Question copied to clipboard!');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-400 mx-auto"></div>
          <p className="text-text-secondary mt-4">Loading FAQs...</p>
        </div>
      </div>
    );
  }

  if (faqs.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-center py-12"
      >
        <div className="text-6xl mb-4">🔍</div>
        <h3 className="text-xl font-semibold text-text-primary mb-2">No results found</h3>
        <p className="text-text-secondary">
          {searchQuery 
            ? `No questions match "${searchQuery}"`
            : 'No questions in this category yet'
          }
        </p>
        <p className="text-text-secondary text-sm mt-2">
          Try adjusting your search or filter, or contact our support team.
        </p>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-3"
    >
      {faqs.map((faq, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.02 }}
          className="glass rounded-xl border border-glass-border overflow-hidden hover:border-glass-border/50 transition-all duration-300"
        >
          <button
            onClick={() => toggleFAQ(index)}
            className="w-full flex items-center justify-between p-5 text-left hover:bg-white/5 transition-colors group"
          >
            <div className="flex-1 pr-4">
              <span className="text-base font-medium text-text-primary">
                {faq.question}
              </span>
              {faq.category && (
                <span className="ml-3 text-xs px-2 py-0.5 rounded-full glass border border-glass-border text-text-secondary">
                  {faq.category}
                </span>
              )}
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  shareQuestion(faq.question);
                }}
                className="p-1.5 rounded-lg hover:bg-white/5 text-text-secondary hover:text-primary-400 transition-colors"
                aria-label="Share question"
              >
                <Share2 className="w-4 h-4" />
              </button>
              <span className="text-text-secondary">
                {openIndex === index ? (
                  <ChevronUp className="w-5 h-5" />
                ) : (
                  <ChevronDown className="w-5 h-5" />
                )}
              </span>
            </div>
          </button>

          <AnimatePresence>
            {openIndex === index && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div className="px-5 pb-5">
                  <div className="relative">
                    <div className="glass rounded-lg p-4 border border-glass-border bg-glass-background">
                      <p className="text-text-secondary leading-relaxed">
                        {faq.answer}
                      </p>
                      {faq.answerDetails && (
                        <div className="mt-3 pt-3 border-t border-glass-border">
                          <p className="text-sm text-text-secondary">
                            {faq.answerDetails}
                          </p>
                        </div>
                      )}
                    </div>
                    
                    {/* Action buttons */}
                    <div className="flex items-center gap-2 mt-3">
                      <button
                        onClick={() => copyToClipboard(faq.answer, index)}
                        className="flex items-center gap-1 text-xs text-text-secondary hover:text-primary-400 transition-colors"
                      >
                        {copiedIndex === index ? (
                          <>
                            <Check className="w-3 h-3 text-secondary-400" />
                            <span className="text-secondary-400">Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" />
                            <span>Copy answer</span>
                          </>
                        )}
                      </button>
                      <span className="w-px h-4 bg-glass-border" />
                      <button
                        onClick={() => shareQuestion(faq.question)}
                        className="flex items-center gap-1 text-xs text-text-secondary hover:text-primary-400 transition-colors"
                      >
                        <Share2 className="w-3 h-3" />
                        <span>Share</span>
                      </button>
                      <span className="w-px h-4 bg-glass-border" />
                      <a
                        href="/contact"
                        className="flex items-center gap-1 text-xs text-text-secondary hover:text-primary-400 transition-colors"
                      >
                        <span>Need more help?</span>
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      ))}

      {/* Results counter */}
      <div className="text-center text-sm text-text-secondary pt-4">
        Showing {faqs.length} {faqs.length === 1 ? 'question' : 'questions'}
        {selectedCategory !== 'all' && ` in ${selectedCategory}`}
        {searchQuery && ` matching "${searchQuery}"`}
      </div>
    </motion.div>
  );
};

export default FAQAccordion;