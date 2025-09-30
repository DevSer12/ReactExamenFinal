// src/pages/doctor/DoctorHorarios.jsx
import React, { useEffect, useMemo, useState } from "react";
import { Card, Button, Table, Badge } from "react-bootstrap";
import { FaArrowLeft, FaCalendarAlt } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { DoctorsService } from "../../services/doctors.service";
import { toast } from "../../lib/toast";
import "../account/account-pages.css";

function addDays(base, n) {
  const d = new Date(base);
  d.setDate(d.getDate() + n);
  return d;
}
function ymd(d) {
  return d.toLocaleDateString("en-CA");
}
function toLocalDate(dateStr) {
  return new Date(String(dateStr).replace(" ", "T"));
}
function hhmm(dateStr) {
  const d = toLocalDate(dateStr);
  return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

export default function DoctorHorarios() {
  const navigate = useNavigate();
  const goBack = () => navigate("/mi-cuenta");

  const [loading, setLoading] = useState(true);
  const [from] = useState(ymd(new Date()));
  const [to] = useState(ymd(addDays(new Date(), 29))); 
  const [items, setItems] = useState([]); 
  const [selectedDay, setSelectedDay] = useState(ymd(new Date()));

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        const rows = await DoctorsService.appointmentsRange(from, to);
        setItems(rows || []);
      } catch (e) {
        toast.fire({ icon: "error", title: "No se pudieron cargar los horarios" });
      } finally {
        setLoading(false);
      }
    })();
  }, [from, to]);

  const countByDay = useMemo(() => {
    const map = new Map();
    for (const a of items) {
      const day = ymd(toLocalDate(a.date));
      map.set(day, (map.get(day) || 0) + 1);
    }
    return map;
  }, [items]);

  const days = useMemo(() => {
    const arr = [];
    const start = new Date(from);
    for (let i = 0; i < 30; i++) arr.push(ymd(addDays(start, i)));
    return arr;
  }, [from]);

  const listSelected = useMemo(() => {
    return items
      .filter(a => ymd(toLocalDate(a.date)) === selectedDay)
      .sort((a, b) => toLocalDate(a.date) - toLocalDate(b.date));
  }, [items, selectedDay]);

  if (loading) return <section className="container py-4 account-page">Cargando…</section>;

  return (
    <section className="container py-4 account-page">
      <header className="page-header">
        <div className="d-flex align-items-center gap-2">
          <Button variant="outline-secondary" size="sm" onClick={goBack}>
            <FaArrowLeft className="me-1" /> Volver
          </Button>
          <h1 className="h3 m-0">Horarios (30 días)</h1>
        </div>
        <div />
      </header>

      {/* Calendario simple tipo grid */}
      <Card className="mb-3">
        <Card.Header className="bg-white d-flex align-items-center gap-2">
          <FaCalendarAlt /> <strong>Calendario</strong>
          <span className="text-muted ms-auto">Del {from} al {to}</span>
        </Card.Header>
        <Card.Body>
          <div
            className="d-grid"
            style={{
              gap: ".5rem",
              gridTemplateColumns: "repeat(7, minmax(120px,1fr))",
              overflowX: "auto",
            }}
          >
            {days.map(d => {
              const count = countByDay.get(d) || 0;
              const active = d === selectedDay;
              return (
                <button
                  key={d}
                  type="button"
                  onClick={() => setSelectedDay(d)}
                  className="btn"
                  style={{
                    border: active ? "2px solid #1d3557" : "1px solid #e0e0e0",
                    background: active ? "#e9f0f6" : "#fff",
                    textAlign: "left",
                  }}
                >
                  <div className="fw-semibold">{d}</div>
                  <div className="small text-muted">Citas: {count}</div>
                </button>
              );
            })}
          </div>
        </Card.Body>
      </Card>

      {/* Detalle del día seleccionado */}
      <Card>
        <Card.Header className="bg-white">
          <strong>Citas del {selectedDay}</strong>
        </Card.Header>
        <Card.Body className="p-0">
          {listSelected.length === 0 ? (
            <div className="p-3 text-muted">No hay citas para este día.</div>
          ) : (
            <Table responsive bordered hover className="mb-0">
              <thead className="table-light">
                <tr>
                  <th>Hora</th>
                  <th>Paciente</th>
                  <th>Servicio</th>
                  <th>Estado</th>
                </tr>
              </thead>
              <tbody>
                {listSelected.map(a => (
                  <tr key={a.id}>
                    <td>{hhmm(a.date)}</td>
                    <td>{a.petNombre}</td>
                    <td>{a.serviceNombre}</td>
                    <td>
                      <Badge bg={a.estado === "ATENDIDA" ? "secondary" : "primary"}>
                        {a.estado.toLowerCase()}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          )}
        </Card.Body>
      </Card>
    </section>
  );
}