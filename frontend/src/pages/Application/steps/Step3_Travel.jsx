// src/pages/Application/steps/Step3_Travel.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { Input } from '../../../components/common/Input';
import { Plane, Calendar, MapPin, FileText } from 'lucide-react';

const Step3_Travel = ({ formData, updateFormData, errors }) => {
  const airports = [
    'Jomo Kenyatta International Airport (NBO)',
    'Moi International Airport (MBA)',
    'Kisumu International Airport (KIS)',
    'Eldoret International Airport (EDL)',
  ];

  const purposes = [
    'Tourism',
    'Business',
    'Transit',
    'Medical',
    'Education',
    'Family Visit',
    'Conference',
    'Other',
  ];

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
        <h2 className="text-xl font-bold text-text-primary">Travel Details</h2>
        <p className="text-text-secondary text-sm">
          Provide your travel itinerary and flight information
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Arrival Date */}
        <Input
          label="Arrival Date in Kenya"
          type="date"
          value={formData.arrivalDate || ''}
          onChange={(e) => handleChange('arrivalDate', e.target.value)}
          error={errors.arrivalDate}
          icon={<Calendar className="w-5 h-5" />}
          required
        />

        {/* Departure Date */}
        <Input
          label="Departure Date from Kenya"
          type="date"
          value={formData.departureDate || ''}
          onChange={(e) => handleChange('departureDate', e.target.value)}
          icon={<Calendar className="w-5 h-5" />}
          hint="Optional - leave blank if not confirmed"
        />

        {/* Flight Number */}
        <Input
          label="Arrival Flight Number"
          value={formData.flightNumber || ''}
          onChange={(e) => handleChange('flightNumber', e.target.value)}
          placeholder="e.g., KQ 100"
          error={errors.flightNumber}
          icon={<Plane className="w-5 h-5" />}
          required
        />

        {/* Return Flight Number */}
        <Input
          label="Return Flight Number"
          value={formData.returnFlightNumber || ''}
          onChange={(e) => handleChange('returnFlightNumber', e.target.value)}
          placeholder="e.g., KQ 101"
          icon={<Plane className="w-5 h-5" />}
          hint="Optional - leave blank if not booked"
        />

        {/* Departure Airport */}
        <div className="space-y-1.5">
          <label className="block text-sm font-medium text-text-secondary">
            Departure Airport <span className="text-red-500">*</span>
          </label>
          <select
            value={formData.departureAirport || ''}
            onChange={(e) => handleChange('departureAirport', e.target.value)}
            className="input-glass"
          >
            <option value="">Select departure airport</option>
            <option value="JFK">JFK Airport (New York)</option>
            <option value="LHR">Heathrow (London)</option>
            <option value="DUB">Dublin Airport</option>
            <option value="FRA">Frankfurt Airport</option>
            <option value="CDG">Charles de Gaulle (Paris)</option>
            <option value="NBO">Jomo Kenyatta (Nairobi)</option>
            <option value="Other">Other</option>
          </select>
          {errors.departureAirport && <p className="text-sm text-red-500">{errors.departureAirport}</p>}
        </div>

        {/* Arrival Airport */}
        <div className="space-y-1.5">
          <label className="block text-sm font-medium text-text-secondary">
            Arrival Airport in Kenya <span className="text-red-500">*</span>
          </label>
          <select
            value={formData.arrivalAirport || ''}
            onChange={(e) => handleChange('arrivalAirport', e.target.value)}
            className="input-glass"
          >
            <option value="">Select arrival airport</option>
            {airports.map((airport) => (
              <option key={airport} value={airport}>{airport}</option>
            ))}
          </select>
          {errors.arrivalAirport && <p className="text-sm text-red-500">{errors.arrivalAirport}</p>}
        </div>

        {/* Purpose of Visit */}
        <div className="space-y-1.5 md:col-span-2">
          <label className="block text-sm font-medium text-text-secondary">
            Purpose of Visit <span className="text-red-500">*</span>
          </label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
            {purposes.map((purpose) => (
              <button
                key={purpose}
                className={`
                  px-4 py-2 rounded-lg border transition-all duration-200 text-sm
                  ${formData.purposeOfVisit === purpose
                    ? 'border-primary-400 bg-primary-400/10 text-primary-400'
                    : 'border-glass-border text-text-secondary hover:border-glass-border/50'
                  }
                `}
                onClick={() => handleChange('purposeOfVisit', purpose)}
              >
                {purpose}
              </button>
            ))}
          </div>
          {errors.purposeOfVisit && <p className="text-sm text-red-500">{errors.purposeOfVisit}</p>}
        </div>
      </div>

      <div className="glass rounded-lg p-4 border border-glass-border bg-secondary-400/5">
        <p className="text-sm text-text-secondary flex items-start gap-2">
          <span>💡</span>
          <span>
            <strong>Tip:</strong> Your arrival date should be at least 3 days from today
            to allow for processing time. For urgent travel, please select the Expedited package.
          </span>
        </p>
      </div>
    </motion.div>
  );
};

export default Step3_Travel;