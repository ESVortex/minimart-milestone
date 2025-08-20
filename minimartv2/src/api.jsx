import axios from "axios";

const ensureArray = (v) =>
  Array.isArray(v) ? v : Array.isArray(v?.rows) ? v.rows : [];

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

// STORES
export const listStores = async () => {
  const r = await api.get("/stores");
  r.data = ensureArray(r.data);
  return r;
};
export const getStore = (id) => api.get(`/stores/${id}`);
export const createStore = (d) => api.post("/stores", d);
export const updateStore = (id, d) => api.put(`/stores/${id}`, d);
export const deleteStore = (id) => api.delete(`/stores/${id}`);

// MANAGERS (joined with store name)
export const listManagers = async () => {
  const r = await api.get("/managers?include=store");
  r.data = ensureArray(r.data);
  return r;
};
export const getManager = (id) => api.get(`/managers/${id}`);
export const createManager = (d) => api.post("/managers", d);
export const updateManager = (id, d) => api.put(`/managers/${id}`, d);
export const deleteManager = (id) => api.delete(`/managers/${id}`);

// EMPLOYEES (joined with manager & store)
export const listEmployees = async () => {
  const r = await api.get("/employees?include=manager");
  r.data = ensureArray(r.data);
  return r;
};
export const getEmployee = (id) => api.get(`/employees/${id}`);
export const createEmployee = (d) => api.post("/employees", d);
export const updateEmployee = (id, d) => api.put(`/employees/${id}`, d);
export const deleteEmployee = (id) => api.delete(`/employees/${id}`);
