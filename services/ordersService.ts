import axiosInstance from '../utils/axiosIntance';

export const getOrders = async () => {
    const response = await axiosInstance.get('/orders');
    return response.data;
};
