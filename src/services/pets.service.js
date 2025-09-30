// src/services/pets.service.js
import { api } from "../lib/api";

function mapOut(p) {
  // Backend usa campos: {id, owner_id, nombre, especie, raza, sexo, edad, peso, color}
  return {
    id: p.id,
    nombre: p.nombre,
    especie: p.especie,
    raza: p.raza,
    sexo: p.sexo,
    edad: p.edad,
    peso: p.peso,
    color: p.color,
  };
}
function mapIn(data) {
  return {
    nombre: String(data.nombre || "").trim(),
    especie: String(data.especie || "").trim(),
    raza: String(data.raza || "").trim(),
    sexo: String(data.sexo || "").trim(),
    edad: data.edad ?? null,
    peso: data.peso ?? null,
    color: String(data.color || "").trim(),
  };
}

export const PetsService = {
  async list() {
    const rows = await api("/pets");
    return rows.map(mapOut);
  },
  async get(id) {
    const p = await api(`/pets/${id}`);
    return mapOut(p);
  },
  async create(data) {
    const p = await api("/pets", { method: "POST", body: mapIn(data) });
    return mapOut(p);
  },
  async update(id, data) {
    const p = await api(`/pets/${id}`, { method: "PUT", body: mapIn(data) });
    return mapOut(p);
  },
  async remove(id) {
    await api(`/pets/${id}`, { method: "DELETE" });
  },
};