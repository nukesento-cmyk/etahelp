// src/pages/Application/hooks/useApplicationForm.js
import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { applicationService } from '../../../services/application';
import toast from 'react-hot-toast';

const initialFormData = {
  // Package
  package: 'done_for_you',
  
  // Personal
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  dateOfBirth: '',
  gender: '',
  nationality: '',
  countryOfBirth: '',
  
  // Passport
  passportNumber: '',
  passportIssueDate: '',
  passportExpiryDate: '',
  passportIssuingCountry: '',
  
  // Travel
  arrivalDate: '',
  departureDate: '',
  flightNumber: '',
  returnFlightNumber: '',
  departureAirport: '',
  arrivalAirport: '',
  purposeOfVisit: '',
  
  // Accommodation
  accommodationType: 'hotel',
  hotelName: '',
  hotelAddress: '',
  hostName: '',
  hostAddress: '',
  hostContact: '',
  
  // Emergency
  emergencyName: '',
  emergencyPhone: '',
  emergencyEmail: '',
  
  // Health
  yellowFeverVaccinated: false,
  
  // Address
  permanentAddress: '',
  city: '',
  country: '',
  
  // Documents
  passportPhotoUrl: '',
  passportScanUrl: '',
  hotelBookingUrl: '',
  invitationLetterUrl: '',
  yellowFeverCertUrl: '',
  
  // Family
  isGroup: false,
  familyMembers: [],
};

