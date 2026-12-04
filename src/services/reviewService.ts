
import api from './api';

const REVIEW_ENDPOINTS = {
  getAll: '/api/user/reviews',
  submit: '/api/user/reviews',
};

export const getAllReviews = async () => {
  const response = await api.get(REVIEW_ENDPOINTS.getAll);
  return response.data;
};

export const submitReview = async (reviewData: {
  rating: number;
  comment: string;
}) => {
  const response = await api.post(
    REVIEW_ENDPOINTS.submit,
    reviewData,
  );

  return response.data;
};
