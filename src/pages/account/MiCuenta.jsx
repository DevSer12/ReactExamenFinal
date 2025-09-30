// src/pages/account/MiCuenta.jsx
import React, { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaPaw, FaCalendarAlt, FaPlus } from "react-icons/fa";
import "./MiCuenta.css";

import { PetsService } from "../../services/pets.service";
import { AppointmentsService } from "../../services/appointments.service";
import { DoctorsService } from "../../services/doctors.service";
import { UserService } from "../../services/user.service";
import { toast } from "../../lib/toast";

function getRoleSafe() {
  const r = (UserService.getRole && UserService.getRole()) || localStorage.getItem("cv_role") || "CLIENTE";
  return String(r).toLowerCase();
}

function getInitialsFromUser(u) {
  const name = `${u?.firstName ?? ""} ${u?.lastName ?? ""}`.trim() || u?.nombre || "";
  if (!name) return "CV";
  const parts = name.trim().split(/\s+/).slice(0, 2);
  return parts.map((p) => p[0]?.toUpperCase() || "").join("") || "CV";
}

export default function MiCuenta() {
  const navigate = useNavigate();
  const role = getRoleSafe();

  const [status, setStatus] = useState("loading");
  const [error, setError] = useState(null);

  const [user, setUser] = useState(null);
  const [petsCount, setPetsCount] = useState(0);
  const [appointmentsCount, setAppointmentsCount] = useState(0);

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        setStatus("loading");

        const token = UserService.getToken();
        if (!token) {
          setStatus("error");
          navigate("/login");
          return;
        }
  
        const u = UserService.get() || null;
        setUser(u);
  
        if (role === "medico") {
          let todays = [];
          try {
            todays = await DoctorsService.appointmentsToday();
          } catch (err) {
            const msg = String(err?.message || "");
            if (/401|Unauthorized|TOKEN/i.test(msg)) {
              navigate("/login");
              return;
            }
            todays = [];
          }
          if (!alive) return;
          setAppointmentsCount(Array.isArray(todays) ? todays.length : 0);
          setPetsCount(0);
        } else {
          const [pets, appts] = await Promise.all([PetsService.list(), AppointmentsService.listMine()]);
          if (!alive) return;
          setPetsCount((pets || []).length);
          setAppointmentsCount((appts || []).length);
        }
  
        setStatus("ready");
      } catch (e) {
        if (!alive) return;
        setError("No se pudo cargar tu información.");
        setStatus("error");
      }
    })();
    return () => { alive = false; };
  }, [role]);

  const initials = useMemo(() => getInitialsFromUser(user), [user]);

  const goAgendar = () => {
    if (role === "medico") {
      navigate("/medico/citas");
      return;
    }
    if (petsCount <= 0) {
      toast.fire({ icon: "warning", title: "Primero debes registrar una mascota" });
      navigate("/mis-mascotas");
      return;
    }
    navigate("/agendar-cita");
  };

  return (
    <section className="micuenta container" aria-labelledby="micuenta-heading">
      <header className="micuenta__header">
        <h1 id="micuenta-heading" className="micuenta__title">Mi cuenta</h1>
        <p className="micuenta__subtitle">¿Qué te gustaría hacer hoy?</p>
      </header>

      {status === "error" && (
        <div className="mc-alert" role="alert" aria-live="assertive">
          {error}
        </div>
      )}

      <div className="micuenta__grid">
        {/* Columna principal */}
        <div className="micuenta__main">
          <h2 className="sr-only">Acciones rápidas</h2>
          <div className="micuenta__actions" role="list">
            {status === "loading" ? (
              <>
                <SkeletonCard />
                {role !== "medico" && (<><SkeletonCard /><SkeletonCard wide /></>)}
              </>
            ) : role === "medico" ? (
              <>
                <StatCard
                  to="/medico/citas"
                  icon={<FaCalendarAlt aria-hidden />}
                  title="Citas"
                  text="Gestiona tus atenciones de hoy."
                  value={appointmentsCount}
                />
                <ActionCard
                  to="/medico/servicios"
                  icon={<FaPaw aria-hidden />}
                  title="Servicios"
                  text="Consulta tus servicios asignados."
                />
                <ActionCard
                  to="/medico/horarios"
                  icon={<FaCalendarAlt aria-hidden />}
                  title="Horarios"
                  text="Calendario de citas por día."
                />
              </>
            ) : (
              <>
                <StatCard
                  to="/mis-mascotas"
                  icon={<FaPaw aria-hidden />}
                  title="Mascotas"
                  text="Administra tus mascotas"
                  value={petsCount}
                />
                <StatCard
                  to="/mis-citas"
                  icon={<FaCalendarAlt aria-hidden />}
                  title="Citas"
                  text="Consulta tus citas."
                  value={appointmentsCount}
                />
                <ActionCard
                  onClick={goAgendar}
                  icon={<FaPlus aria-hidden />}
                  title="Agendar una cita"
                  text="Reserva tu siguiente atención."
                />
              </>
            )}
          </div>
        </div>

        {/* Sidebar: datos del usuario */}
        <aside className="micuenta__aside" aria-labelledby="perfil-heading">
          <h2 id="perfil-heading" className="sr-only">Datos del usuario</h2>
          {status === "loading" ? (
            <ProfileSkeleton />
          ) : (
            <ProfileCard
              initials={initials}
              nombre={`${user?.firstName ?? ""} ${user?.lastName ?? ""}`.trim() || user?.nombre || "Usuario"}
              email={user?.email}
              telefono={user?.phone}
              documentType={user?.documentType}
              documentNumber={user?.documentNumber}
            />
          )}
        </aside>
      </div>
    </section>
  );
}

