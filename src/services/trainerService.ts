
import api from './api';

const TRAINER_ENDPOINTS = {
  getAll: '/api/user/trainers',
};

export const getAllTrainers = async () => {
  const response = await api.get(TRAINER_ENDPOINTS.getAll);
  return response.data;
};
