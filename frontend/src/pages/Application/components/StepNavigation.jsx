// src/pages/Application/components/StepNavigation.jsx
import React from 'react';
import { ArrowLeft, ArrowRight, Check, Loader2 } from 'lucide-react';
import { Button } from '../../../components/common/Button';

const StepNavigation = ({
  currentStep,
  totalSteps,
  onNext,
  onBack,
  isSubmitting,
  isLastStep,
  isValid,
}) => {
  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-8 pt-6 border-t border-glass-border">
      <div className="text-sm text-text-secondary">
        Step {currentStep} of {totalSteps}
        {!isValid && currentStep > 1 && (
          <span className="text-red-400 ml-2">• Please complete all fields</span>
        )}
      </div>

      <div className="flex items-center gap-3 w-full sm:w-auto">
        {currentStep > 1 && (
          <Button
            variant="secondary"
            size="md"
            onClick={onBack}
            icon={<ArrowLeft className="w-4 h-4" />}
            className="flex-1 sm:flex-none"
          >
            Back
          </Button>
        )}

        <Button
          variant={isLastStep ? 'success' : 'primary'}
          size="md"
          onClick={onNext}
          loading={isSubmitting}
          disabled={!isValid && currentStep > 1}
          icon={isLastStep ? <Check className="w-4 h-4" /> : <ArrowRight className="w-4 h-4" />}
          className="flex-1 sm:flex-none"
        >
          {isLastStep ? 'Submit Application' : 'Next'}
        </Button>
      </div>
    </div>
  );
};

export default StepNavigation;