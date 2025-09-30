// src/pages/appointments/AgendarCita.jsx
import React, { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Form, Button, Card, Row, Col } from "react-bootstrap";
import { useForm } from "react-hook-form";
import { ServicesService } from "../../services/services.service";
import { PetsService } from "../../services/pets.service";
import { AppointmentsService } from "../../services/appointments.service";
import { DoctorsService } from "../../services/doctors.service";
import { toast } from "../../lib/toast";
import "../account/account-pages.css";

const HORA_INICIO = 9;   
const HORA_FIN = 18;   
function generarSlots() {
  const out = [];
  for (let h = HORA_INICIO; h < HORA_FIN; h++) {
    const hh = String(h).padStart(2, "0");
    out.push(`${hh}:00`, `${hh}:30`);
  }
  out.push(`${String(HORA_FIN).padStart(2, "0")}:00`);
  return out;
}
function hoyYYYYMMDD() {
  return new Date().toLocaleDateString("en-CA");
}
function esDomingo(yyyyMMdd) {
  if (!yyyyMMdd) return false;
  const d = new Date(`${yyyyMMdd}T00:00:00`);
  return d.getDay() === 0;
}
function splitFechaHoraFromDateTime(dateStr) {
  
  if (!dateStr) return { fecha: "", hora: "" };
  const [f, t] = String(dateStr).split(" ");
  return { fecha: f || "", hora: (t || "").slice(0, 5) || "" };
}

