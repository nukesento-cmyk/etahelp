// src/pages/Partner/PartnerApply.jsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { MetaTags } from '../../components/seo/MetaTags';
import { Container } from '../../components/common/Container';
import { Button } from '../../components/common/Button';
import { 
  User, 
  Mail, 
  Phone, 
  Building, 
  Globe,
  FileText,
  CheckCircle,
  ArrowRight,
  Shield,
  Users,
  Award,
  Clock,
  DollarSign
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';

const PartnerApply = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    // Personal Information
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    // Business Information
    companyName: '',
    companyWebsite: '',
    companyDescription: '',
    industry: '',
    // Partner Information
    partnershipType: 'affiliate',
    estimatedMonthlyVolume: '0-10',
    referralSource: '',
    // Additional Information
    experience: '',
    goals: '',
    agreeTerms: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      // Mock API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      toast.success('Application submitted successfully!');
      navigate('/partner/dashboard');
    } catch (error) {
      toast.error('Failed to submit application');
    } finally {
      setLoading(false);
    }
  };

  const benefits = [
    { icon: <DollarSign className="w-5 h-5" />, title: 'Competitive Commission', description: 'Earn up to 20% commission on every successful referral' },
    { icon: <Users className="w-5 h-5" />, title: 'Dedicated Support', description: 'Get personalized support from our partner success team' },
    { icon: <Award className="w-5 h-5" />, title: 'Performance Bonuses', description: 'Unlock additional rewards based on performance milestones' },
    { icon: <Clock className="w-5 h-5" />, title: 'Real-time Analytics', description: 'Track your performance with detailed analytics and reports' },
  ];

  const requirements = [
    'Minimum 6 months of experience in the industry',
    'Active business registration',
    'Commitment to ethical business practices',
    'Ability to provide ongoing client support',
  ];

  return (
    <>
      <MetaTags page="partner" noIndex={true} />

      <div className="min-h-screen bg-background-primary py-12">
        <Container className="max-w-4xl">
          {/* Header */}
          <div className="text-center mb-10">
            <h1 className="text-3xl md:text-4xl font-bold gradient-text mb-3">
              Partner Application
            </h1>
            <p className="text-text-secondary text-lg">
              Join our partner network and grow your business with us
            </p>
          </div>

          <div className="glass rounded-2xl p-6 md:p-8 border border-glass-border">
            {/* Progress Steps */}
            <div className="flex items-center justify-between mb-8">
              {[1, 2, 3].map((s) => (
                <div key={s} className="flex items-center">
                  <div className={`flex items-center justify-center w-10 h-10 rounded-full text-sm font-semibold transition-colors
                    ${s <= step ? 'bg-primary-400 text-white' : 'bg-glass-border text-text-secondary'}`}>
                    {s < step ? <CheckCircle className="w-5 h-5" /> : s}
                  </div>
                  {s < 3 && (
                    <div className={`w-12 md:w-24 h-0.5 transition-colors
                      ${s < step ? 'bg-primary-400' : 'bg-glass-border'}`} />
                  )}
                </div>
              ))}
            </div>

            <form onSubmit={handleSubmit}>
              {/* Step 1: Personal Information */}
              {step === 1 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <h2 className="text-xl font-semibold text-text-primary mb-6">Personal Information</h2>
                  
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-text-primary mb-1">
                          First Name
                        </label>
                        <div className="relative">
                          <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
                          <input
                            type="text"
                            name="firstName"
                            value={formData.firstName}
                            onChange={handleChange}
                            className="w-full glass rounded-lg px-4 py-2 pl-10 text-text-primary border border-glass-border focus:border-primary-400 focus:ring-2 focus:ring-primary-400/20 transition-all outline-none"
                            required
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-text-primary mb-1">
                          Last Name
                        </label>
                        <div className="relative">
                          <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
                          <input
                            type="text"
                            name="lastName"
                            value={formData.lastName}
                            onChange={handleChange}
                            className="w-full glass rounded-lg px-4 py-2 pl-10 text-text-primary border border-glass-border focus:border-primary-400 focus:ring-2 focus:ring-primary-400/20 transition-all outline-none"
                            required
                          />
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-text-primary mb-1">
                        Email Address
                      </label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          className="w-full glass rounded-lg px-4 py-2 pl-10 text-text-primary border border-glass-border focus:border-primary-400 focus:ring-2 focus:ring-primary-400/20 transition-all outline-none"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-text-primary mb-1">
                        Phone Number
                      </label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          className="w-full glass rounded-lg px-4 py-2 pl-10 text-text-primary border border-glass-border focus:border-primary-400 focus:ring-2 focus:ring-primary-400/20 transition-all outline-none"
                          required
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-end mt-6">
                    <Button
                      type="button"
                      variant="primary"
                      onClick={() => setStep(2)}
                      icon={<ArrowRight className="w-4 h-4" />}
                      iconPosition="right"
                    >
                      Next Step
                    </Button>
                  </div>
                </motion.div>
              )}

              {/* Step 2: Business Information */}
              {step === 2 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <h2 className="text-xl font-semibold text-text-primary mb-6">Business Information</h2>
                  
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-text-primary mb-1">
                        Company Name
                      </label>
                      <div className="relative">
                        <Building className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
                        <input
                          type="text"
                          name="companyName"
                          value={formData.companyName}
                          onChange={handleChange}
                          className="w-full glass rounded-lg px-4 py-2 pl-10 text-text-primary border border-glass-border focus:border-primary-400 focus:ring-2 focus:ring-primary-400/20 transition-all outline-none"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-text-primary mb-1">
                        Company Website
                      </label>
                      <div className="relative">
                        <Globe className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-secondary" />
                        <input
                          type="url"
                          name="companyWebsite"
                          value={formData.companyWebsite}
                          onChange={handleChange}
                          className="w-full glass rounded-lg px-4 py-2 pl-10 text-text-primary border border-glass-border focus:border-primary-400 focus:ring-2 focus:ring-primary-400/20 transition-all outline-none"
                          placeholder="https://example.com"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-text-primary mb-1">
                        Industry
                      </label>
                      <select
                        name="industry"
                        value={formData.industry}
                        onChange={handleChange}
                        className="w-full glass rounded-lg px-4 py-2 text-text-primary border border-glass-border focus:border-primary-400 focus:ring-2 focus:ring-primary-400/20 transition-all outline-none"
                        required
                      >
                        <option value="">Select industry</option>
                        <option value="technology">Technology</option>
                        <option value="consulting">Consulting</option>
                        <option value="legal">Legal</option>
                        <option value="education">Education</option>
                        <option value="healthcare">Healthcare</option>
                        <option value="real_estate">Real Estate</option>
                        <option value="other">Other</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-text-primary mb-1">
                        Company Description
                      </label>
                      <textarea
                        name="companyDescription"
                        value={formData.companyDescription}
                        onChange={handleChange}
                        rows="3"
                        className="w-full glass rounded-lg px-4 py-2 text-text-primary border border-glass-border focus:border-primary-400 focus:ring-2 focus:ring-primary-400/20 transition-all outline-none resize-none"
                        placeholder="Tell us about your company and what you do..."
                      />
                    </div>
                  </div>

                  <div className="flex justify-between mt-6">
                    <Button
                      type="button"
                      variant="secondary"
                      onClick={() => setStep(1)}
                    >
                      Back
                    </Button>
                    <Button
                      type="button"
                      variant="primary"
                      onClick={() => setStep(3)}
                      icon={<ArrowRight className="w-4 h-4" />}
                      iconPosition="right"
                    >
                      Next Step
                    </Button>
                  </div>
                </motion.div>
              )}

              {/* Step 3: Partner Details & Submit */}
              {step === 3 && (
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  <h2 className="text-xl font-semibold text-text-primary mb-6">Partner Details</h2>
                  
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-text-primary mb-1">
                        Partnership Type
                      </label>
                      <select
                        name="partnershipType"
                        value={formData.partnershipType}
                        onChange={handleChange}
                        className="w-full glass rounded-lg px-4 py-2 text-text-primary border border-glass-border focus:border-primary-400 focus:ring-2 focus:ring-primary-400/20 transition-all outline-none"
                      >
                        <option value="affiliate">Affiliate Partner</option>
                        <option value="reseller">Reseller Partner</option>
                        <option value="referral">Referral Partner</option>
                        <option value="strategic">Strategic Partner</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-text-primary mb-1">
                        Estimated Monthly Volume
                      </label>
                      <select
                        name="estimatedMonthlyVolume"
                        value={formData.estimatedMonthlyVolume}
                        onChange={handleChange}
                        className="w-full glass rounded-lg px-4 py-2 text-text-primary border border-glass-border focus:border-primary-400 focus:ring-2 focus:ring-primary-400/20 transition-all outline-none"
                      >
                        <option value="0-10">0-10 applications</option>
                        <option value="11-25">11-25 applications</option>
                        <option value="26-50">26-50 applications</option>
                        <option value="51-100">51-100 applications</option>
                        <option value="100+">100+ applications</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-text-primary mb-1">
                        Experience in the Industry
                      </label>
                      <textarea
                        name="experience"
                        value={formData.experience}
                        onChange={handleChange}
                        rows="3"
                        className="w-full glass rounded-lg px-4 py-2 text-text-primary border border-glass-border focus:border-primary-400 focus:ring-2 focus:ring-primary-400/20 transition-all outline-none resize-none"
                        placeholder="Tell us about your experience in this industry..."
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-text-primary mb-1">
                        Goals for Partnership
                      </label>
                      <textarea
                        name="goals"
                        value={formData.goals}
                        onChange={handleChange}
                        rows="2"
                        className="w-full glass rounded-lg px-4 py-2 text-text-primary border border-glass-border focus:border-primary-400 focus:ring-2 focus:ring-primary-400/20 transition-all outline-none resize-none"
                        placeholder="What are your goals for this partnership?"
                      />
                    </div>

                    {/* Benefits & Requirements */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-6 p-4 rounded-xl bg-glass-background border border-glass-border">
                      <div>
                        <h4 className="text-sm font-semibold text-text-primary mb-3 flex items-center gap-2">
                          <Award className="w-4 h-4 text-primary-400" />
                          Benefits
                        </h4>
                        <ul className="space-y-2">
                          {benefits.map((benefit, index) => (
                            <li key={index} className="flex items-start gap-2 text-sm text-text-secondary">
                              <span className="text-primary-400 mt-0.5">{benefit.icon}</span>
                              <div>
                                <span className="text-text-primary">{benefit.title}</span>
                                <p className="text-xs">{benefit.description}</p>
                              </div>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <h4 className="text-sm font-semibold text-text-primary mb-3 flex items-center gap-2">
                          <Shield className="w-4 h-4 text-primary-400" />
                          Requirements
                        </h4>
                        <ul className="space-y-2">
                          {requirements.map((req, index) => (
                            <li key={index} className="flex items-start gap-2 text-sm text-text-secondary">
                              <span className="text-primary-400 mt-0.5">•</span>
                              <span>{req}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="flex items-start gap-2">
                      <input
                        type="checkbox"
                        name="agreeTerms"
                        checked={formData.agreeTerms}
                        onChange={handleChange}
                        className="mt-1 w-4 h-4 rounded border-glass-border text-primary-400 focus:ring-primary-400 focus:ring-offset-0"
                        required
                      />
                      <label className="text-sm text-text-secondary">
                        I agree to the{' '}
                        <a href="#" className="text-primary-400 hover:text-primary-300 transition-colors">
                          Partner Terms & Conditions
                        </a>{' '}
                        and confirm that all information provided is accurate.
                      </label>
                    </div>
                  </div>

                  <div className="flex justify-between mt-6">
                    <Button
                      type="button"
                      variant="secondary"
                      onClick={() => setStep(2)}
                    >
                      Back
                    </Button>
                    <Button
                      type="submit"
                      variant="primary"
                      loading={loading}
                      icon={<CheckCircle className="w-4 h-4" />}
                    >
                      Submit Application
                    </Button>
                  </div>
                </motion.div>
              )}
            </form>
          </div>
        </Container>
      </div>
    </>
  );
};

export default PartnerApply;