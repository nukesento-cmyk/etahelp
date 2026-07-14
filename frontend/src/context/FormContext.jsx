import React, { createContext, useContext, useState, useReducer } from 'react';

const FormContext = createContext();

const initialState = {
  currentStep: 1,
  totalSteps: 6,
  data: {},
  errors: {},
  isSubmitting: false,
  isValid: false,
};

const formReducer = (state, action) => {
  switch (action.type) {
    case 'SET_STEP':
      return { ...state, currentStep: action.payload };
    case 'NEXT_STEP':
      return { ...state, currentStep: Math.min(state.currentStep + 1, state.totalSteps) };
    case 'PREV_STEP':
      return { ...state, currentStep: Math.max(state.currentStep - 1, 1) };
    case 'SET_DATA':
      return { ...state, data: { ...state.data, ...action.payload } };
    case 'SET_ERRORS':
      return { ...state, errors: action.payload };
    case 'SET_SUBMITTING':
      return { ...state, isSubmitting: action.payload };
    case 'SET_VALID':
      return { ...state, isValid: action.payload };
    case 'RESET':
      return initialState;
    default:
      return state;
  }
};

export const FormProvider = ({ children }) => {
  const [state, dispatch] = useReducer(formReducer, initialState);

  const nextStep = () => dispatch({ type: 'NEXT_STEP' });
  const prevStep = () => dispatch({ type: 'PREV_STEP' });
  const setStep = (step) => dispatch({ type: 'SET_STEP', payload: step });
  const setData = (data) => dispatch({ type: 'SET_DATA', payload: data });
  const setErrors = (errors) => dispatch({ type: 'SET_ERRORS', payload: errors });
  const setSubmitting = (value) => dispatch({ type: 'SET_SUBMITTING', payload: value });
  const setValid = (value) => dispatch({ type: 'SET_VALID', payload: value });
  const reset = () => dispatch({ type: 'RESET' });

  return (
    <FormContext.Provider
      value={{
        ...state,
        nextStep,
        prevStep,
        setStep,
        setData,
        setErrors,
        setSubmitting,
        setValid,
        reset,
      }}
    >
      {children}
    </FormContext.Provider>
  );
};

export const useFormContext = () => {
  const context = useContext(FormContext);
  if (!context) throw new Error('useFormContext must be used within FormProvider');
  return context;
};