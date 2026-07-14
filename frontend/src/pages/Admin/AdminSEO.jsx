// src/pages/Admin/AdminSEO.jsx
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MetaTags } from '../../components/seo/MetaTags';
import { Container } from '../../components/common/Container';
import { Button } from '../../components/common/Button';
import { Input } from '../../components/common/Input';
import AdminRichTextEditor from './components/AdminRichTextEditor';
import { 
  IconSave, 
  IconRefresh, 
  IconCheckCircle,
  IconAlertCircle,
  IconLoader,
  IconEye,
  IconEyeOff,
  IconPlus,
  IconX,
  IconTrash,
  IconEdit,
  IconChevronDown,
  IconChevronUp,
  IconSearch,
  IconGlobe,
  IconFacebook,
  IconTwitter,
  IconInstagram,
  IconYoutube,
  IconLink,
  IconFileText,
  IconUsers,
  IconSettings,
  IconShield,
  IconMail,
  IconShare
} from '../../components/icons';
import toast from 'react-hot-toast';

const AdminSEO = () => {
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [activeTab, setActiveTab] = useState('general');
  const [expandedSections, setExpandedSections] = useState({
    general: true,
    geo: true,
    aeo: true,
    social: true,
    advanced: true
  });

  const [settings, setSettings] = useState({
    // General SEO
    metaTitle: 'eTAhelp Kenya - Apply for Kenya eTA Online',
    metaDescription: 'Apply for your Kenya eTA online with eTAhelp. Fast processing, secure payments, and dedicated support for your travel needs.',
    metaKeywords: 'Kenya eTA, Kenya visa, eTA application, travel to Kenya, eTAhelp',
    siteName: 'eTAhelp Kenya',
    siteUrl: 'https://etahelp.co.ke',
    robots: 'index, follow',
    sitemap: '/sitemap.xml',
    
    // GEO (Generative Engine Optimization)
    aiSummary: 'eTAhelp provides fast, secure, and reliable Kenya eTA application services with processing in 24-72 hours.',
    aiPrompts: 'Apply for Kenya eTA online with eTAhelp. Fast processing, secure payments, and dedicated support for your travel needs.',
    aiBenefits: [
      'Fast processing - Get your eTA in as little as 24 hours',
      'Secure payment - Stripe and M-Pesa integration',
      'Expert support - 24/7 customer service',
      '100% digital - No paperwork required'
    ],
    
    // AEO (Answer Engine Optimization)
    faqQuestions: [
      { question: 'What is a Kenya eTA?', answer: 'The Kenya eTA is an Electronic Travel Authorization required for international visitors to Kenya.' },
      { question: 'How long does it take to get a Kenya eTA?', answer: 'Processing typically takes 24-72 hours with expedited options available for urgent travel.' },
      { question: 'How much does a Kenya eTA cost?', answer: 'Prices range from $29 for standard service to $129 for expedited processing.' }
    ],
    voiceQueries: {
      'What is the Kenya eTA?': { answer: 'The Kenya eTA is an Electronic Travel Authorization required for international visitors to Kenya.' },
      'How do I apply for a Kenya eTA?': { answer: 'Apply online through the official eTA portal or through authorized partners like eTAhelp.' },
      'How much does a Kenya eTA cost?': { answer: 'The official government fee is $30, with additional service fees from $29 to $129.' }
    },
    peopleAlsoAsk: [
      { question: 'What is the difference between Kenya eTA and Kenya visa?', answer: 'The Kenya eTA is an electronic authorization for short visits (up to 90 days) while a visa is required for longer stays.' },
      { question: 'Can I get Kenya eTA on arrival?', answer: 'No, you must obtain the Kenya eTA before departure. Application should be completed at least 24-72 hours before travel.' }
    ],
    featuredSnippets: [
      { query: 'How to get Kenya eTA', answer: 'Apply online through eTAhelp in 4 simple steps: Complete application, upload documents, make payment, receive eTA via email.' }
    ],
    
    // Social Media
    ogTitle: 'eTAhelp Kenya - Apply for Kenya eTA Online',
    ogDescription: 'Apply for your Kenya eTA online with eTAhelp. Fast processing, secure payments, and dedicated support.',
    ogImage: '/og-image.jpg',
    twitterCard: 'summary_large_image',
    facebookAppId: '',
    twitterUsername: '@etahelp',
    
    // Advanced SEO
    canonicalUrl: '',
    noIndex: false,
    noFollow: false,
    customHeadScripts: '',
    customBodyScripts: '',
  });

  const [errors, setErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState('');
  const [newBenefit, setNewBenefit] = useState('');
  const [newFaq, setNewFaq] = useState({ question: '', answer: '' });
  const [newVoiceQuery, setNewVoiceQuery] = useState({ query: '', answer: '' });
  const [newPaa, setNewPaa] = useState({ question: '', answer: '' });
  const [newSnippet, setNewSnippet] = useState({ query: '', answer: '' });

  // Load settings
  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    setLoading(true);
    try {
      // Simulate loading from API
      await new Promise(resolve => setTimeout(resolve, 1000));
      // In production: const response = await adminService.getSEO();
      // setSettings(response.data);
    } catch (error) {
      console.error('Failed to load SEO settings:', error);
      toast.error('Failed to load SEO settings');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (field, value) => {
    setSettings(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
    setSuccessMessage('');
  };

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const validateSettings = () => {
    const newErrors = {};
    
    if (!settings.metaTitle?.trim()) {
      newErrors.metaTitle = 'Meta title is required';
    }
    if (!settings.metaDescription?.trim()) {
      newErrors.metaDescription = 'Meta description is required';
    }
    if (!settings.siteUrl?.trim()) {
      newErrors.siteUrl = 'Site URL is required';
    } else if (!/^https?:\/\/.+\..+/.test(settings.siteUrl)) {
      newErrors.siteUrl = 'Invalid URL format';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = async () => {
    if (!validateSettings()) {
      toast.error('Please fix the errors in the form');
      return;
    }

    setSaving(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      // In production: await adminService.updateSEO(settings);
      setSuccessMessage('SEO settings saved successfully!');
      toast.success('SEO settings saved successfully!');
    } catch (error) {
      console.error('Failed to save SEO settings:', error);
      toast.error('Failed to save SEO settings');
    } finally {
      setSaving(false);
    }
  };

  const addBenefit = () => {
    if (newBenefit.trim()) {
      setSettings(prev => ({
        ...prev,
        aiBenefits: [...(prev.aiBenefits || []), newBenefit.trim()]
      }));
      setNewBenefit('');
    }
  };

  const removeBenefit = (index) => {
    setSettings(prev => ({
      ...prev,
      aiBenefits: prev.aiBenefits.filter((_, i) => i !== index)
    }));
  };

  const addFaq = () => {
    if (newFaq.question.trim() && newFaq.answer.trim()) {
      setSettings(prev => ({
        ...prev,
        faqQuestions: [...(prev.faqQuestions || []), newFaq]
      }));
      setNewFaq({ question: '', answer: '' });
    }
  };

  const removeFaq = (index) => {
    setSettings(prev => ({
      ...prev,
      faqQuestions: prev.faqQuestions.filter((_, i) => i !== index)
    }));
  };

  const addVoiceQuery = () => {
    if (newVoiceQuery.query.trim() && newVoiceQuery.answer.trim()) {
      setSettings(prev => ({
        ...prev,
        voiceQueries: {
          ...prev.voiceQueries,
          [newVoiceQuery.query.trim()]: { answer: newVoiceQuery.answer.trim() }
        }
      }));
      setNewVoiceQuery({ query: '', answer: '' });
    }
  };

  const removeVoiceQuery = (query) => {
    setSettings(prev => {
      const { [query]: removed, ...rest } = prev.voiceQueries;
      return { ...prev, voiceQueries: rest };
    });
  };

  const addPaa = () => {
    if (newPaa.question.trim() && newPaa.answer.trim()) {
      setSettings(prev => ({
        ...prev,
        peopleAlsoAsk: [...(prev.peopleAlsoAsk || []), newPaa]
      }));
      setNewPaa({ question: '', answer: '' });
    }
  };

  const removePaa = (index) => {
    setSettings(prev => ({
      ...prev,
      peopleAlsoAsk: prev.peopleAlsoAsk.filter((_, i) => i !== index)
    }));
  };

  const addSnippet = () => {
    if (newSnippet.query.trim() && newSnippet.answer.trim()) {
      setSettings(prev => ({
        ...prev,
        featuredSnippets: [...(prev.featuredSnippets || []), newSnippet]
      }));
      setNewSnippet({ query: '', answer: '' });
    }
  };

  const removeSnippet = (index) => {
    setSettings(prev => ({
      ...prev,
      featuredSnippets: prev.featuredSnippets.filter((_, i) => i !== index)
    }));
  };

  const tabs = [
    { id: 'general', label: 'General SEO', icon: <IconGlobe className="w-4 h-4" /> },
    { id: 'geo', label: 'GEO (AI Search)', icon: <IconUsers className="w-4 h-4" /> },
    { id: 'aeo', label: 'AEO (Voice/Answer)', icon: <IconFileText className="w-4 h-4" /> },
    { id: 'social', label: 'Social Media', icon: <IconShare className="w-4 h-4" /> },
    { id: 'advanced', label: 'Advanced', icon: <IconSettings className="w-4 h-4" /> }
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <IconLoader className="w-12 h-12 animate-spin text-primary-400 mx-auto" />
          <p className="text-text-secondary mt-4">Loading SEO settings...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <MetaTags page="admin" noIndex={true} />

      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-text-primary">SEO & AEO Settings</h1>
            <p className="text-text-secondary text-sm">Manage your SEO, Generative Engine, and Answer Engine Optimization settings</p>
          </div>
          <div className="flex items-center gap-3">
            <Button
              variant="secondary"
              size="sm"
              onClick={loadSettings}
              icon={<IconRefresh className="w-4 h-4" />}
            >
              Reset
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={handleSave}
              loading={saving}
              icon={<IconSave className="w-4 h-4" />}
            >
              Save Changes
            </Button>
          </div>
        </div>

        {/* Success Message */}
        {successMessage && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-secondary-400/10 border border-secondary-400/20 text-secondary-400 rounded-lg p-4 flex items-center gap-2"
          >
            <IconCheckCircle className="w-5 h-5" />
            <span>{successMessage}</span>
          </motion.div>
        )}

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-glass-border pb-4">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`
                flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium
                transition-all duration-300
                ${activeTab === tab.id
                  ? 'glass border-primary-400/50 text-primary-400 shadow-glow-gold'
                  : 'text-text-secondary hover:text-text-primary hover:bg-white/5'
                }
              `}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            {activeTab === 'general' && (
              <div className="space-y-6">
                {/* General SEO Section */}
                <div className="glass rounded-xl border border-glass-border overflow-hidden">
                  <button
                    onClick={() => toggleSection('general')}
                    className="w-full flex items-center justify-between p-4 hover:bg-white/5 transition-colors"
                  >
                    <div className="flex items-center gap-2">
                      <IconGlobe className="w-5 h-5 text-primary-400" />
                      <h3 className="text-lg font-semibold text-text-primary">General SEO Settings</h3>
                    </div>
                    {expandedSections.general ? (
                      <IconChevronUp className="w-5 h-5 text-text-secondary" />
                    ) : (
                      <IconChevronDown className="w-5 h-5 text-text-secondary" />
                    )}
                  </button>

                  {expandedSections.general && (
                    <div className="p-4 pt-0 space-y-4">
                      <Input
                        label="Meta Title"
                        value={settings.metaTitle || ''}
                        onChange={(e) => handleChange('metaTitle', e.target.value)}
                        placeholder="Enter meta title (max 60 characters)"
                        error={errors.metaTitle}
                        maxLength={60}
                        hint="Recommended length: 50-60 characters"
                        required
                      />

                      <div className="space-y-1.5">
                        <label className="block text-sm font-medium text-text-secondary">
                          Meta Description <span className="text-red-500">*</span>
                        </label>
                        <textarea
                          value={settings.metaDescription || ''}
                          onChange={(e) => handleChange('metaDescription', e.target.value)}
                          placeholder="Enter meta description (max 160 characters)"
                          rows={3}
                          maxLength={160}
                          className={`
                            w-full bg-glass-background border rounded-lg px-4 py-3
                            text-text-primary placeholder-text-secondary
                            focus:outline-none focus:ring-2 transition-all duration-300
                            ${errors.metaDescription ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20' : 'border-glass-border focus:border-primary-400 focus:ring-primary-400/20'}
                          `}
                        />
                        {errors.metaDescription && <p className="text-sm text-red-500">{errors.metaDescription}</p>}
                        <p className="text-xs text-text-secondary text-right">
                          {settings.metaDescription?.length || 0}/160 characters
                        </p>
                      </div>

                      <Input
                        label="Meta Keywords"
                        value={settings.metaKeywords || ''}
                        onChange={(e) => handleChange('metaKeywords', e.target.value)}
                        placeholder="keyword1, keyword2, keyword3"
                        hint="Comma-separated keywords"
                      />

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Input
                          label="Site Name"
                          value={settings.siteName || ''}
                          onChange={(e) => handleChange('siteName', e.target.value)}
                          placeholder="Enter site name"
                        />
                        <Input
                          label="Site URL"
                          value={settings.siteUrl || ''}
                          onChange={(e) => handleChange('siteUrl', e.target.value)}
                          placeholder="https://example.com"
                          error={errors.siteUrl}
                          required
                        />
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Input
                          label="Robots"
                          value={settings.robots || ''}
                          onChange={(e) => handleChange('robots', e.target.value)}
                          placeholder="index, follow"
                          hint="Default: index, follow"
                        />
                        <Input
                          label="Sitemap"
                          value={settings.sitemap || ''}
                          onChange={(e) => handleChange('sitemap', e.target.value)}
                          placeholder="/sitemap.xml"
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* Preview Section */}
                <div className="glass rounded-xl p-4 border border-glass-border bg-primary-400/5">
                  <h4 className="text-sm font-semibold text-text-primary mb-3">Search Result Preview</h4>
                  <div className="space-y-1">
                    <p className="text-lg text-primary-400 hover:underline cursor-pointer">
                      {settings.metaTitle || 'Meta Title'}
                    </p>
                    <p className="text-sm text-text-secondary">
                      {settings.siteUrl || 'https://example.com'}
                    </p>
                    <p className="text-sm text-text-light">
                      {settings.metaDescription || 'Meta description will appear here...'}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'geo' && (
              <div className="space-y-6">
                {/* GEO Section */}
                <div className="glass rounded-xl border border-glass-border overflow-hidden">
                  <button
                    onClick={() => toggleSection('geo')}
                    className="w-full flex items-center justify-between p-4 hover:bg-white/5 transition-colors"
                  >
                    <div className="flex items-center gap-2">
                      <IconUsers className="w-5 h-5 text-accent-300" />
                      <h3 className="text-lg font-semibold text-text-primary">Generative Engine Optimization (GEO)</h3>
                    </div>
                    {expandedSections.geo ? (
                      <IconChevronUp className="w-5 h-5 text-text-secondary" />
                    ) : (
                      <IconChevronDown className="w-5 h-5 text-text-secondary" />
                    )}
                  </button>

                  {expandedSections.geo && (
                    <div className="p-4 pt-0 space-y-4">
                      <div className="glass rounded-lg p-4 border border-glass-border bg-accent-300/5">
                        <p className="text-sm text-text-secondary flex items-start gap-2">
                          <IconAlertCircle className="w-5 h-5 text-accent-300 shrink-0 mt-0.5" />
                          <span>GEO optimizes your content for AI search engines like ChatGPT, Perplexity, and Bard.</span>
                        </p>
                      </div>

                      <div className="space-y-1.5">
                        <label className="block text-sm font-medium text-text-secondary">
                          AI Summary
                        </label>
                        <textarea
                          value={settings.aiSummary || ''}
                          onChange={(e) => handleChange('aiSummary', e.target.value)}
                          placeholder="Brief summary for AI crawlers"
                          rows={3}
                          className="w-full bg-glass-background border border-glass-border rounded-lg px-4 py-3 text-text-primary placeholder-text-secondary focus:border-primary-400 focus:ring-2 focus:ring-primary-400/20 transition-all outline-none"
                        />
                        <p className="text-xs text-text-secondary">This summary will be used by AI crawlers to understand your content</p>
                      </div>

                      <div className="space-y-1.5">
                        <label className="block text-sm font-medium text-text-secondary">
                          AI Prompts
                        </label>
                        <textarea
                          value={settings.aiPrompts || ''}
                          onChange={(e) => handleChange('aiPrompts', e.target.value)}
                          placeholder="Custom prompts for AI interaction"
                          rows={3}
                          className="w-full bg-glass-background border border-glass-border rounded-lg px-4 py-3 text-text-primary placeholder-text-secondary focus:border-primary-400 focus:ring-2 focus:ring-primary-400/20 transition-all outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-text-secondary mb-2">
                          AI Benefits
                        </label>
                        <div className="space-y-2">
                          {settings.aiBenefits?.map((benefit, index) => (
                            <div key={index} className="flex items-center gap-2">
                              <span className="flex-1 glass rounded-lg px-4 py-2 text-sm text-text-primary border border-glass-border">
                                {benefit}
                              </span>
                              <button
                                onClick={() => removeBenefit(index)}
                                className="p-2 rounded-lg hover:bg-red-500/10 text-text-secondary hover:text-red-400 transition-colors"
                              >
                                <IconTrash className="w-4 h-4" />
                              </button>
                            </div>
                          ))}
                          <div className="flex items-center gap-2">
                            <input
                              type="text"
                              value={newBenefit}
                              onChange={(e) => setNewBenefit(e.target.value)}
                              placeholder="Add a benefit statement"
                              className="flex-1 bg-glass-background border border-glass-border rounded-lg px-4 py-2 text-text-primary placeholder-text-secondary focus:border-primary-400 focus:ring-2 focus:ring-primary-400/20 transition-all outline-none"
                              onKeyPress={(e) => e.key === 'Enter' && addBenefit()}
                            />
                            <button
                              onClick={addBenefit}
                              className="p-2 rounded-lg glass hover:bg-white/5 transition-colors"
                            >
                              <IconPlus className="w-4 h-4 text-text-primary" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {activeTab === 'aeo' && (
              <div className="space-y-6">
                {/* AEO Section */}
                <div className="glass rounded-xl border border-glass-border overflow-hidden">
                  <button
                    onClick={() => toggleSection('aeo')}
                    className="w-full flex items-center justify-between p-4 hover:bg-white/5 transition-colors"
                  >
                    <div className="flex items-center gap-2">
                      <IconFileText className="w-5 h-5 text-secondary-400" />
                      <h3 className="text-lg font-semibold text-text-primary">Answer Engine Optimization (AEO)</h3>
                    </div>
                    {expandedSections.aeo ? (
                      <IconChevronUp className="w-5 h-5 text-text-secondary" />
                    ) : (
                      <IconChevronDown className="w-5 h-5 text-text-secondary" />
                    )}
                  </button>

                  {expandedSections.aeo && (
                    <div className="p-4 pt-0 space-y-6">
                      <div className="glass rounded-lg p-4 border border-glass-border bg-secondary-400/5">
                        <p className="text-sm text-text-secondary flex items-start gap-2">
                          <IconAlertCircle className="w-5 h-5 text-secondary-400 shrink-0 mt-0.5" />
                          <span>AEO optimizes your content for voice search, featured snippets, and direct answers.</span>
                        </p>
                      </div>

                      {/* FAQ Questions */}
                      <div>
                        <label className="block text-sm font-medium text-text-primary mb-2">
                          FAQ Questions
                        </label>
                        <div className="space-y-3">
                          {settings.faqQuestions?.map((faq, index) => (
                            <div key={index} className="glass rounded-lg p-3 border border-glass-border">
                              <div className="flex items-start justify-between gap-2">
                                <div className="flex-1">
                                  <p className="text-sm font-medium text-text-primary">{faq.question}</p>
                                  <p className="text-sm text-text-secondary">{faq.answer}</p>
                                </div>
                                <button
                                  onClick={() => removeFaq(index)}
                                  className="p-1.5 rounded-lg hover:bg-red-500/10 text-text-secondary hover:text-red-400 transition-colors"
                                >
                                  <IconTrash className="w-4 h-4" />
                                </button>
                              </div>
                            </div>
                          ))}
                          <div className="glass rounded-lg p-3 border border-glass-border border-dashed">
                            <Input
                              label="Question"
                              value={newFaq.question}
                              onChange={(e) => setNewFaq({ ...newFaq, question: e.target.value })}
                              placeholder="Enter FAQ question"
                            />
                            <div className="mt-2">
                              <label className="block text-sm font-medium text-text-secondary mb-1.5">Answer</label>
                              <textarea
                                value={newFaq.answer}
                                onChange={(e) => setNewFaq({ ...newFaq, answer: e.target.value })}
                                placeholder="Enter FAQ answer"
                                rows={2}
                                className="w-full bg-glass-background border border-glass-border rounded-lg px-4 py-2 text-text-primary placeholder-text-secondary focus:border-primary-400 focus:ring-2 focus:ring-primary-400/20 transition-all outline-none"
                              />
                            </div>
                            <button
                              onClick={addFaq}
                              className="mt-2 text-sm text-primary-400 hover:text-primary-300 transition-colors"
                            >
                              + Add FAQ
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* Voice Search Queries */}
                      <div>
                        <label className="block text-sm font-medium text-text-primary mb-2">
                          Voice Search Queries
                        </label>
                        <div className="space-y-3">
                          {Object.entries(settings.voiceQueries || {}).map(([query, data]) => (
                            <div key={query} className="glass rounded-lg p-3 border border-glass-border">
                              <div className="flex items-start justify-between gap-2">
                                <div className="flex-1">
                                  <p className="text-sm font-medium text-text-primary">{query}</p>
                                  <p className="text-sm text-text-secondary">{data.answer}</p>
                                </div>
                                <button
                                  onClick={() => removeVoiceQuery(query)}
                                  className="p-1.5 rounded-lg hover:bg-red-500/10 text-text-secondary hover:text-red-400 transition-colors"
                                >
                                  <IconTrash className="w-4 h-4" />
                                </button>
                              </div>
                            </div>
                          ))}
                          <div className="glass rounded-lg p-3 border border-glass-border border-dashed">
                            <Input
                              label="Voice Query"
                              value={newVoiceQuery.query}
                              onChange={(e) => setNewVoiceQuery({ ...newVoiceQuery, query: e.target.value })}
                              placeholder="Enter natural language question"
                            />
                            <div className="mt-2">
                              <label className="block text-sm font-medium text-text-secondary mb-1.5">Answer</label>
                              <textarea
                                value={newVoiceQuery.answer}
                                onChange={(e) => setNewVoiceQuery({ ...newVoiceQuery, answer: e.target.value })}
                                placeholder="Enter voice search answer"
                                rows={2}
                                className="w-full bg-glass-background border border-glass-border rounded-lg px-4 py-2 text-text-primary placeholder-text-secondary focus:border-primary-400 focus:ring-2 focus:ring-primary-400/20 transition-all outline-none"
                              />
                            </div>
                            <button
                              onClick={addVoiceQuery}
                              className="mt-2 text-sm text-primary-400 hover:text-primary-300 transition-colors"
                            >
                              + Add Voice Query
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* People Also Ask */}
                      <div>
                        <label className="block text-sm font-medium text-text-primary mb-2">
                          People Also Ask
                        </label>
                        <div className="space-y-3">
                          {settings.peopleAlsoAsk?.map((paa, index) => (
                            <div key={index} className="glass rounded-lg p-3 border border-glass-border">
                              <div className="flex items-start justify-between gap-2">
                                <div className="flex-1">
                                  <p className="text-sm font-medium text-text-primary">{paa.question}</p>
                                  <p className="text-sm text-text-secondary">{paa.answer}</p>
                                </div>
                                <button
                                  onClick={() => removePaa(index)}
                                  className="p-1.5 rounded-lg hover:bg-red-500/10 text-text-secondary hover:text-red-400 transition-colors"
                                >
                                  <IconTrash className="w-4 h-4" />
                                </button>
                              </div>
                            </div>
                          ))}
                          <div className="glass rounded-lg p-3 border border-glass-border border-dashed">
                            <Input
                              label="Question"
                              value={newPaa.question}
                              onChange={(e) => setNewPaa({ ...newPaa, question: e.target.value })}
                              placeholder="Enter PAA question"
                            />
                            <div className="mt-2">
                              <label className="block text-sm font-medium text-text-secondary mb-1.5">Answer</label>
                              <textarea
                                value={newPaa.answer}
                                onChange={(e) => setNewPaa({ ...newPaa, answer: e.target.value })}
                                placeholder="Enter PAA answer"
                                rows={2}
                                className="w-full bg-glass-background border border-glass-border rounded-lg px-4 py-2 text-text-primary placeholder-text-secondary focus:border-primary-400 focus:ring-2 focus:ring-primary-400/20 transition-all outline-none"
                              />
                            </div>
                            <button
                              onClick={addPaa}
                              className="mt-2 text-sm text-primary-400 hover:text-primary-300 transition-colors"
                            >
                              + Add PAA
                            </button>
                          </div>
                        </div>
                      </div>

                      {/* Featured Snippets */}
                      <div>
                        <label className="block text-sm font-medium text-text-primary mb-2">
                          Featured Snippets
                        </label>
                        <div className="space-y-3">
                          {settings.featuredSnippets?.map((snippet, index) => (
                            <div key={index} className="glass rounded-lg p-3 border border-glass-border">
                              <div className="flex items-start justify-between gap-2">
                                <div className="flex-1">
                                  <p className="text-sm font-medium text-text-primary">{snippet.query}</p>
                                  <p className="text-sm text-text-secondary">{snippet.answer}</p>
                                </div>
                                <button
                                  onClick={() => removeSnippet(index)}
                                  className="p-1.5 rounded-lg hover:bg-red-500/10 text-text-secondary hover:text-red-400 transition-colors"
                                >
                                  <IconTrash className="w-4 h-4" />
                                </button>
                              </div>
                            </div>
                          ))}
                          <div className="glass rounded-lg p-3 border border-glass-border border-dashed">
                            <Input
                              label="Query"
                              value={newSnippet.query}
                              onChange={(e) => setNewSnippet({ ...newSnippet, query: e.target.value })}
                              placeholder="Enter target query"
                            />
                            <div className="mt-2">
                              <label className="block text-sm font-medium text-text-secondary mb-1.5">Answer</label>
                              <textarea
                                value={newSnippet.answer}
                                onChange={(e) => setNewSnippet({ ...newSnippet, answer: e.target.value })}
                                placeholder="Enter direct answer"
                                rows={2}
                                className="w-full bg-glass-background border border-glass-border rounded-lg px-4 py-2 text-text-primary placeholder-text-secondary focus:border-primary-400 focus:ring-2 focus:ring-primary-400/20 transition-all outline-none"
                              />
                            </div>
                            <button
                              onClick={addSnippet}
                              className="mt-2 text-sm text-primary-400 hover:text-primary-300 transition-colors"
                            >
                              + Add Featured Snippet
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {activeTab === 'social' && (
              <div className="space-y-6">
                <div className="glass rounded-xl border border-glass-border overflow-hidden">
                  <button
                    onClick={() => toggleSection('social')}
                    className="w-full flex items-center justify-between p-4 hover:bg-white/5 transition-colors"
                  >
                    <div className="flex items-center gap-2">
                      <IconGlobe className="w-5 h-5 text-primary-400" />
                      <h3 className="text-lg font-semibold text-text-primary">Social Media & Open Graph</h3>
                    </div>
                    {expandedSections.social ? (
                      <IconChevronUp className="w-5 h-5 text-text-secondary" />
                    ) : (
                      <IconChevronDown className="w-5 h-5 text-text-secondary" />
                    )}
                  </button>

                  {expandedSections.social && (
                    <div className="p-4 pt-0 space-y-4">
                      <Input
                        label="Open Graph Title"
                        value={settings.ogTitle || ''}
                        onChange={(e) => handleChange('ogTitle', e.target.value)}
                        placeholder="Title for social sharing"
                        hint="Recommended: Same as meta title"
                      />

                      <div className="space-y-1.5">
                        <label className="block text-sm font-medium text-text-secondary">
                          Open Graph Description
                        </label>
                        <textarea
                          value={settings.ogDescription || ''}
                          onChange={(e) => handleChange('ogDescription', e.target.value)}
                          placeholder="Description for social sharing"
                          rows={2}
                          className="w-full bg-glass-background border border-glass-border rounded-lg px-4 py-3 text-text-primary placeholder-text-secondary focus:border-primary-400 focus:ring-2 focus:ring-primary-400/20 transition-all outline-none"
                        />
                      </div>

                      <Input
                        label="Open Graph Image URL"
                        value={settings.ogImage || ''}
                        onChange={(e) => handleChange('ogImage', e.target.value)}
                        placeholder="/og-image.jpg"
                        hint="Recommended size: 1200x630px"
                      />

                      <Input
                        label="Twitter Card Type"
                        value={settings.twitterCard || ''}
                        onChange={(e) => handleChange('twitterCard', e.target.value)}
                        placeholder="summary_large_image"
                        hint="Options: summary, summary_large_image, app, player"
                      />

                      <Input
                        label="Twitter Username"
                        value={settings.twitterUsername || ''}
                        onChange={(e) => handleChange('twitterUsername', e.target.value)}
                        placeholder="@etahelp"
                      />

                      <Input
                        label="Facebook App ID"
                        value={settings.facebookAppId || ''}
                        onChange={(e) => handleChange('facebookAppId', e.target.value)}
                        placeholder="Your Facebook App ID"
                      />
                    </div>
                  )}
                </div>
              </div>
            )}

            {activeTab === 'advanced' && (
              <div className="space-y-6">
                <div className="glass rounded-xl border border-glass-border overflow-hidden">
                  <button
                    onClick={() => toggleSection('advanced')}
                    className="w-full flex items-center justify-between p-4 hover:bg-white/5 transition-colors"
                  >
                    <div className="flex items-center gap-2">
                      <IconSettings className="w-5 h-5 text-primary-400" />
                      <h3 className="text-lg font-semibold text-text-primary">Advanced SEO Settings</h3>
                    </div>
                    {expandedSections.advanced ? (
                      <IconChevronUp className="w-5 h-5 text-text-secondary" />
                    ) : (
                      <IconChevronDown className="w-5 h-5 text-text-secondary" />
                    )}
                  </button>

                  {expandedSections.advanced && (
                    <div className="p-4 pt-0 space-y-4">
                      <Input
                        label="Canonical URL"
                        value={settings.canonicalUrl || ''}
                        onChange={(e) => handleChange('canonicalUrl', e.target.value)}
                        placeholder="https://example.com/canonical-url"
                        hint="Leave blank to auto-generate"
                      />

                      <div className="flex flex-wrap items-center gap-6">
                        <label className="flex items-center gap-2 text-sm text-text-secondary">
                          <input
                            type="checkbox"
                            checked={settings.noIndex || false}
                            onChange={(e) => handleChange('noIndex', e.target.checked)}
                            className="rounded border-glass-border bg-glass-background"
                          />
                          No Index
                        </label>
                        <label className="flex items-center gap-2 text-sm text-text-secondary">
                          <input
                            type="checkbox"
                            checked={settings.noFollow || false}
                            onChange={(e) => handleChange('noFollow', e.target.checked)}
                            className="rounded border-glass-border bg-glass-background"
                          />
                          No Follow
                        </label>
                      </div>

                      <div className="space-y-1.5">
                        <label className="block text-sm font-medium text-text-secondary">
                          Custom Head Scripts
                        </label>
                        <textarea
                          value={settings.customHeadScripts || ''}
                          onChange={(e) => handleChange('customHeadScripts', e.target.value)}
                          placeholder="<!-- Custom head scripts (analytics, tracking, etc.) -->"
                          rows={4}
                          className="w-full bg-glass-background border border-glass-border rounded-lg px-4 py-3 text-text-primary placeholder-text-secondary focus:border-primary-400 focus:ring-2 focus:ring-primary-400/20 transition-all outline-none font-mono text-sm"
                        />
                      </div>

                      <div className="space-y-1.5">
                        <label className="block text-sm font-medium text-text-secondary">
                          Custom Body Scripts
                        </label>
                        <textarea
                          value={settings.customBodyScripts || ''}
                          onChange={(e) => handleChange('customBodyScripts', e.target.value)}
                          placeholder="<!-- Custom body scripts -->"
                          rows={4}
                          className="w-full bg-glass-background border border-glass-border rounded-lg px-4 py-3 text-text-primary placeholder-text-secondary focus:border-primary-400 focus:ring-2 focus:ring-primary-400/20 transition-all outline-none font-mono text-sm"
                        />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Security Notice */}
        <div className="glass rounded-xl p-4 border border-glass-border bg-yellow-400/5">
          <div className="flex items-start gap-3">
            <IconShield className="w-5 h-5 text-yellow-400 shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-text-primary">SEO Best Practices</p>
              <p className="text-sm text-text-secondary">
                Keep meta titles under 60 characters and descriptions under 160 characters for optimal search engine display.
                Add FAQ schema for better voice search visibility.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AdminSEO;