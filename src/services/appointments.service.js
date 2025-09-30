// src/services/appointments.service.js
import { api } from "../lib/api";


function splitDateTime(dateStr) {
  if (!dateStr) return { fecha: null, hora: null };
  const [f, t = ""] = String(dateStr).split(" ");
  return { fecha: f || null, hora: t.slice(0, 5) || null };
}

function isoToLocalText(iso) {
  if (!iso) return null;
  const d = new Date(iso);
  if (isNaN(d.getTime())) return null;
  const pad = (n) => String(n).padStart(2, "0");
  const y = d.getFullYear();
  const m = pad(d.getMonth() + 1);
  const day = pad(d.getDate());
  const hh = pad(d.getHours());
  const mm = pad(d.getMinutes());
  const ss = pad(d.getSeconds());
  return `${y}-${m}-${day} ${hh}:${mm}:${ss}`;
}

function mapOut(a = {}) {

  const id = a.id;

  const petId = a.petId ?? a.pet_id;
  const petNombre = a.petName ?? a.pet_nombre ?? a.mascotaNombre ?? a.mascota_nombre;

  const serviceId = a.serviceId ?? a.service_id ?? a.servicioId ?? a.servicio_id;
  const serviceNombre = a.serviceName ?? a.service_nombre ?? a.servicioNombre ?? a.servicio_nombre;

  const doctorId = a.doctorId ?? a.doctor_id ?? a.medicoId ?? a.medico_id;
  const doctorNombre = a.doctorName ?? a.doctor_nombre ?? a.medicoNombre ?? a.medico_nombre;


  const dateRaw = a.date ?? a.fechaRaw ?? a.fecha_hora ?? null;
  const fecha = a.fecha ?? splitDateTime(dateRaw).fecha;
  const hora = a.hora ?? splitDateTime(dateRaw).hora;

  return {
    id,
    petId,
    petNombre,
    serviceId,
    serviceNombre,
    doctorId,
    doctorNombre,
    date: dateRaw,      
    fecha,              
    hora,               
    estado: a.estado || "PROGRAMADA",
    notas: a.notas || "",
    diagnostico: a.diagnostico || "",
    tratamiento: a.tratamiento || "",
  };
}

export const AppointmentsService = {
  async listMine() {
    const rows = await api("/appointments/mine");
    return (rows || []).map(mapOut);
  },

  async list() {
    return this.listMine();
  },

  /**
   * Crear cita
   * @param {Object} p
   * @param {string} p.petId
   * @param {string} p.serviceId
   * @param {string} [p.date]      
   * @param {string} [p.dateISO]   
   * @param {string|null} [p.doctorId]
   * @param {string} [p.notas]
   */
  async create({ petId, serviceId, date, dateISO, doctorId, notas }) {
    const dateLocal = date || isoToLocalText(dateISO); 
    if (!dateLocal) throw new Error("Fecha/hora inválida");

    const res = await api("/appointments", {
      method: "POST",
      body: {
        petId,
        serviceId,
        date: dateLocal,              
        doctorId: doctorId || null,
        notas: notas || "",
      },
    });
    return res;
  },

  /**
   * Reprogramar cita
   * @param {string} id
   * @param {string} date   
   * @param {string} [notas]
   * @param {string} [newDateISO]   
   */
  async reschedule(id, date, notas, newDateISO) {
    const dateLocal = date || isoToLocalText(newDateISO);
    if (!dateLocal) throw new Error("Fecha/hora inválida");

    const res = await api(`/appointments/${id}`, {
      method: "PUT",
      body: { date: dateLocal, notas: notas || "" },
    });
    return res;
  },

  /** Cancelar cita */
  async cancel(id) {
    await api(`/appointments/${id}`, { method: "DELETE" });
  },
};