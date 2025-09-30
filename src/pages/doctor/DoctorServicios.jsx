// src/pages/doctor/DoctorServicios.jsx
import React from "react";
import { Card, Button } from "react-bootstrap";
import { FaArrowLeft, FaUserMd } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import "../account/account-pages.css";

export default function DoctorServicios() {
  const navigate = useNavigate();
  const goBack = () => navigate("/mi-cuenta");

  const servicios = [
    { id: "consulta", nombre: "Consulta médica", turno: "09:00 — 18:30" },
  ];

  return (
    <section className="container py-4 account-page">
      <header className="page-header">
        <div className="d-flex align-items-center gap-2">
          <Button variant="outline-secondary" size="sm" onClick={goBack}>
            <FaArrowLeft className="me-1" /> Volver
          </Button>
          <h1 className="h3 m-0">Servicios asignados</h1>
        </div>
        <div />
      </header>

      <div className="row g-3">
        {servicios.map(s => (
          <div className="col-md-6 col-lg-4" key={s.id}>
            <Card>
              <Card.Body className="d-flex align-items-start gap-3">
                <div className="fs-3 text-primary"><FaUserMd /></div>
                <div>
                  <h5 className="mb-1">{s.nombre}</h5>
                  <div className="text-muted">Turno: {s.turno}</div>
                </div>
              </Card.Body>
            </Card>
          </div>
        ))}
      </div>
    </section>
  );
}