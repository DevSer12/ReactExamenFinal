// src/pages/doctor/DoctorCitas.jsx
import React, { useEffect, useMemo, useState } from "react";
import { Table, Badge, Button, Modal } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { FaCheck, FaTimes, FaUserSlash, FaArrowLeft } from "react-icons/fa";
import { DoctorsService } from "../../services/doctors.service";
import ConfirmDialog from "../../components/ui/ConfirmDialog";
import AtencionForm from "../../components/doctor/AtencionForm";
import { toast } from "../../lib/toast";
import "../account/account-pages.css";

function toLocalDate(dateStr) {
  return new Date(String(dateStr).replace(" ", "T"));
}
function formatParts(dateStr) {
  const d = toLocalDate(dateStr);
  return {
    fecha: d.toLocaleDateString(),
    hora: d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
  };
}

export default function DoctorCitas() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const [confirm, setConfirm] = useState({ open: false, mode: null, appt: null });
  const [attend, setAttend] = useState({ open: false, appt: null, submitting: false });

  const navigate = useNavigate();
  const goBack = () => navigate("/mi-cuenta");

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        const rows = await DoctorsService.appointmentsToday();
        const mapped = (rows || []).map(a => {
          const { fecha, hora } = formatParts(a.date);
          return {
            ...a,
            fecha,
            hora,
          };
        });
        setItems(mapped);
      } catch (e) {
        toast.fire({ icon: "error", title: "No se pudieron cargar las citas de hoy" });
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const total = useMemo(() => items.length, [items]);

  const askCancel = (appt) => setConfirm({ open: true, mode: "cancel", appt });
  const askNoShow = (appt) => setConfirm({ open: true, mode: "noshow", appt });
  const closeConfirm = () => setConfirm({ open: false, mode: null, appt: null });

  const doConfirm = async () => {
    const { mode, appt } = confirm;
    if (!appt) return;
    try {
      if (mode === "cancel") {
        await DoctorsService.cancel(appt.id);
        setItems(prev => prev.filter(i => i.id !== appt.id));
        toast.fire({ icon: "success", title: "Cita cancelada" });
      } else if (mode === "noshow") {
        await DoctorsService.noShow(appt.id);
        setItems(prev => prev.map(i => i.id === appt.id ? { ...i, estado: "NO_SHOW" } : i));
        toast.fire({ icon: "info", title: "Marcada como no asistida" });
      }
    } catch (e) {
      toast.fire({ icon: "error", title: "No se pudo completar la acción" });
    } finally {
      closeConfirm();
    }
  };

  const openAttend = (appt) => setAttend({ open: true, appt, submitting: false });
  const closeAttend = () => setAttend({ open: false, appt: null, submitting: false });

  const saveAttend = async (values) => {
    if (!attend.appt) return;
    try {
      setAttend(s => ({ ...s, submitting: true }));
      await DoctorsService.attend(attend.appt.id, values);
      setItems(prev => prev.map(i => i.id === attend.appt.id ? { ...i, estado: "ATENDIDA", ...values } : i));
      toast.fire({ icon: "success", title: "Atención registrada" });
      closeAttend();
    } catch (e) {
      toast.fire({ icon: "error", title: "No se pudo registrar la atención" });
      setAttend(s => ({ ...s, submitting: false }));
    }
  };

  if (loading) return <section className="container py-4 account-page">Cargando…</section>;

  const confirmTitle =
    confirm.mode === "cancel" ? "Cancelar cita"
    : confirm.mode === "noshow" ? "Marcar como no asistida"
    : "Confirmar";

  const confirmMessage =
    confirm.mode === "cancel" ? "¿Seguro que deseas cancelar esta cita?"
    : confirm.mode === "noshow" ? "¿Confirmas que el paciente no se presentó?"
    : "¿Deseas continuar?";

  const confirmVariant = confirm.mode === "cancel" ? "danger" : "primary";
  const confirmLabel = confirm.mode === "cancel" ? "Cancelar" : "Confirmar";

  return (
    <section className="container py-4 account-page">
      <header className="page-header">
        <div className="d-flex align-items-center gap-2">
          <Button variant="outline-secondary" size="sm" onClick={goBack}>
            <FaArrowLeft className="me-1" /> Volver
          </Button>
          <h1 className="h3 m-0">Citas (hoy) <Badge bg="secondary">{total}</Badge></h1>
        </div>
        <div />
      </header>

      {items.length === 0 ? (
        <div className="alert alert-info d-flex justify-content-between">
          <span>Hoy no tienes citas agendadas.</span>
        </div>
      ) : (
        <Table responsive bordered hover>
          <thead className="table-light">
            <tr>
              <th>Hora</th>
              <th>Paciente</th>
              <th>Servicio</th>
              <th>Estado</th>
              <th style={{ width: 260 }}>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {items.map(a => (
              <tr key={a.id}>
                <td>{a.hora}</td>
                <td>{a.petNombre}</td>
                <td>{a.serviceNombre}</td>
                <td>
                  <Badge bg={a.estado === "ATENDIDA" ? "secondary" : "primary"}>
                    {a.estado.toLowerCase()}
                  </Badge>
                </td>
                <td className="text-center">
                  <Button
                    size="sm"
                    className="me-2"
                    variant="success"
                    onClick={() => openAttend(a)}
                    title="Registrar atención"
                  >
                    <FaCheck className="me-1" /> Atender
                  </Button>
                  <Button
                    size="sm"
                    className="me-2"
                    variant="outline-danger"
                    onClick={() => setConfirm({ open: true, mode: "cancel", appt: a })}
                    title="Cancelar"
                  >
                    <FaTimes className="me-1" /> Cancelar
                  </Button>
                  <Button
                    size="sm"
                    variant="outline-secondary"
                    onClick={() => setConfirm({ open: true, mode: "noshow", appt: a })}
                    title="No se presentó"
                  >
                    <FaUserSlash className="me-1" /> No se presentó
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}

      {/* Modal de atención */}
      <Modal show={attend.open} onHide={closeAttend} centered>
        <Modal.Header closeButton>
          <Modal.Title>Registrar atención</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <AtencionForm initial={attend.appt || {}} onSubmit={saveAttend} submitting={attend.submitting} />
        </Modal.Body>
      </Modal>

      {/* Confirmación */}
      <ConfirmDialog
        show={confirm.open}
        title={confirmTitle}
        message={confirmMessage}
        confirmLabel={confirmLabel}
        confirmVariant={confirmVariant}
        cancelLabel="Volver"
        onConfirm={doConfirm}
        onClose={closeConfirm}
      />
    </section>
  );
}