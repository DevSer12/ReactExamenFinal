// src/services/services.service.js
import { api } from "../lib/api";

export const ServicesService = {
  async list() {
    return api("/services"); // [{id, nombre, requiere_med, duracion_min}]
  },
  async get(id) {
    const all = await this.list();
    return all.find(s => s.id === id) || null;
  },
};