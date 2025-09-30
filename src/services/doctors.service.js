// src/services/doctors.service.js
import { api } from "../lib/api";

function splitFechaHora(dateStr) {
  if (!dateStr) return { fecha: "", hora: "" };
  const s = String(dateStr);
  const [f, t] = s.includes("T") ? s.split("T") : s.split(" ");
  const hhmm = (t || "").slice(0, 5);
  return { fecha: f || "", hora: hhmm || "" };
}

function mapAppt(a = {}) {
  const base = {
    id: a.id,
    date: a.date, 
    petId: a.petId ?? a.pet_id ?? null,
    petNombre: a.petNombre ?? a.pet_nombre ?? "",
    serviceId: a.serviceId ?? a.service_id ?? null,
    serviceNombre: a.serviceNombre ?? a.service_nombre ?? "",
    doctorId: a.doctorId ?? a.doctor_id ?? null,
    doctorNombre: a.doctorNombre ?? a.doctor_nombre ?? "",
    estado: a.estado || "PENDIENTE",
    notas: a.notas || "",
    diagnostico: a.diagnostico || "",
    tratamiento: a.tratamiento || "",
  };

  const fecha = a.fecha || splitFechaHora(base.date).fecha;
  const hora = a.hora || splitFechaHora(base.date).hora;

  return { ...base, fecha, hora };
}

export const DoctorsService = {
  async list() {
    const rows = await api("/doctors");
    return Array.isArray(rows) ? rows : [];
  },

  async appointmentsRange(from, to) {
    const qs = [];
    if (from) qs.push(`from=${encodeURIComponent(from)}`);
    if (to) qs.push(`to=${encodeURIComponent(to)}`);
    const url = `/doctors/appointments${qs.length ? `?${qs.join("&")}` : ""}`;
    const rows = await api(url);
    return (rows || []).map(mapAppt);
  },

  async appointmentsToday() {
    const rows = await api("/doctors/appointments/today");
    return (rows || []).map(mapAppt);
  },


  async attend(id, { diagnostico, tratamiento, notas }) {
    return api(`/doctors/appointments/${id}/attend`, {
      method: "PUT",
      body: {
        diagnostico: diagnostico || "",
        tratamiento: tratamiento || "",
        notas: notas || "",
      },
    });
  },


  async noShow(id) {
    return api(`/doctors/appointments/${id}/no-show`, { method: "PUT" });
  },

  async reschedule(id, { dateISO, notas }) {
    return api(`/doctors/appointments/${id}/reschedule`, {
      method: "PUT",
      body: {
        date: dateISO,
        notas: notas || "",
      },
    });
  },

  async cancel(id) {
    return api(`/doctors/appointments/${id}/cancel`, { method: "PUT" });
  },
};