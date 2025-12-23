import api from "./axios";

const SLIDER_BASE_URL = "/sliders";

export const sliderApi = {
  // Get all active sliders
  getActiveSliders: () => 
    api.get(`${SLIDER_BASE_URL}/active`),

  // Get all sliders (admin only)
  getAllSliders: (params = {}) => 
    api.get(SLIDER_BASE_URL, { params }),

  // Get slider by ID
  getSliderById: (id) => 
    api.get(`${SLIDER_BASE_URL}/${id}`),

  // Create new slider
  createSlider: (data) => 
    api.post(SLIDER_BASE_URL, data),

  // Update slider
  updateSlider: (id, data) => 
    api.put(`${SLIDER_BASE_URL}/${id}`, data),

  // Delete slider
  deleteSlider: (id) => 
    api.delete(`${SLIDER_BASE_URL}/${id}`),

  // Update slider order (if needed for drag & drop)
  updateSliderOrder: (sliderOrder) => 
    api.put(`${SLIDER_BASE_URL}/order`, { sliderOrder }),
};