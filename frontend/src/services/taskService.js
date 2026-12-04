
import axios from "axios";

// Adresse de notre Backend
const API_URL = "http://localhost:3000/api/tasks";

// Configuration Axios
const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json"
  }
});

// Récupérer toutes les tâches
export const getTasks = async () => {
  const response = await api.get("/");
  return response.data;
};

// Récupérer une tâche par son ID
export const getTaskById = async (id) => {
  const response = await api.get(`/${id}`);
  return response.data;
};

// Ajouter une tâche
export const createTask = async (task) => {
  const response = await api.post("/", task);
  return response.data;
};

// Modifier une tâche
export const updateTask = async (id, task) => {
  const response = await api.put(`/${id}`, task);
  return response.data;
};

// Supprimer une tâche
export const deleteTask = async (id) => {
  const response = await api.delete(`/${id}`);
  return response.data;
};
