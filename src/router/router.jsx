// src/router/router.jsx
import React, { lazy } from "react";
import { createBrowserRouter } from "react-router-dom";

// Layout/base
import Layout from "../components/layout/Layout.jsx";
import NotFound from "../pages/NotFound.jsx";
import MiCuenta from "../pages/account/MiCuenta.jsx";

// Público / cliente
const Home = lazy(() => import("../pages/Home.jsx"));
const ServicesPage = lazy(() => import("../pages/ServicesPage.jsx"));
const AboutPage = lazy(() => import("../pages/AboutPage.jsx"));
const LoginPage = lazy(() => import("../pages/auth/LoginPage.jsx"));
const RegisterPage = lazy(() => import("../pages/auth/RegisterPage.jsx"));
const MisMascotas = lazy(() => import("../pages/pets/MisMascotas.jsx"));
const AgendarCita = lazy(() => import("../pages/appointments/AgendarCita.jsx"));
const MisCitas = lazy(() => import("../pages/appointments/MisCitas.jsx"));
const PetHistory = lazy(() => import("../pages/pets/PetHistory.jsx"));
const EditProfile = lazy(() => import("../pages/account/EditProfile.jsx"));

// Médico
const DoctorHome = lazy(() => import("../pages/doctor/DoctorHome.jsx"));
const DoctorCitas = lazy(() => import("../pages/doctor/DoctorCitas.jsx"));
const DoctorServicios = lazy(() => import("../pages/doctor/DoctorServicios.jsx"));
const DoctorHorarios = lazy(() => import("../pages/doctor/DoctorHorarios.jsx"));

function Lazy({ children }) {
  return (
    <React.Suspense fallback={<div style={{ padding: 24 }}>Cargando…</div>}>
      {children}
    </React.Suspense>
  );
}

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    errorElement: <NotFound />,
    children: [
      // Público
      { index: true, element: <Lazy><Home /></Lazy> },
      { path: "servicios", element: <Lazy><ServicesPage /></Lazy> },
      { path: "sobre-nosotros", element: <Lazy><AboutPage /></Lazy> },
      { path: "login", element: <Lazy><LoginPage /></Lazy> },
      { path: "registro", element: <Lazy><RegisterPage /></Lazy> },

      // Cuenta (cliente o redirección según rol dentro de MiCuenta)
      { path: "mi-cuenta", element: <MiCuenta /> },

      // Cliente
      { path: "mis-mascotas", element: <Lazy><MisMascotas /></Lazy> },
      { path: "historia/:petId", element: <Lazy><PetHistory /></Lazy> },
      { path: "mis-citas", element: <Lazy><MisCitas /></Lazy> },
      { path: "agendar-cita", element: <Lazy><AgendarCita /></Lazy> },
      { path: "mi-perfil", element: <Lazy><EditProfile /></Lazy> },

      // Médico
      {
        path: "medico",
        children: [
          { index: true, element: <Lazy><DoctorHome /></Lazy> },
          { path: "citas", element: <Lazy><DoctorCitas /></Lazy> },
          { path: "servicios", element: <Lazy><DoctorServicios /></Lazy> },
          { path: "horarios", element: <Lazy><DoctorHorarios /></Lazy> },
        ],
      },

      // 404 catch-all
      { path: "*", element: <NotFound /> },
    ],
  },
]);