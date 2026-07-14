// src/pages/Application/steps/Step4_Accommodation.jsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Input } from '../../../components/common/Input';
import { Hotel, Home, Phone, MapPin, User, AlertCircle } from 'lucide-react';

const Step4_Accommodation = ({ formData, updateFormData, errors }) => {
  const [accommodationType, setAccommodationType] = useState(
    formData.accommodationType || 'hotel'
  );

  const handleChange = (field, value) => {
    updateFormData({ [field]: value });
  };

  const handleAccommodationChange = (type) => {
    setAccommodationType(type);
    handleChange('accommodationType', type);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      <div className="text-center mb-6">
        <h2 className="text-xl font-bold text-text-primary">Accommodation & Emergency Contact</h2>
        <p className="text-text-secondary text-sm">
          Provide your stay details and emergency contact information
        </p>
      </div>

      {/* Accommodation Type Selection */}
      <div className="space-y-1.5">
        <label className="block text-sm font-medium text-text-secondary">
          Accommodation Type <span className="text-red-500">*</span>
        </label>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {[
            { id: 'hotel', label: 'Hotel / Resort', icon: <Hotel className="w-5 h-5" /> },
            { id: 'host', label: 'Host / Private', icon: <Home className="w-5 h-5" /> },
            { id: 'other', label: 'Other', icon: <MapPin className="w-5 h-5" /> },
          ].map((type) => (
            <button
              key={type.id}
              className={`
                flex items-center justify-center gap-3 px-4 py-3 rounded-lg border transition-all duration-200
                ${accommodationType === type.id
                  ? 'border-primary-400 bg-primary-400/10 text-primary-400'
                  : 'border-glass-border text-text-secondary hover:border-glass-border/50'
                }
              `}
              onClick={() => handleAccommodationChange(type.id)}
            >
              {type.icon}
              <span>{type.label}</span>
            </button>
          ))}
        </div>
        {errors.accommodationType && <p className="text-sm text-red-500">{errors.accommodationType}</p>}
      </div>

      {/* Hotel Fields */}
      {accommodationType === 'hotel' && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="space-y-4"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Hotel Name"
              value={formData.hotelName || ''}
              onChange={(e) => handleChange('hotelName', e.target.value)}
              placeholder="Enter hotel name"
              error={errors.hotelName}
              icon={<Hotel className="w-5 h-5" />}
              required
            />
            <Input
              label="Hotel Address"
              value={formData.hotelAddress || ''}
              onChange={(e) => handleChange('hotelAddress', e.target.value)}
              placeholder="Enter hotel address"
              error={errors.hotelAddress}
              icon={<MapPin className="w-5 h-5" />}
              required
            />
          </div>
        </motion.div>
      )}

      {/* Host Fields */}
      {accommodationType === 'host' && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="space-y-4"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Host Name"
              value={formData.hostName || ''}
              onChange={(e) => handleChange('hostName', e.target.value)}
              placeholder="Enter host name"
              error={errors.hostName}
              icon={<User className="w-5 h-5" />}
              required
            />
            <Input
              label="Host Address"
              value={formData.hostAddress || ''}
              onChange={(e) => handleChange('hostAddress', e.target.value)}
              placeholder="Enter host address"
              error={errors.hostAddress}
              icon={<MapPin className="w-5 h-5" />}
              required
            />
            <Input
              label="Host Contact Number"
              value={formData.hostContact || ''}
              onChange={(e) => handleChange('hostContact', e.target.value)}
              placeholder="Enter host phone number"
              error={errors.hostContact}
              icon={<Phone className="w-5 h-5" />}
              required
              hint="Include country code"
            />
          </div>
        </motion.div>
      )}

      {/* Other Fields */}
      {accommodationType === 'other' && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="glass rounded-lg p-4 border border-glass-border"
        >
          <p className="text-text-secondary text-sm text-center">
            Please describe your accommodation arrangement in the notes section
          </p>
        </motion.div>
      )}

      {/* Emergency Contact */}
      <div className="mt-8 pt-6 border-t border-glass-border">
        <h3 className="text-lg font-semibold text-text-primary mb-4 flex items-center gap-2">
          <AlertCircle className="w-5 h-5 text-red-400" />
          Emergency Contact
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Emergency Contact Name"
            value={formData.emergencyName || ''}
            onChange={(e) => handleChange('emergencyName', e.target.value)}
            placeholder="Enter emergency contact name"
            error={errors.emergencyName}
            icon={<User className="w-5 h-5" />}
            required
          />
          <Input
            label="Emergency Phone Number"
            value={formData.emergencyPhone || ''}
            onChange={(e) => handleChange('emergencyPhone', e.target.value)}
            placeholder="Enter emergency phone number"
            error={errors.emergencyPhone}
            icon={<Phone className="w-5 h-5" />}
            required
            hint="Include country code"
          />
          <Input
            label="Emergency Email (Optional)"
            type="email"
            value={formData.emergencyEmail || ''}
            onChange={(e) => handleChange('emergencyEmail', e.target.value)}
            placeholder="emergency@example.com"
            icon={<AlertCircle className="w-5 h-5" />}
          />
        </div>
      </div>

      {/* Permanent Address */}
      <div className="mt-8 pt-6 border-t border-glass-border">
        <h3 className="text-lg font-semibold text-text-primary mb-4">
          Permanent Address
        </h3>

        <div className="grid grid-cols-1 gap-4">
          <Input
            label="Permanent Address"
            value={formData.permanentAddress || ''}
            onChange={(e) => handleChange('permanentAddress', e.target.value)}
            placeholder="Enter your permanent address"
            error={errors.permanentAddress}
            required
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="City"
              value={formData.city || ''}
              onChange={(e) => handleChange('city', e.target.value)}
              placeholder="Enter your city"
              error={errors.city}
              required
            />
            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-text-secondary">
                Country <span className="text-red-500">*</span>
              </label>
              <select
                value={formData.country || ''}
                onChange={(e) => handleChange('country', e.target.value)}
                className="input-glass"
              >
                <option value="">Select country</option>
                <option value="United States">United States</option>
                <option value="United Kingdom">United Kingdom</option>
                <option value="Canada">Canada</option>
                <option value="Australia">Australia</option>
                <option value="Kenya">Kenya</option>
                <option value="Other">Other</option>
              </select>
              {errors.country && <p className="text-sm text-red-500">{errors.country}</p>}
            </div>
          </div>
        </div>
      </div>

      <div className="glass rounded-lg p-4 border border-glass-border bg-accent-400/5">
        <p className="text-sm text-text-secondary flex items-start gap-2">
          <span>ℹ️</span>
          <span>
            Your emergency contact will only be used in case of an urgent situation 
            during your stay in Kenya.
          </span>
        </p>
      </div>
    </motion.div>
  );
};

export default Step4_Accommodation;