// src/pages/Application/steps/Step6_Review.jsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Check, 
  Edit, 
  User, 
  Plane, 
  Home, 
  FileText, 
  Globe,
  Calendar,
  Phone,
  Mail,
  MapPin,
  Users,
  AlertCircle
} from 'lucide-react';

const Step6_Review = ({ formData, updateFormData }) => {
  const [termsAccepted, setTermsAccepted] = useState(false);

  const sections = [
    {
      id: 'package',
      title: 'Package',
      icon: <FileText className="w-4 h-4" />,
      fields: [
        { label: 'Package', value: formData.package?.replace(/_/g, ' ').toUpperCase() || 'Not selected' },
        { label: 'Price', value: formData.package === 'guided' ? '$29' : 
                                 formData.package === 'done_for_you' ? '$79' : '$129' },
      ],
    },
    {
      id: 'personal',
      title: 'Personal Information',
      icon: <User className="w-4 h-4" />,
      fields: [
        { label: 'Full Name', value: `${formData.firstName || ''} ${formData.lastName || ''}` },
        { label: 'Email', value: formData.email || '' },
        { label: 'Phone', value: formData.phone || '' },
        { label: 'Date of Birth', value: formData.dateOfBirth || '' },
        { label: 'Gender', value: formData.gender || '' },
        { label: 'Nationality', value: formData.nationality || '' },
        { label: 'Country of Birth', value: formData.countryOfBirth || '' },
      ],
    },
    {
      id: 'passport',
      title: 'Passport Details',
      icon: <Globe className="w-4 h-4" />,
      fields: [
        { label: 'Passport Number', value: formData.passportNumber || '' },
        { label: 'Issue Date', value: formData.passportIssueDate || '' },
        { label: 'Expiry Date', value: formData.passportExpiryDate || '' },
        { label: 'Issuing Country', value: formData.passportIssuingCountry || '' },
      ],
    },
    {
      id: 'travel',
      title: 'Travel Details',
      icon: <Plane className="w-4 h-4" />,
      fields: [
        { label: 'Arrival Date', value: formData.arrivalDate || '' },
        { label: 'Departure Date', value: formData.departureDate || 'Not specified' },
        { label: 'Flight Number', value: formData.flightNumber || '' },
        { label: 'Return Flight', value: formData.returnFlightNumber || 'Not specified' },
        { label: 'Departure Airport', value: formData.departureAirport || '' },
        { label: 'Arrival Airport', value: formData.arrivalAirport || '' },
        { label: 'Purpose of Visit', value: formData.purposeOfVisit || '' },
      ],
    },
    {
      id: 'accommodation',
      title: 'Accommodation',
      icon: <Home className="w-4 h-4" />,
      fields: [
        { label: 'Type', value: formData.accommodationType?.toUpperCase() || '' },
        ...(formData.accommodationType === 'hotel' ? [
          { label: 'Hotel Name', value: formData.hotelName || '' },
          { label: 'Hotel Address', value: formData.hotelAddress || '' },
        ] : formData.accommodationType === 'host' ? [
          { label: 'Host Name', value: formData.hostName || '' },
          { label: 'Host Address', value: formData.hostAddress || '' },
          { label: 'Host Contact', value: formData.hostContact || '' },
        ] : []),
        { label: 'Emergency Contact', value: formData.emergencyName || '' },
        { label: 'Emergency Phone', value: formData.emergencyPhone || '' },
        { label: 'Emergency Email', value: formData.emergencyEmail || 'Not provided' },
        { label: 'Address', value: `${formData.permanentAddress || ''}, ${formData.city || ''}, ${formData.country || ''}` },
      ],
    },
    {
      id: 'documents',
      title: 'Documents',
      icon: <FileText className="w-4 h-4" />,
      fields: [
        { label: 'Passport Photo', value: formData.passportPhotoUrl ? '✅ Uploaded' : '❌ Not uploaded' },
        { label: 'Passport Scan', value: formData.passportScanUrl ? '✅ Uploaded' : '❌ Not uploaded' },
        { label: 'Hotel Booking', value: formData.hotelBookingUrl ? '✅ Uploaded' : '⏳ Not required' },
        { label: 'Invitation Letter', value: formData.invitationLetterUrl ? '✅ Uploaded' : '⏳ Not required' },
        { label: 'Yellow Fever Cert', value: formData.yellowFeverCertUrl ? '✅ Uploaded' : '⏳ Not required' },
      ],
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-6"
    >
      <div className="text-center mb-6">
        <h2 className="text-xl font-bold text-text-primary">Review Your Application</h2>
        <p className="text-text-secondary text-sm">
          Please review all information before submitting
        </p>
      </div>

      <div className="space-y-4">
        {sections.map((section) => (
          <div
            key={section.id}
            className="glass rounded-lg border border-glass-border overflow-hidden"
          >
            <div className="flex items-center justify-between p-4 bg-glass-background border-b border-glass-border">
              <div className="flex items-center gap-2">
                {section.icon}
                <h3 className="font-semibold text-text-primary">{section.title}</h3>
              </div>
              <button className="text-primary-400 hover:text-primary-300 transition-colors text-sm flex items-center gap-1">
                <Edit className="w-3 h-3" />
                Edit
              </button>
            </div>
            <div className="p-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {section.fields.map((field, index) => (
                  <div key={index} className="space-y-0.5">
                    <p className="text-xs text-text-secondary">{field.label}</p>
                    <p className="text-sm text-text-primary">
                      {field.value || 'Not provided'}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Terms and Conditions */}
      <div className="glass rounded-lg p-6 border border-glass-border">
        <div className="space-y-4">
          <div className="flex items-start gap-3">
            <input
              type="checkbox"
              id="terms"
              checked={termsAccepted}
              onChange={(e) => setTermsAccepted(e.target.checked)}
              className="mt-1 w-4 h-4 rounded border-glass-border bg-glass-background text-primary-400 focus:ring-primary-400/20"
            />
            <div>
              <label htmlFor="terms" className="text-sm text-text-primary font-medium">
                I confirm that all information provided is accurate and complete
              </label>
              <p className="text-xs text-text-secondary mt-1">
                By checking this box, you confirm that you have reviewed all the information
                and it matches your passport and travel documents exactly.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <input
              type="checkbox"
              id="privacy"
              defaultChecked
              className="mt-1 w-4 h-4 rounded border-glass-border bg-glass-background text-primary-400 focus:ring-primary-400/20"
            />
            <div>
              <label htmlFor="privacy" className="text-sm text-text-primary font-medium">
                I agree to the Privacy Policy and Terms of Service
              </label>
              <p className="text-xs text-text-secondary mt-1">
                Your data will be processed according to our privacy policy and used only
                for your eTA application.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Warning */}
      <div className="glass rounded-lg p-4 border border-red-500/20 bg-red-500/5">
        <div className="flex items-start gap-2">
          <AlertCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
          <div>
            <p className="text-sm text-red-400 font-medium">Important</p>
            <p className="text-sm text-text-secondary">
              Please double-check all information before submitting. Any errors may 
              delay your eTA approval or result in rejection.
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Step6_Review;