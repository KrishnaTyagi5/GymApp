
import api from './api';

const MEMBERSHIP_ENDPOINTS = {
  plans: '/api/user/membership-plans',
  current: '/api/user/current-membership',
  history: '/api/user/payment-history',
  purchase: '/api/user/purchase-membership',
  verifyPayment: '/api/user/verify-membership-payment',
};

export const getMembershipPlans = async () => {
  const response = await api.get(MEMBERSHIP_ENDPOINTS.plans);
  return response.data;
};

export const getCurrentMembership = async () => {
  const response = await api.get(MEMBERSHIP_ENDPOINTS.current);
  return response.data;
};

export const getMembershipHistory = async () => {
  const response = await api.get(MEMBERSHIP_ENDPOINTS.history);
  return response.data;
};

export const purchaseMembership = async (purchaseData: object) => {
  const response = await api.post(
    MEMBERSHIP_ENDPOINTS.purchase,
    purchaseData,
  );
  return response.data;
};

export const verifyPayment = async (paymentData: object) => {
  const response = await api.post(
    MEMBERSHIP_ENDPOINTS.verifyPayment,
    paymentData,
  );
  return response.data;
};
