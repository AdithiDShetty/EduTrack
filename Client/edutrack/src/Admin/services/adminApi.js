//adminApi.js

import API from "../../api/axios";

// USERS
export const getUsers = () => API.get("/users");

// COURSES
export const getCourses = () => API.get("/courses");

// ORDERS
export const getOrders = () => API.get("/orders");

// PAYMENTS
export const getPayments = () => API.get("/payments");

export const deleteUser = (id) => API.delete(`/users/${id}`);

export const getCategories = () => API.get("/categories");

export const createCategory = (data) =>
  API.post("/categories", data);

export const updateCategory = (id, data) =>
  API.put(`/categories/${id}`, data);

export const deleteCategory = (id) =>
  API.delete(`/categories/${id}`);

export const createCourse = (data) =>
  API.post("/courses", data, {
    headers: {
      "Content-Type": "multipart/form-data",
      Authorization: `Bearer ${localStorage.getItem("token")}`, // ✅ ADD
    },
  });

export const updateCourse = (id, data) =>
  API.put(`/courses/${id}`, data, {
    headers: {
      "Content-Type": "multipart/form-data",
      Authorization: `Bearer ${localStorage.getItem("token")}`, // ✅ ADD
    },
  });
  
export const deleteCourse = (id) => API.delete(`/courses/${id}`);

export const getCourseTypes = () => API.get("/courses/types"); // 👈 NEW


// ADMIN ORDERS
export const getAllOrders = () =>
  API.get("/orders/admin");

export const updateOrderStatus = (id, status) =>
  API.put(`/orders/${id}/status`, { status });

export const getAllFeedback = (courseId) =>
  API.get("/feedback", {
    params: courseId ? { course: courseId } : {},
  });