export const useApplicationForm = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState(initialFormData);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isValid, setIsValid] = useState(false);

  const totalSteps = 6;

  const updateFormData = useCallback((data) => {
    setFormData((prev) => ({
      ...prev,
      ...data,
    }));
  }, []);

  const validateStep = useCallback(
    async (step) => {
      let stepErrors = {};
      let isValid = true;

      switch (step) {
        case 1: // Package
          if (!formData.package) {
            stepErrors.package = 'Please select a package';
            isValid = false;
          }
          break;

        case 2: // Personal
          if (!formData.firstName) {
            stepErrors.firstName = 'First name is required';
            isValid = false;
          }
          if (!formData.lastName) {
            stepErrors.lastName = 'Last name is required';
            isValid = false;
          }
          if (!formData.email) {
            stepErrors.email = 'Email is required';
            isValid = false;
          } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            stepErrors.email = 'Invalid email format';
            isValid = false;
          }
          if (!formData.phone) {
            stepErrors.phone = 'Phone number is required';
            isValid = false;
          }
          if (!formData.dateOfBirth) {
            stepErrors.dateOfBirth = 'Date of birth is required';
            isValid = false;
          }
          if (!formData.gender) {
            stepErrors.gender = 'Gender is required';
            isValid = false;
          }
          if (!formData.nationality) {
            stepErrors.nationality = 'Nationality is required';
            isValid = false;
          }
          if (!formData.countryOfBirth) {
            stepErrors.countryOfBirth = 'Country of birth is required';
            isValid = false;
          }
          if (!formData.passportNumber) {
            stepErrors.passportNumber = 'Passport number is required';
            isValid = false;
          }
          if (!formData.passportIssueDate) {
            stepErrors.passportIssueDate = 'Passport issue date is required';
            isValid = false;
          }
          if (!formData.passportExpiryDate) {
            stepErrors.passportExpiryDate = 'Passport expiry date is required';
            isValid = false;
          }
          if (!formData.passportIssuingCountry) {
            stepErrors.passportIssuingCountry = 'Passport issuing country is required';
            isValid = false;
          }
          break;

        case 3: // Travel
          if (!formData.arrivalDate) {
            stepErrors.arrivalDate = 'Arrival date is required';
            isValid = false;
          }
          if (!formData.flightNumber) {
            stepErrors.flightNumber = 'Flight number is required';
            isValid = false;
          }
          if (!formData.departureAirport) {
            stepErrors.departureAirport = 'Departure airport is required';
            isValid = false;
          }
          if (!formData.arrivalAirport) {
            stepErrors.arrivalAirport = 'Arrival airport is required';
            isValid = false;
          }
          if (!formData.purposeOfVisit) {
            stepErrors.purposeOfVisit = 'Purpose of visit is required';
            isValid = false;
          }
          break;

        case 4: // Accommodation
          if (!formData.accommodationType) {
            stepErrors.accommodationType = 'Accommodation type is required';
            isValid = false;
          }
          if (formData.accommodationType === 'hotel') {
            if (!formData.hotelName) {
              stepErrors.hotelName = 'Hotel name is required';
              isValid = false;
            }
            if (!formData.hotelAddress) {
              stepErrors.hotelAddress = 'Hotel address is required';
              isValid = false;
            }
          } else if (formData.accommodationType === 'host') {
            if (!formData.hostName) {
              stepErrors.hostName = 'Host name is required';
              isValid = false;
            }
            if (!formData.hostAddress) {
              stepErrors.hostAddress = 'Host address is required';
              isValid = false;
            }
            if (!formData.hostContact) {
              stepErrors.hostContact = 'Host contact is required';
              isValid = false;
            }
          }
          if (!formData.emergencyName) {
            stepErrors.emergencyName = 'Emergency contact name is required';
            isValid = false;
          }
          if (!formData.emergencyPhone) {
            stepErrors.emergencyPhone = 'Emergency phone is required';
            isValid = false;
          }
          if (!formData.permanentAddress) {
            stepErrors.permanentAddress = 'Permanent address is required';
            isValid = false;
          }
          if (!formData.city) {
            stepErrors.city = 'City is required';
            isValid = false;
          }
          if (!formData.country) {
            stepErrors.country = 'Country is required';
            isValid = false;
          }
          break;

        case 5: // Documents
          break;

        case 6: // Review
          break;

        default:
          break;
      }

      setErrors(stepErrors);
      setIsValid(isValid);
      return isValid;
    },
    [formData]
  );

  const submitApplication = useCallback(async () => {
    setIsSubmitting(true);
    try {
      // Prepare data for API - ensure all required fields are present
      const submitData = {
        // Package
        package: formData.package || 'done_for_you',
        
        // Personal
        first_name: formData.firstName || '',
        last_name: formData.lastName || '',
        email: formData.email || '',
        phone: formData.phone || '',
        date_of_birth: formData.dateOfBirth || '',
        gender: formData.gender || '',
        nationality: formData.nationality || '',
        country_of_birth: formData.countryOfBirth || '',
        
        // Passport
        passport_number: formData.passportNumber || '',
        passport_issue_date: formData.passportIssueDate || '',
        passport_expiry_date: formData.passportExpiryDate || '',
        passport_issuing_country: formData.passportIssuingCountry || '',
        
        // Travel
        arrival_date: formData.arrivalDate || '',
        departure_date: formData.departureDate || null,
        flight_number: formData.flightNumber || '',
        return_flight_number: formData.returnFlightNumber || null,
        departure_airport: formData.departureAirport || '',
        arrival_airport: formData.arrivalAirport || '',
        purpose_of_visit: formData.purposeOfVisit || '',
        
        // Accommodation
        accommodation_type: formData.accommodationType || 'hotel',
        hotel_name: formData.hotelName || null,
        hotel_address: formData.hotelAddress || null,
        host_name: formData.hostName || null,
        host_address: formData.hostAddress || null,
        host_contact: formData.hostContact || null,
        host_id_document: null,
        
        // Emergency
        emergency_name: formData.emergencyName || '',
        emergency_phone: formData.emergencyPhone || '',
        emergency_email: formData.emergencyEmail || null,
        
        // Health
        yellow_fever_vaccinated: formData.yellowFeverVaccinated || false,
        
        // Address
        permanent_address: formData.permanentAddress || '',
        city: formData.city || '',
        country: formData.country || '',
        
        // Family
        is_group: formData.isGroup || false,
        family_members: formData.isGroup && formData.familyMembers ? 
          formData.familyMembers.map(m => ({
            first_name: m.firstName || '',
            last_name: m.lastName || '',
            date_of_birth: m.dateOfBirth || '',
            gender: m.gender || '',
            nationality: m.nationality || '',
            passport_number: m.passportNumber || '',
            passport_expiry_date: m.passportExpiryDate || '',
            relationship: m.relationship || '',
            passport_photo_url: m.passportPhotoUrl || null,
          })) : undefined,
      };

      console.log('Submitting application data:', submitData);

      const response = await applicationService.create(submitData);
      
      if (response.id) {
        toast.success('Application submitted successfully!');
        return {
          success: true,
          applicationId: response.id,
          orderReference: response.order_reference,
        };
      } else {
        throw new Error('Failed to submit application');
      }
    } catch (error) {
      console.error('Submit error:', error);
      
      // Get more detailed error message
      let errorMsg = 'Failed to submit application';
      if (error.response) {
        // The request was made and the server responded with a status code
        // that falls out of the range of 2xx
        console.error('Response data:', error.response.data);
        console.error('Response status:', error.response.status);
        console.error('Response headers:', error.response.headers);
        
        if (error.response.data && error.response.data.detail) {
          errorMsg = error.response.data.detail;
        } else if (error.response.data && typeof error.response.data === 'object') {
          // Pydantic validation errors
          const errors = error.response.data;
          const errorMessages = [];
          for (const [field, messages] of Object.entries(errors)) {
            if (Array.isArray(messages)) {
              errorMessages.push(`${field}: ${messages.join(', ')}`);
            } else {
              errorMessages.push(`${field}: ${messages}`);
            }
          }
          if (errorMessages.length > 0) {
            errorMsg = errorMessages.join('; ');
          }
        }
      } else if (error.request) {
        // The request was made but no response was received
        errorMsg = 'No response from server. Please check your connection.';
      } else {
        // Something happened in setting up the request that triggered an Error
        errorMsg = error.message;
      }
      
      toast.error(errorMsg);
      return { success: false, error: errorMsg };
    } finally {
      setIsSubmitting(false);
    }
  }, [formData]);

  const resetForm = useCallback(() => {
    setFormData(initialFormData);
    setCurrentStep(1);
    setErrors({});
    setIsValid(false);
  }, []);

  return {
    currentStep,
    totalSteps,
    formData,
    errors,
    isSubmitting,
    isValid,
    nextStep: () => setCurrentStep(prev => Math.min(prev + 1, totalSteps)),
    prevStep: () => setCurrentStep(prev => Math.max(prev - 1, 1)),
    setStep: setCurrentStep,
    updateFormData,
    validateStep,
    submitApplication,
    resetForm,
  };
};