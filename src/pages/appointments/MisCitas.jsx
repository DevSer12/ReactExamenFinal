// src/pages/appointments/MisCitas.jsx
import React, { useCallback, useEffect, useMemo, useState } from "react";
import { Table, Badge, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { FaTrash, FaEdit, FaPlus, FaArrowLeft } from "react-icons/fa";
import { AppointmentsService } from "../../services/appointments.service";
import ConfirmDialog from "../../components/ui/ConfirmDialog";
import { toast } from "../../lib/toast";
import "../account/account-pages.css";

function toLocalDate(dateStr) {
  return new Date(String(dateStr).replace(" ", "T"));
}
function diffMsToNowFromStr(dateStr) {
  const appt = toLocalDate(dateStr);
  return appt.getTime() - Date.now();
}
function isFutureMoreThan24hFromStr(dateStr) {
  return diffMsToNowFromStr(dateStr) > 24 * 60 * 60 * 1000;
}
function isPastFromStr(dateStr) {
  return diffMsToNowFromStr(dateStr) < 0;
}
function formatParts(dateStr) {
  const d = toLocalDate(dateStr);
  const fecha = d.toLocaleDateString();
  const hora = d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  return { fecha, hora };
}

export default function MisCitas() {
  const [items, setItems] = useState([]); 
  const [loading, setLoading] = useState(true);
  const [confirm, setConfirm] = useState({ open: false, mode: null, appt: null });
  const navigate = useNavigate();

  const load = useCallback(async () => {
    try {
      setLoading(true);
      const rows = await AppointmentsService.listMine(); 
      const mapped = (rows || [])
        .filter(a => a.estado !== "CANCELADA")
        .map((a) => {
          const { fecha, hora } = formatParts(a.date);
          return {
            id: a.id,
            fecha,
            hora,
            fechaRaw: a.date,
            servicioNombre: a.serviceNombre,
            mascotaNombre: a.petNombre,
            medicoNombre: a.doctorNombre || (a.doctorId ? "Asignado" : "-"),
            estado: a.estado,
            notas: a.notas || "",
            diagnostico: a.diagnostico || "",
            tratamiento: a.tratamiento || "",
          };
        });
      setItems(mapped);
    } catch (err) {
      toast.fire({ icon: "error", title: err?.message || "Error al cargar tus citas" });
      setItems([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  const total = useMemo(() => items.length, [items]);
  const goBack = () => navigate(-1);
  const goCreate = () => navigate("/agendar-cita");

  const askCancel = (appt) => setConfirm({ open: true, mode: "cancel", appt });

  const askReprogram = (appt) => setConfirm({ open: true, mode: "reprogram", appt });

  const closeConfirm = () => setConfirm({ open: false, mode: null, appt: null });

  const doConfirm = async () => {
    const { mode, appt } = confirm;
    if (!appt) return;

    try {
      if (mode === "cancel") {
        await AppointmentsService.cancel(appt.id);
        setItems(prev => prev.filter(i => i.id !== appt.id));
        toast.fire({ icon: "success", title: "Cita cancelada" });
        closeConfirm();
      } else if (mode === "reprogram") {
        closeConfirm();
        navigate("/agendar-cita", { state: { appointment: appt } });
      }
    } catch (err) {
      toast.fire({ icon: "error", title: err?.message || "No se pudo completar la acción" });
    }
  };

  if (loading) return <section className="container py-4">Cargando…</section>;

  const confirmTitle =
    confirm.mode === "cancel" ? "Cancelar cita"
    : confirm.mode === "reprogram" ? "Reprogramar cita"
    : "Confirmar";

  const confirmMessage =
    confirm.mode === "cancel" ? (
      <>
        ¿Estás seguro de <strong>cancelar</strong> la cita del{" "}
        <strong>{confirm.appt?.fecha}</strong> a las <strong>{confirm.appt?.hora}</strong> para{" "}
        <strong>{confirm.appt?.mascotaNombre}</strong>? Esta acción no se puede deshacer.
      </>
    ) : confirm.mode === "reprogram" ? (
      <>
        Vas a <strong>reprogramar</strong> la cita del{" "}
        <strong>{confirm.appt?.fecha}</strong> a las <strong>{confirm.appt?.hora}</strong> para{" "}
        <strong>{confirm.appt?.mascotaNombre}</strong>. Continuar te llevará al formulario.
      </>
    ) : (
      "¿Seguro que deseas continuar?"
    );

  const confirmVariant = confirm.mode === "cancel" ? "danger" : "primary";
  const confirmLabel = confirm.mode === "cancel" ? "Cancelar cita" : "Continuar";
  const cancelLabel = "Volver";

  return (
    <section className="container py-4 account-page">
      <header className="d-flex align-items-center justify-content-between mb-3">
        <div className="d-flex align-items-center gap-2">
          <Button variant="outline-secondary" size="sm" onClick={goBack}>
            <FaArrowLeft className="me-1" /> Volver
          </Button>
          <h1 className="h3 m-0">
            Mis citas <Badge bg="secondary">{total}</Badge>
          </h1>
        </div>
        <Button variant="primary" onClick={goCreate}>
          <FaPlus className="me-2" />
          Agendar cita
        </Button>
      </header>

      {items.length === 0 ? (
        <div className="alert alert-info d-flex align-items-center justify-content-between">
          <span className="me-2 mb-0">Aún no tienes citas agendadas.</span>
        </div>
      ) : (
        <Table responsive bordered hover>
          <thead className="table-light">
            <tr>
              <th>Fecha</th>
              <th>Hora</th>
              <th>Servicio</th>
              <th>Mascota</th>
              <th>Médico</th>
              <th>Estado</th>
              <th style={{ width: 220 }}>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {items.map((a) => {
              const futura24 = isFutureMoreThan24hFromStr(a.fechaRaw);
              const pasada = isPastFromStr(a.fechaRaw);
              const estadoBadge = pasada && a.estado === "PENDIENTE" ? "secondary" : "primary";
              const estadoLabel = pasada && a.estado === "PENDIENTE" ? "realizada" : a.estado;

              return (
                <tr key={a.id}>
                  <td>{a.fecha}</td>
                  <td>{a.hora}</td>
                  <td>{a.servicioNombre}</td>
                  <td>{a.mascotaNombre}</td>
                  <td>{a.medicoNombre || "-"}</td>
                  <td>
                    <Badge bg={estadoBadge}>{estadoLabel}</Badge>
                  </td>
                  <td className="text-center">
                    {/* Solo para próximas > 24h */}
                    {futura24 ? (
                      <>
                        <Button
                          size="sm"
                          variant="outline-secondary"
                          className="me-2"
                          onClick={() => askReprogram(a)}
                          title="Reprogramar"
                        >
                          <FaEdit /> <span className="ms-1">Reprogramar</span>
                        </Button>
                        <Button
                          size="sm"
                          variant="outline-danger"
                          onClick={() => askCancel(a)}
                          title="Cancelar"
                        >
                          <FaTrash /> <span className="ms-1">Cancelar</span>
                        </Button>
                      </>
                    ) : (
                      <span className="text-muted small">No disponible</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </Table>
      )}

      {/* Diálogo de confirmación */}
      <ConfirmDialog
        show={confirm.open}
        title={confirmTitle}
        message={confirmMessage}
        confirmLabel={confirmLabel}
        confirmVariant={confirmVariant}
        cancelLabel={cancelLabel}
        onConfirm={doConfirm}
        onClose={closeConfirm}
      />
    </section>
  );
}