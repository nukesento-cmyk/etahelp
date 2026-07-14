import api from './api';

export const paymentService = {
  createCheckout: async (applicationId) => {
    const response = await api.post('/api/payment/create-checkout-session', {
      application_id: applicationId,
    });
    return response.data;
  },

  mpesaInitiate: async (applicationId, phoneNumber) => {
    const response = await api.post('/api/mpesa/initiate', {
      application_id: applicationId,
      phone_number: phoneNumber,
    });
    return response.data;
  },

  mpesaStatus: async (checkoutId) => {
    const response = await api.get(`/api/mpesa/status/${checkoutId}`);
    return response.data;
  },
};