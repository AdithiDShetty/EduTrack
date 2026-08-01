// userApi.js
//C:\Users\ashith shetty\OneDrive\Desktop\backup\EduTrack\Client\edutrack\src\User\services\userApi.js

import API from "../../api/axios";

// PUBLIC COURSES (no auth needed)
export const getCourses = () => API.get("/courses");

// OPTIONAL (future features)
export const getCourseById = (id) => API.get(`/courses/${id}`);


// Wishlist
export const getWishlist = () => API.get("/wishlist");
export const addToWishlist = (id) => API.post(`/wishlist/${id}`);
export const removeFromWishlist = (id) => API.delete(`/wishlist/${id}`);

// Planner
export const getPlanner = () => API.get("/planner");
export const addToPlanner = (id) => API.post(`/planner/${id}`);
export const removeFromPlanner = (id) =>
  API.delete(`/planner/${id}`);
export const updatePlannerStatus = (id, status) =>
  API.put(`/planner/${id}`, { status });

// CART
export const getCart = () => API.get("/cart");
export const addToCart = (id) => API.post(`/cart/${id}`);
export const removeFromCart = (id) => API.delete(`/cart/${id}`);

export const createOrder = (data) =>
  API.post("/orders", data);
export const getOrders = () => API.get("/orders");

export const getProfile = () => API.get("/users/profile");

export const updateProfile = (data) =>
  API.put("/users/profile", data);

export const getPurchasedCourses = () => API.get("/users/purchased");



export const getFeedbacks = (courseId) =>
  API.get(`/feedback/${courseId}`);

export const addFeedback = (data) =>
  API.post("/feedback", data);

export const deleteFeedback = (id) =>
  API.delete(`/feedback/${id}`);