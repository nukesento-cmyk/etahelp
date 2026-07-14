// src/pages/Application/steps/Step2_Personal.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { Input } from '../../../components/common/Input';
import { User, Mail, Phone, Calendar, Flag, Globe } from 'lucide-react';

const Step2_Personal = ({ formData, updateFormData, errors }) => {
  const countries = [
    'United States', 'United Kingdom', 'Canada', 'Australia', 'Germany',
    'France', 'Italy', 'Spain', 'Netherlands', 'Sweden', 'Norway',
    'Denmark', 'Finland', 'Ireland', 'New Zealand', 'South Africa',
    'Kenya', 'Nigeria', 'Ghana', 'Egypt', 'Morocco', 'India',
    'China', 'Japan', 'South Korea', 'Singapore', 'Malaysia',
    'Brazil', 'Argentina', 'Mexico', 'Chile', 'Colombia',
  ];

  const genders = ['Male', 'Female', 'Non-binary', 'Prefer not to say'];

  const handleChange = (field, value) => {
    updateFormData({ [field]: value });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      <div className="text-center mb-6">
        <h2 className="text-xl font-bold text-text-primary">Personal Information</h2>
        <p className="text-text-secondary text-sm">
          Please provide your personal details as they appear on your passport
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* First Name */}
        <Input
          label="First Name"
          value={formData.firstName || ''}
          onChange={(e) => handleChange('firstName', e.target.value)}
          placeholder="Enter your first name"
          error={errors.firstName}
          icon={<User className="w-5 h-5" />}
          required
        />

        {/* Last Name */}
        <Input
          label="Last Name"
          value={formData.lastName || ''}
          onChange={(e) => handleChange('lastName', e.target.value)}
          placeholder="Enter your last name"
          error={errors.lastName}
          icon={<User className="w-5 h-5" />}
          required
        />

        {/* Email */}
        <Input
          label="Email Address"
          type="email"
          value={formData.email || ''}
          onChange={(e) => handleChange('email', e.target.value)}
          placeholder="you@example.com"
          error={errors.email}
          icon={<Mail className="w-5 h-5" />}
          required
          hint="We'll send your eTA to this email"
        />

        {/* Phone */}
        <Input
          label="Phone Number"
          type="tel"
          value={formData.phone || ''}
          onChange={(e) => handleChange('phone', e.target.value)}
          placeholder="+254 700 000 000"
          error={errors.phone}
          icon={<Phone className="w-5 h-5" />}
          required
          hint="Include country code"
        />

        {/* Date of Birth */}
        <Input
          label="Date of Birth"
          type="date"
          value={formData.dateOfBirth || ''}
          onChange={(e) => handleChange('dateOfBirth', e.target.value)}
          error={errors.dateOfBirth}
          icon={<Calendar className="w-5 h-5" />}
          required
        />

        {/* Gender */}
        <div className="space-y-1.5">
          <label className="block text-sm font-medium text-text-secondary">
            Gender <span className="text-red-500">*</span>
          </label>
          <div className="grid grid-cols-2 gap-2">
            {genders.map((gender) => (
              <button
                key={gender}
                className={`
                  px-4 py-2 rounded-lg border transition-all duration-200
                  ${formData.gender === gender
                    ? 'border-primary-400 bg-primary-400/10 text-primary-400'
                    : 'border-glass-border text-text-secondary hover:border-glass-border/50'
                  }
                `}
                onClick={() => handleChange('gender', gender)}
              >
                {gender}
              </button>
            ))}
          </div>
          {errors.gender && <p className="text-sm text-red-500">{errors.gender}</p>}
        </div>

        {/* Nationality */}
        <div className="space-y-1.5">
          <label className="block text-sm font-medium text-text-secondary">
            Nationality <span className="text-red-500">*</span>
          </label>
          <select
            value={formData.nationality || ''}
            onChange={(e) => handleChange('nationality', e.target.value)}
            className="input-glass"
          >
            <option value="">Select your nationality</option>
            {countries.map((country) => (
              <option key={country} value={country}>{country}</option>
            ))}
          </select>
          {errors.nationality && <p className="text-sm text-red-500">{errors.nationality}</p>}
        </div>

        {/* Country of Birth */}
        <div className="space-y-1.5">
          <label className="block text-sm font-medium text-text-secondary">
            Country of Birth <span className="text-red-500">*</span>
          </label>
          <select
            value={formData.countryOfBirth || ''}
            onChange={(e) => handleChange('countryOfBirth', e.target.value)}
            className="input-glass"
          >
            <option value="">Select country of birth</option>
            {countries.map((country) => (
              <option key={country} value={country}>{country}</option>
            ))}
          </select>
          {errors.countryOfBirth && <p className="text-sm text-red-500">{errors.countryOfBirth}</p>}
        </div>
      </div>

      {/* Passport Section */}
      <div className="mt-8 pt-6 border-t border-glass-border">
        <h3 className="text-lg font-semibold text-text-primary mb-4 flex items-center gap-2">
          <Globe className="w-5 h-5 text-primary-400" />
          Passport Details
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Passport Number */}
          <Input
            label="Passport Number"
            value={formData.passportNumber || ''}
            onChange={(e) => handleChange('passportNumber', e.target.value)}
            placeholder="Enter passport number"
            error={errors.passportNumber}
            required
          />

          {/* Passport Issuing Country */}
          <div className="space-y-1.5">
            <label className="block text-sm font-medium text-text-secondary">
              Passport Issuing Country <span className="text-red-500">*</span>
            </label>
            <select
              value={formData.passportIssuingCountry || ''}
              onChange={(e) => handleChange('passportIssuingCountry', e.target.value)}
              className="input-glass"
            >
              <option value="">Select issuing country</option>
              {countries.map((country) => (
                <option key={country} value={country}>{country}</option>
              ))}
            </select>
            {errors.passportIssuingCountry && <p className="text-sm text-red-500">{errors.passportIssuingCountry}</p>}
          </div>

          {/* Passport Issue Date */}
          <Input
            label="Passport Issue Date"
            type="date"
            value={formData.passportIssueDate || ''}
            onChange={(e) => handleChange('passportIssueDate', e.target.value)}
            error={errors.passportIssueDate}
            required
          />

          {/* Passport Expiry Date */}
          <Input
            label="Passport Expiry Date"
            type="date"
            value={formData.passportExpiryDate || ''}
            onChange={(e) => handleChange('passportExpiryDate', e.target.value)}
            error={errors.passportExpiryDate}
            required
            hint="Must be valid for at least 6 months from arrival"
          />
        </div>
      </div>

      <div className="glass rounded-lg p-4 border border-glass-border bg-primary-400/5">
        <p className="text-sm text-text-secondary">
          ⚠️ Please ensure all information matches your passport exactly. 
          Any discrepancies may cause delays or rejection.
        </p>
      </div>
    </motion.div>
  );
};

export default Step2_Personal;