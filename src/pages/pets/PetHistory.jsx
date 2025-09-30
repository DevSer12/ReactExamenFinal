// src/pages/pets/PetHistory.jsx
import React, { useEffect, useMemo, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Card, Table, Badge, Button } from "react-bootstrap";
import { PetsService } from "../../services/pets.service";
import { AppointmentsService } from "../../services/appointments.service";
import { FaPrint, FaArrowLeft } from "react-icons/fa";

function toLocalDate(dateStr) {
  return new Date(String(dateStr).replace(" ", "T"));
}
function formatPartsFromDateStr(dateStr) {
  const d = toLocalDate(dateStr);
  const fecha = d.toLocaleDateString();
  const hora = d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  return { fecha, hora };
}
function byDateDesc(a, b) {
  const ta = toLocalDate(a.date).getTime();
  const tb = toLocalDate(b.date).getTime();
  return tb - ta;
}

export default function PetHistory() {
  const { petId } = useParams();
  const [pet, setPet] = useState(null);
  const [appts, setAppts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      setLoading(true);
      const [p, citas] = await Promise.all([
        PetsService.get(petId),
        AppointmentsService.list(),
      ]);
      setPet(p || null);

      const mine = (citas || []).filter(c => String(c.petId) === String(petId));

      const normalized = mine.map(a => {
        const { fecha, hora } = a.fecha && a.hora
          ? { fecha: a.fecha, hora: a.hora }
          : formatPartsFromDateStr(a.date);

        return {
          ...a,
          fecha,
          hora,
          servicioNombre: a.serviceNombre,
          medicoNombre: a.doctorNombre || (a.doctorId ? "Asignado" : "-"),
          mascotaNombre: a.petNombre,
        };
      });

      setAppts(normalized.sort(byDateDesc));
      setLoading(false);
    })();
  }, [petId]);

  const stats = useMemo(() => {
    const total = appts.length;
    const ultima = appts[0] || null;
    const consultas = appts.filter(a =>
      String(a.serviceNombre || "").toLowerCase().includes("consulta")
    ).length;
    return { total, ultima, consultas };
  }, [appts]);

  if (loading) return <section className="container py-4">Cargando…</section>;

  if (!pet) {
    return (
      <section className="container py-4">
        <div className="alert alert-danger">Mascota no encontrada.</div>
        <Link className="btn btn-outline-secondary" to="/mis-mascotas">
          <FaArrowLeft className="me-2" /> Volver
        </Link>
      </section>
    );
  }

  const printPage = () => window.print();

  return (
    <section className="container py-4">
      <header className="d-flex align-items-center justify-content-between mb-3">
        <div>
          <h1 className="h3 m-0">Historia clínica — {pet.nombre}</h1>
          <div className="text-muted">
            {pet.especie} {pet.raza ? `· ${pet.raza}` : ""} {pet.color ? `· ${pet.color}` : ""}
          </div>
        </div>
        <div className="d-flex gap-2">
          <Link className="btn btn-outline-secondary" to="/mis-mascotas">
            <FaArrowLeft className="me-2" /> Volver
          </Link>
          <Button variant="outline-primary" onClick={printPage}>
            <FaPrint className="me-2" /> Imprimir
          </Button>
        </div>
      </header>

      {/* Resumen */}
      <div className="row g-3 mb-3">
        <div className="col-md-4">
          <Card>
            <Card.Body>
              <div className="text-muted">Citas totales</div>
              <div className="h4 m-0">{stats.total}</div>
            </Card.Body>
          </Card>
        </div>
        <div className="col-md-4">
          <Card>
            <Card.Body>
              <div className="text-muted">Consultas médicas</div>
              <div className="h4 m-0">{stats.consultas}</div>
            </Card.Body>
          </Card>
        </div>
        <div className="col-md-4">
          <Card>
            <Card.Body>
              <div className="text-muted">Última atención</div>
              <div className="h6 m-0">
                {stats.ultima ? (
                  <>
                    {stats.ultima.fecha} — {stats.ultima.hora}{" "}
                    <span className="text-muted">· {stats.ultima.servicioNombre}</span>
                  </>
                ) : (
                  <span className="text-muted">Sin registros</span>
                )}
              </div>
            </Card.Body>
          </Card>
        </div>
      </div>

      {/* Historial completo */}
      <Card>
        <Card.Header className="bg-white">
          <strong>Historial de atenciones</strong>
        </Card.Header>
        <Card.Body className="p-0">
          {appts.length === 0 ? (
            <div className="p-3 text-muted">No hay atenciones registradas para esta mascota.</div>
          ) : (
            <Table responsive bordered hover className="mb-0">
              <thead className="table-light">
                <tr>
                  <th>Fecha</th>
                  <th>Hora</th>
                  <th>Servicio</th>
                  <th>Médico</th>
                  <th>Diagnóstico</th>
                  <th>Tratamiento</th>
                  <th>Notas</th>
                  <th>Estado</th>
                </tr>
              </thead>
              <tbody>
                {appts.map(a => {
                  const realizada = toLocalDate(`${a.fecha} ${a.hora}:00`) < new Date();
                  return (
                    <tr key={a.id}>
                      <td>{a.fecha}</td>
                      <td>{a.hora}</td>
                      <td>{a.servicioNombre}</td>
                      <td>{a.medicoNombre || "-"}</td>
                      <td>{a.diagnostico || "-"}</td>
                      <td>{a.tratamiento || "-"}</td>
                      <td>{a.notas || "-"}</td>
                      <td>
                        <Badge bg={realizada ? "secondary" : "primary"}>
                          {realizada ? "realizada" : a.estado || "pendiente"}
                        </Badge>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </Table>
          )}
        </Card.Body>
      </Card>
    </section>
  );
}