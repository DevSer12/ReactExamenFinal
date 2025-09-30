// src/pages/NotFound.jsx
import React from "react";
import { Link } from "react-router-dom";
import errorImg from "../assets/img/404-error.svg"; 

export default function NotFound() {
  return (
    <section
      className="d-flex flex-column align-items-center justify-content-center text-center"
      style={{ minHeight: "80vh", padding: "2rem" }}
    >
      <div className="mb-4">
        <img
          src={errorImg}
          alt="Página no encontrada"
          style={{
            maxWidth: "400px",
            width: "100%",
            height: "auto",
          }}
        />
      </div>

      <h2 className="display-5 fw-bold mb-3">Página no encontrada</h2>
      <p className="text-muted mb-4">
        Lo sentimos, la página que buscas no existe o fue movida.
      </p>

      <Link to="/" className="btn btn-primary">
        Volver al inicio
      </Link>
    </section>
  );
}
