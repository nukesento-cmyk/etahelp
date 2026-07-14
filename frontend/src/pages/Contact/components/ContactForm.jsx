// src/pages/Contact/components/ContactForm.jsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '../../../components/common/Button';
import { Input } from '../../../components/common/Input';
import { 
  User, 
  Mail, 
  Phone, 
  MessageCircle, 
  Send,
  CheckCircle,
  AlertCircle
} from 'lucide-react';
import { useContact } from '../hooks/useContact';
import toast from 'react-hot-toast';

const ContactForm = () => {
  const { submitContactForm, loading } = useContact();
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const subjects = [
    'General Inquiry',
    'eTA Application Help',
    'Technical Support',
    'Partnership Opportunity',
    'Feedback',
    'Other',
  ];

  const validate = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid email format';
    }
    
    if (!formData.subject) {
      newErrors.subject = 'Subject is required';
    }
    
    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    } else if (formData.message.length < 10) {
      newErrors.message = 'Message must be at least 10 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validate()) {
      toast.error('Please fix the errors in the form');
      return;
    }

    try {
      const result = await submitContactForm(formData);
      if (result.success) {
        setIsSubmitted(true);
        setFormData({
          name: '',
          email: '',
          phone: '',
          subject: '',
          message: '',
        });
        toast.success('Message sent successfully!');
      }
    } catch (error) {
      toast.error('Failed to send message. Please try again.');
    }
  };

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }));
    }
  };

  if (isSubmitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass rounded-2xl p-8 border border-glass-border text-center"
      >
        <div className="w-20 h-20 rounded-full bg-secondary-400/20 flex items-center justify-center mx-auto mb-4">
          <CheckCircle className="w-12 h-12 text-secondary-400" />
        </div>
        <h3 className="text-2xl font-bold text-text-primary mb-2">Message Sent! 🎉</h3>
        <p className="text-text-secondary mb-4">
          Thank you for reaching out. We'll get back to you within 24 hours.
        </p>
        <p className="text-sm text-text-secondary">
          Check your email for a confirmation of your message.
        </p>
        <button
          onClick={() => setIsSubmitted(false)}
          className="text-primary-400 hover:text-primary-300 transition-colors text-sm mt-4"
        >
          Send another message →
        </button>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass rounded-2xl p-6 md:p-8 border border-glass-border"
    >
      <h2 className="text-xl font-bold text-text-primary mb-2">Send Us a Message</h2>
      <p className="text-text-secondary text-sm mb-6">
        Fill in the form below and we'll get back to you as soon as possible.
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Full Name"
            value={formData.name}
            onChange={(e) => handleChange('name', e.target.value)}
            placeholder="Enter your name"
            icon={<User className="w-5 h-5" />}
            error={errors.name}
            required
          />
          
          <Input
            label="Email Address"
            type="email"
            value={formData.email}
            onChange={(e) => handleChange('email', e.target.value)}
            placeholder="you@example.com"
            icon={<Mail className="w-5 h-5" />}
            error={errors.email}
            required
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Phone Number"
            type="tel"
            value={formData.phone}
            onChange={(e) => handleChange('phone', e.target.value)}
            placeholder="+254 700 000 000"
            icon={<Phone className="w-5 h-5" />}
            hint="Include country code"
          />

          <div className="space-y-1.5">
            <label className="block text-sm font-medium text-text-secondary">
              Subject <span className="text-red-500">*</span>
            </label>
            <select
              value={formData.subject}
              onChange={(e) => handleChange('subject', e.target.value)}
              className="w-full bg-glass-background border border-glass-border rounded-lg px-4 py-3 text-text-primary focus:border-accent-300 focus:ring-2 focus:ring-accent-300/20 transition-all outline-none"
            >
              <option value="">Select a subject</option>
              {subjects.map((subject) => (
                <option key={subject} value={subject}>{subject}</option>
              ))}
            </select>
            {errors.subject && <p className="text-sm text-red-500">{errors.subject}</p>}
          </div>
        </div>

        <div className="space-y-1.5">
          <label className="block text-sm font-medium text-text-secondary">
            Message <span className="text-red-500">*</span>
          </label>
          <textarea
            value={formData.message}
            onChange={(e) => handleChange('message', e.target.value)}
            placeholder="Describe your inquiry or issue in detail..."
            rows={5}
            className={`
              w-full bg-glass-background border rounded-lg px-4 py-3
              text-text-primary placeholder-text-secondary
              focus:outline-none focus:ring-2 transition-all duration-300
              ${errors.message ? 'border-red-500 focus:border-red-500 focus:ring-red-500/20' : 'border-glass-border focus:border-accent-300 focus:ring-accent-300/20'}
            `}
          />
          {errors.message && <p className="text-sm text-red-500">{errors.message}</p>}
          <p className="text-xs text-text-secondary text-right">
            {formData.message.length} characters (min 10)
          </p>
        </div>

        <Button
          type="submit"
          variant="primary"
          size="lg"
          fullWidth
          loading={loading}
          icon={<Send className="w-5 h-5" />}
          className="py-3"
        >
          Send Message
        </Button>
      </form>

      <div className="mt-6 pt-6 border-t border-glass-border">
        <div className="flex items-center gap-2 text-xs text-text-secondary">
          <AlertCircle className="w-4 h-4 text-accent-300" />
          <p>We typically respond within 24 hours during business days.</p>
        </div>
      </div>
    </motion.div>
  );
};

export default ContactForm;