function StatCard({ to, icon, title, text, value = 0 }) {
  const display = Number.isFinite(value) ? value : 0;
  return (
    <Link to={to} className="mc-card mc-card--light" role="listitem" aria-label={`${title}, ${display} elementos`}>
      <div className="mc-card__icon">{icon}</div>
      <div className="mc-card__body">
        <h3 className="mc-card__title">{title}</h3>
        <p className="mc-card__text">{text}</p>
      </div>
      <span className="mc-pill" aria-hidden>{display}</span>
    </Link>
  );
}

function ActionCard({ to, onClick, icon, title, text }) {
  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className="mc-card mc-card--primary text-start"
        role="listitem"
        aria-label={`${title}. ${text}`}
      >
        <div className="mc-card__icon">{icon}</div>
        <div className="mc-card__body">
          <h3 className="mc-card__title">{title}</h3>
          <p className="mc-card__text">{text}</p>
        </div>
        <span className="mc-pill" aria-hidden>→</span>
      </button>
    );
  }
  return (
    <Link
      to={to}
      className="mc-card mc-card--primary"
      role="listitem"
      aria-label={`${title}. ${text}`}
    >
      <div className="mc-card__icon">{icon}</div>
      <div className="mc-card__body">
        <h3 className="mc-card__title">{title}</h3>
        <p className="mc-card__text">{text}</p>
      </div>
      <span className="mc-pill" aria-hidden>→</span>
    </Link>
  );
}

function ProfileCard({ initials, nombre, email, telefono, documentType, documentNumber }) {
  return (
    <div className="mc-profile" role="region" aria-label="Información del usuario">
      <div className="mc-profile__header">
        <div className="mc-avatar" aria-hidden>{initials}</div>
        <div>
          <p className="mc-overline">Perfil</p>
          <h3 className="mc-profile__name">{nombre}</h3>
          <div className="mc-profile__email">
            {email ? <a href={`mailto:${email}`} className="mc-link">{email}</a> : "-"}
          </div>
        </div>
      </div>

      <dl className="mc-profile__info">
        <div className="mc-row">
          <dt className="mc-label">Celular</dt>
          <dd className="mc-value">{telefono || "-"}</dd>
        </div>
        <div className="mc-row">
          <dt className="mc-label">Documento</dt>
          <dd className="mc-value">
            {documentType && documentNumber ? `${documentType}: ${documentNumber}` : "-"}
          </dd>
        </div>
      </dl>

      <div className="mc-profile__actions">
        <Link className="btn-outline" to="/mi-perfil">Editar información</Link>
      </div>
    </div>
  );
}

function SkeletonCard({ wide = false }) {
  return (
    <div className={`mc-card ${wide ? "mc-card--wide" : ""} is-skeleton`} aria-hidden>
      <div className="mc-card__icon shimmer"> </div>
      <div className="mc-card__body">
        <div className="shimmer line w-60"> </div>
        <div className="shimmer line w-90"> </div>
      </div>
      <span className="mc-pill shimmer"> </span>
    </div>
  );
}

function ProfileSkeleton() {
  return (
    <div className="mc-profile is-skeleton" aria-hidden>
      <div className="mc-profile__header">
        <div className="mc-avatar shimmer"> </div>
        <div style={{ flex: 1 }}>
          <div className="shimmer line w-30"> </div>
          <div className="shimmer line w-50"> </div>
        </div>
      </div>
      <div className="shimmer line w-40"> </div>
      <div className="shimmer line w-80" style={{ marginTop: 8 }}> </div>
      <div className="btn-outline shimmer" style={{ marginTop: 12 }}> </div>
    </div>
  );
}