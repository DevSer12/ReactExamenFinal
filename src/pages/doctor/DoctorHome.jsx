// src/pages/doctor/DoctorHome.jsx
import React from "react";
import { Link } from "react-router-dom";
import { FaCalendarCheck, FaUserMd, FaCalendarAlt } from "react-icons/fa";
import "../account/account-pages.css";

function CardLink({ to, icon, title, text }) {
  return (
    <Link to={to} className="mc-card mc-card--primary account-page-card text-decoration-none">
      <div className="mc-card__icon">{icon}</div>
      <div className="mc-card__body">
        <h3 className="mc-card__title">{title}</h3>
        <p className="mc-card__text">{text}</p>
      </div>
      <span className="mc-pill" aria-hidden>→</span>
    </Link>
  );
}

export default function DoctorHome() {
  return (
    <section className="container py-4 account-page">
      <header className="page-header">
        <h1 className="h3 m-0">Mi cuenta (Médico)</h1>
        <div />
      </header>

      <div className="d-grid" style={{ gap: "1rem", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))" }}>
        <CardLink
          to="/medico/citas"
          icon={<FaCalendarCheck aria-hidden />}
          title="Citas"
          text="Atiende, cancela o marca no asistidas."
        />
        <CardLink
          to="/medico/servicios"
          icon={<FaUserMd aria-hidden />}
          title="Servicios"
          text="Servicios asignados y turno de atención."
        />
        <CardLink
          to="/medico/horarios"
          icon={<FaCalendarAlt aria-hidden />}
          title="Horarios"
          text="Calendario de citas por día (30 días)."
        />
      </div>
    </section>
  );
}