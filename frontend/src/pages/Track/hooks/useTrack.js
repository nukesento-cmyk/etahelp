// src/pages/Track/hooks/useTrack.js
import { useState, useEffect, useCallback } from 'react';
import { applicationService } from '../../../services/application';
import toast from 'react-hot-toast';

export const useTrack = () => {
  const [application, setApplication] = useState(null);
  const [status, setStatus] = useState(null);
  const [timeline, setTimeline] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [pollingInterval, setPollingInterval] = useState(null);

  const trackApplication = useCallback(async (reference) => {
    setLoading(true);
    setError(null);
    
    try {
      // Get application details
      const data = await applicationService.getByReference(reference);
      setApplication(data);
      
      // Get status and timeline
      const statusData = await applicationService.track(reference);
      setStatus(statusData.currentStatus);
      setTimeline(statusData.timeline || []);
      
      // Start polling for real-time updates
      startPolling(reference);
      
      toast.success('Application found!');
      return data;
    } catch (err) {
      const errorMsg = err.response?.data?.detail || 'Application not found. Please check your order reference.';
      setError(errorMsg);
      toast.error(errorMsg);
      return null;
    } finally {
      setLoading(false);
    }
  }, []);

  const startPolling = useCallback((reference) => {
    // Clear existing interval
    if (pollingInterval) {
      clearInterval(pollingInterval);
    }

    // Poll every 10 seconds
    const interval = setInterval(async () => {
      try {
        const statusData = await applicationService.track(reference);
        setStatus(statusData.currentStatus);
        setTimeline(statusData.timeline || []);
        
        // If application is completed (approved/rejected), stop polling
        if (['approved', 'rejected'].includes(statusData.currentStatus?.status)) {
          clearInterval(interval);
          setPollingInterval(null);
        }
      } catch (error) {
        console.error('Polling error:', error);
      }
    }, 10000);

    setPollingInterval(interval);
  }, [pollingInterval]);

  const resetTracking = useCallback(() => {
    if (pollingInterval) {
      clearInterval(pollingInterval);
      setPollingInterval(null);
    }
    setApplication(null);
    setStatus(null);
    setTimeline([]);
    setError(null);
  }, [pollingInterval]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (pollingInterval) {
        clearInterval(pollingInterval);
      }
    };
  }, [pollingInterval]);

  return {
    application,
    status,
    timeline,
    loading,
    error,
    trackApplication,
    resetTracking,
  };
};