export default function AgendarCita() {
  const navigate = useNavigate();
  const { state } = useLocation();
  const appointment = state?.appointment || null;
  const editing = Boolean(appointment?.id);

  const [loading, setLoading] = useState(true);
  const [servicios, setServicios] = useState([]);
  const [mascotas, setMascotas] = useState([]);
  const [doctores, setDoctores] = useState([]);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    setError,
    clearErrors,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: { servicioId: "", mascotaId: "", fecha: "", hora: "", medicoId: "", notas: "" },
  });

  useEffect(() => {
    if (appointment) {
      const { fecha, hora } =
        appointment.fecha && appointment.hora
          ? { fecha: appointment.fecha, hora: appointment.hora }
          : splitFechaHoraFromDateTime(appointment.fechaRaw || appointment.date);
      reset({
        servicioId: appointment.serviceId || "",
        mascotaId: appointment.petId || "",
        fecha: fecha || "",
        hora: hora || "",
        medicoId: appointment.doctorId || "",
        notas: appointment.notas || "",
      });
    }
  }, [appointment, reset]);

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        const [srv, pets, docs] = await Promise.all([
          ServicesService.list(),
          PetsService.list(),
          DoctorsService.list(),
        ]);
        setServicios(srv || []);
        setMascotas(pets || []);
        setDoctores(docs || []);
      } catch (e) {
        toast.fire({ icon: "error", title: "No se pudo cargar servicios/mascotas/médicos" });
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const servicioId = watch("servicioId");
  const fecha = watch("fecha");

  const selectedService = useMemo(
    () => servicios.find((s) => s.id === servicioId) || null,
    [servicios, servicioId]
  );
  const requiereMedico = !!(selectedService?.requiereMedico ?? selectedService?.requiere_med);

  useEffect(() => {
    if (!requiereMedico) setValue("medicoId", "");
  }, [requiereMedico, setValue]);

  useEffect(() => {
    if (fecha && esDomingo(fecha)) {
      setError("fecha", { type: "manual", message: "No atendemos los domingos" });
    } else {
      clearErrors("fecha");
    }
  }, [fecha, setError, clearErrors]);

  const minDate = hoyYYYYMMDD();
  const slots = useMemo(() => generarSlots(), []);

  const onSubmit = async (values) => {
    try {
      if (esDomingo(values.fecha)) {
        setError("fecha", { type: "manual", message: "No atendemos los domingos" });
        return;
      }
      if (values.fecha < minDate) {
        setError("fecha", { type: "manual", message: "No puedes elegir un día pasado" });
        return;
      }
      if (!values.hora) {
        setError("hora", { type: "manual", message: "Selecciona una hora válida" });
        return;
      }

      const dateLocal = `${values.fecha} ${values.hora}:00`;

      if (editing) {
        await AppointmentsService.reschedule(appointment.id, dateLocal, values.notas || "");
        toast.fire({ icon: "success", title: "Cita reprogramada" });
        navigate("/mis-citas");
        return;
      }

      const servicio = servicios.find((s) => s.id === values.servicioId);
      const mascota = mascotas.find((m) => m.id === values.mascotaId);
      if (!servicio) {
        setError("servicioId", { type: "manual", message: "Selecciona un servicio" });
        return;
      }
      if (!mascota) {
        setError("mascotaId", { type: "manual", message: "Selecciona una mascota" });
        return;
      }

      let doctorId = null;
      if (requiereMedico) {
        if (!values.medicoId) {
          setError("medicoId", { type: "manual", message: "Selecciona un médico" });
          return;
        }
        doctorId = values.medicoId;
      }

      await AppointmentsService.create({
        petId: mascota.id,
        serviceId: servicio.id,
        date: dateLocal,      
        doctorId,
        notas: values.notas || "",
      });

      toast.fire({ icon: "success", title: "Cita agendada" });
      navigate("/mis-citas");
    } catch (err) {
      const msg = String(err?.message || "");
      if (/DOCTOR_REQUIRED/i.test(msg)) {
        setError("medicoId", { type: "manual", message: "Este servicio requiere un médico" });
        toast.fire({ icon: "error", title: "Este servicio requiere un médico" });
      } else if (/PET_CONFLICT/i.test(msg)) {
        setError("hora", { type: "manual", message: "Tu mascota ya tiene una cita en ese horario" });
        toast.fire({ icon: "error", title: "Tu mascota ya tiene una cita en ese horario" });
      } else if (/DOCTOR_CONFLICT/i.test(msg)) {
        setError("hora", { type: "manual", message: "El médico ya tiene otra cita en ese horario" });
        toast.fire({ icon: "error", title: "El médico ya tiene otra cita en ese horario" });
      } else if (/INVALID_SLOT/i.test(msg)) {
        setError("hora", { type: "manual", message: "Solo se permite 09:00–18:00 cada 30 minutos" });
        toast.fire({ icon: "error", title: "Horario inválido" });
      } else if (/PAST_DATE/i.test(msg)) {
        setError("fecha", { type: "manual", message: "No puedes elegir fechas pasadas" });
        toast.fire({ icon: "error", title: "Fecha inválida" });
      } else if (/SUNDAY_NOT_ALLOWED/i.test(msg)) {
        setError("fecha", { type: "manual", message: "No se atiende los domingos" });
        toast.fire({ icon: "error", title: "No se atiende los domingos" });
      } else {
        toast.fire({ icon: "error", title: "No se pudo agendar la cita" });
      }
    }
  };

  if (loading) return <section className="container py-4">Cargando…</section>;

  return (
    <section className="container py-4 account-page" aria-labelledby="agendar-heading">
      <h1 id="agendar-heading" className="h3 mb-3">{editing ? "Reprogramar cita" : "Agendar cita"}</h1>

      <Card>
        <Card.Body>
          <Form onSubmit={handleSubmit(onSubmit)} noValidate>
            <Row className="g-3">
              {/* Servicio */}
              <Col md={6}>
                <Form.Group>
                  <Form.Label>Servicio</Form.Label>
                  {editing ? (
                    <Form.Control value={appointment?.serviceNombre || "Sin datos"} disabled readOnly />
                  ) : (
                    <>
                      <Form.Select
                        {...register("servicioId", { required: "Selecciona un servicio" })}
                        aria-invalid={!!errors.servicioId}
                      >
                        <option value="">Selecciona un servicio</option>
                        {servicios.map((s) => (
                          <option key={s.id} value={s.id}>{s.nombre}</option>
                        ))}
                      </Form.Select>
                      {errors.servicioId && <div className="text-danger small">{errors.servicioId.message}</div>}
                    </>
                  )}
                </Form.Group>
              </Col>

              {/* Mascota */}
              <Col md={6}>
                <Form.Group>
                  <Form.Label>Mascota</Form.Label>
                  {editing ? (
                    <Form.Control value={appointment?.mascotaNombre || "Sin datos"} disabled readOnly />
                  ) : (
                    <>
                      <Form.Select
                        {...register("mascotaId", { required: "Selecciona una mascota" })}
                        aria-invalid={!!errors.mascotaId}
                      >
                        <option value="">Selecciona una mascota</option>
                        {mascotas.map((m) => (
                          <option key={m.id} value={m.id}>{m.nombre} — {m.especie}</option>
                        ))}
                      </Form.Select>
                      {errors.mascotaId && <div className="text-danger small">{errors.mascotaId.message}</div>}
                    </>
                  )}
                </Form.Group>
              </Col>

              {/* Fecha (no pasado; no domingo) */}
              <Col md={6}>
                <Form.Group>
                  <Form.Label>Fecha</Form.Label>
                  <Form.Control
                    type="date"
                    min={minDate}
                    {...register("fecha", {
                      required: "Selecciona una fecha",
                      validate: (v) => (v >= minDate && !esDomingo(v)) || "Fecha inválida (no domingos ni días pasados)",
                    })}
                  />
                  {errors.fecha && <div className="text-danger small">{errors.fecha.message}</div>}
                  <div className="form-text">Atención de Lunes a Sábado</div>
                </Form.Group>
              </Col>

              {/* Hora (09:00–18:00 cada 30 min) */}
              <Col md={6}>
                <Form.Group>
                  <Form.Label>Hora</Form.Label>
                  <Form.Select
                    {...register("hora", { required: "Selecciona una hora válida" })}
                    aria-invalid={!!errors.hora}
                    disabled={!watch("fecha") || esDomingo(watch("fecha"))}
                  >
                    <option value="">
                      {!watch("fecha") ? "Selecciona una fecha primero" : "Selecciona una hora"}
                    </option>
                    {!esDomingo(watch("fecha")) &&
                      slots.map((h) => (
                        <option key={h} value={h}>{h}</option>
                      ))}
                  </Form.Select>
                  {errors.hora && <div className="text-danger small">{errors.hora.message}</div>}
                </Form.Group>
              </Col>

              {/* Médico (solo si el servicio lo requiere y NO estamos reprogramando) */}
              {!editing && (selectedService?.requiereMedico ?? selectedService?.requiere_med) && (
                <Col md={12}>
                  <Form.Group>
                    <Form.Label>Médico</Form.Label>
                    <Form.Select
                      {...register("medicoId", { required: "Selecciona un médico" })}
                      aria-invalid={!!errors.medicoId}
                    >
                      <option value="">Selecciona un médico</option>
                      {doctores.map((d) => (
                        <option key={d.id} value={d.id}>{d.nombre}</option>
                      ))}
                    </Form.Select>
                    {errors.medicoId && <div className="text-danger small">{errors.medicoId.message}</div>}
                  </Form.Group>
                </Col>
              )}

              {/* Notas */}
              <Col md={12}>
                <Form.Group>
                  <Form.Label>Notas (opcional)</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={3}
                    {...register("notas")}
                    placeholder="Motivo, síntomas, indicaciones..."
                  />
                </Form.Group>
              </Col>
            </Row>

            <div className="d-flex justify-content-end gap-2 mt-3">
              <Button variant="outline-secondary" type="button" onClick={() => navigate(-1)}>
                Cancelar
              </Button>
              <Button variant="primary" type="submit" disabled={isSubmitting}>
                {isSubmitting
                  ? editing ? "Reprogramando…" : "Agendando…"
                  : editing ? "Reprogramar" : "Agendar cita"}
              </Button>
            </div>
          </Form>
        </Card.Body>
      </Card>
    </section>
  );
}