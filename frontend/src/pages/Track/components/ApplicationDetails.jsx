// src/pages/Track/components/ApplicationDetails.jsx
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  User, 
  Mail, 
  Phone, 
  Calendar, 
  Globe, 
  Plane, 
  Home,
  MapPin,
  CreditCard,
  FileText,
  Eye,
  EyeOff
} from 'lucide-react';

const ApplicationDetails = ({ application }) => {
  const [showFullDetails, setShowFullDetails] = useState(false);

  if (!application) {
    return <p className="text-text-secondary text-sm">Loading details...</p>;
  }

  const sections = [
    {
      title: 'Personal Information',
      icon: <User className="w-4 h-4" />,
      fields: [
        { label: 'Full Name', value: `${application.first_name || ''} ${application.last_name || ''}` },
        { label: 'Email', value: application.email, icon: <Mail className="w-3 h-3" /> },
        { label: 'Phone', value: application.phone, icon: <Phone className="w-3 h-3" /> },
        { label: 'Date of Birth', value: application.date_of_birth, icon: <Calendar className="w-3 h-3" /> },
        { label: 'Nationality', value: application.nationality, icon: <Globe className="w-3 h-3" /> },
      ],
    },
    {
      title: 'Passport Details',
      icon: <FileText className="w-4 h-4" />,
      fields: [
        { label: 'Passport Number', value: application.passport_number },
        { label: 'Expiry Date', value: application.passport_expiry_date },
        { label: 'Issuing Country', value: application.passport_issuing_country },
      ],
    },
    {
      title: 'Travel Details',
      icon: <Plane className="w-4 h-4" />,
      fields: [
        { label: 'Arrival Date', value: application.arrival_date },
        { label: 'Departure Date', value: application.departure_date || 'Not specified' },
        { label: 'Flight Number', value: application.flight_number },
        { label: 'Purpose of Visit', value: application.purpose_of_visit },
      ],
    },
    {
      title: 'Accommodation',
      icon: <Home className="w-4 h-4" />,
      fields: [
        { label: 'Type', value: application.accommodation_type?.toUpperCase() || 'Not specified' },
        ...(application.accommodation_type === 'hotel' ? [
          { label: 'Hotel Name', value: application.hotel_name },
          { label: 'Hotel Address', value: application.hotel_address },
        ] : application.accommodation_type === 'host' ? [
          { label: 'Host Name', value: application.host_name },
          { label: 'Host Address', value: application.host_address },
        ] : []),
      ],
    },
    {
      title: 'Payment',
      icon: <CreditCard className="w-4 h-4" />,
      fields: [
        { label: 'Package', value: application.package?.replace(/_/g, ' ').toUpperCase() || 'Not selected' },
        { label: 'Total Price', value: `$${application.total_price || '0.00'}` },
        { label: 'Payment Status', value: application.is_paid ? '✅ Paid' : '❌ Not Paid' },
      ],
    },
  ];

  const visibleSections = showFullDetails ? sections : sections.slice(0, 2);

  return (
    <div className="space-y-4">
      {visibleSections.map((section, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.05 }}
          className="glass rounded-lg p-4 border border-glass-border"
        >
          <div className="flex items-center gap-2 mb-3">
            <div className="text-primary-400">
              {section.icon}
            </div>
            <h4 className="text-sm font-medium text-text-primary">
              {section.title}
            </h4>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {section.fields.map((field, idx) => (
              <div key={idx} className="space-y-0.5">
                <div className="flex items-center gap-1">
                  {field.icon && (
                    <span className="text-text-secondary">{field.icon}</span>
                  )}
                  <p className="text-xs text-text-secondary">{field.label}</p>
                </div>
                <p className="text-sm text-text-primary">
                  {field.value || 'Not provided'}
                </p>
              </div>
            ))}
          </div>
        </motion.div>
      ))}

      <button
        onClick={() => setShowFullDetails(!showFullDetails)}
        className="flex items-center gap-2 text-sm text-primary-400 hover:text-primary-300 transition-colors"
      >
        {showFullDetails ? (
          <>
            <EyeOff className="w-4 h-4" />
            Show Less
          </>
        ) : (
          <>
            <Eye className="w-4 h-4" />
            Show All Details
          </>
        )}
      </button>
    </div>
  );
};

export default ApplicationDetails;