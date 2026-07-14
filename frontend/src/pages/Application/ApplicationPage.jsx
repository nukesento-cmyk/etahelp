// src/pages/Application/ApplicationPage.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { MetaTags } from '../../components/seo/MetaTags';
import { Container } from '../../components/common/Container';
import { useApplicationForm } from './hooks/useApplicationForm';
import ProgressBar from './components/ProgressBar';
import StepNavigation from './components/StepNavigation';
import Step1_Package from './steps/Step1_Package';
import Step2_Personal from './steps/Step2_Personal';
import Step3_Travel from './steps/Step3_Travel';
import Step4_Accommodation from './steps/Step4_Accommodation';
import Step5_Documents from './steps/Step5_Documents';
import Step6_Review from './steps/Step6_Review';
import { IconLoader } from '../../components/icons';
import toast from 'react-hot-toast';

const ApplicationPage = () => {
  const navigate = useNavigate();
  const {
    currentStep,
    totalSteps,
    formData,
    errors,
    isSubmitting,
    isValid,
    nextStep,
    prevStep,
    setStep,
    updateFormData,
    validateStep,
    submitApplication,
    resetForm,
  } = useApplicationForm();

  const [isSubmitted, setIsSubmitted] = useState(false);

  // Step components mapping
  const steps = [
    { id: 1, component: Step1_Package, title: 'Package' },
    { id: 2, component: Step2_Personal, title: 'Personal' },
    { id: 3, component: Step3_Travel, title: 'Travel' },
    { id: 4, component: Step4_Accommodation, title: 'Accommodation' },
    { id: 5, component: Step5_Documents, title: 'Documents' },
    { id: 6, component: Step6_Review, title: 'Review' },
  ];

  const CurrentStepComponent = steps[currentStep - 1].component;

  const handleNext = async () => {
    const isValid = await validateStep(currentStep);
    if (isValid) {
      if (currentStep === totalSteps) {
        // Submit application
        const result = await submitApplication();
        if (result.success) {
          setIsSubmitted(true);
          navigate(`/payment/${result.applicationId}`);
        }
      } else {
        nextStep();
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    } else {
      toast.error('Please fill in all required fields');
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      prevStep();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Step-specific background images
  const backgrounds = [
    'bg-gradient-to-br from-primary-900/20 via-background-primary to-background-secondary',
    'bg-gradient-to-br from-secondary-900/20 via-background-primary to-background-secondary',
    'bg-gradient-to-br from-accent-900/20 via-background-primary to-background-secondary',
    'bg-gradient-to-br from-orange-900/20 via-background-primary to-background-secondary',
    'bg-gradient-to-br from-green-900/20 via-background-primary to-background-secondary',
    'bg-gradient-to-br from-teal-900/20 via-background-primary to-background-secondary',
  ];

  if (isSubmitting) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <IconLoader className="w-12 h-12 animate-spin text-primary-400 mx-auto" />
          <p className="text-text-secondary mt-4">Submitting your application...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <MetaTags page="apply" />

      <div className={`min-h-screen py-8 md:py-12 ${backgrounds[currentStep - 1]}`}>
        <Container maxWidth="4xl">
          <div className="glass rounded-2xl p-6 md:p-8 border border-glass-border">
            {/* Header */}
            <div className="text-center mb-8">
              <h1 className="text-2xl md:text-3xl font-bold gradient-text mb-2">
                Kenya eTA Application
              </h1>
              <p className="text-text-secondary text-sm">
                Step {currentStep} of {totalSteps}: {steps[currentStep - 1].title}
              </p>
            </div>

            {/* Progress Bar */}
            <ProgressBar currentStep={currentStep} totalSteps={totalSteps} />

            {/* Step Content */}
            <div className="mt-8 min-h-[400px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStep}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <CurrentStepComponent
                    formData={formData}
                    updateFormData={updateFormData}
                    errors={errors}
                    setErrors={() => {}}
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Navigation */}
            <StepNavigation
              currentStep={currentStep}
              totalSteps={totalSteps}
              onNext={handleNext}
              onBack={handleBack}
              isSubmitting={isSubmitting}
              isLastStep={currentStep === totalSteps}
              isValid={isValid}
            />
          </div>

          {/* Trust Badge */}
          <div className="mt-6 text-center">
            <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-text-secondary">
              <span>🔒 Secure & Encrypted</span>
              <span className="w-px h-4 bg-glass-border" />
              <span>💳 Stripe & M-Pesa</span>
              <span className="w-px h-4 bg-glass-border" />
              <span>🛡️ 100% Confidential</span>
              <span className="w-px h-4 bg-glass-border" />
              <span>⏱️ 24/7 Support</span>
            </div>
          </div>
        </Container>
      </div>
    </>
  );
};

export default ApplicationPage;