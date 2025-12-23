import api from "./axios";

export const createContact = (data) =>
  api.post("/contacts", data);

export const getContacts = (params = {}) =>
  api.get("/contacts", { params });

export const getContactById = (id) =>
  api.get(`/contacts/${id}`);

export const updateContact = (id, data) =>
  api.put(`/contacts/${id}`, data);

export const deleteContact = (id) =>
  api.delete(`/contacts/${id}`);