// src/components/layout/Navbar.jsx
import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import "./Navbar.css";
import logo from "/src/assets/img/logo.jpg";
import { AuthService } from "../../services/auth.service"; // usa el servicio que definimos
import { Dropdown } from "react-bootstrap";
import { FaIdBadge, FaSignOutAlt } from "react-icons/fa";

export default function Navbar() {
  const [logged, setLogged] = useState(AuthService.isAuthenticated());
  const [name, setName] = useState(AuthService.getDisplayName());
  const navigate = useNavigate();

  useEffect(() => {
    const onChange = () => {
      setLogged(AuthService.isAuthenticated());
      setName(AuthService.getDisplayName());
    };
    window.addEventListener("auth:changed", onChange);
    window.addEventListener("storage", onChange);
    return () => {
      window.removeEventListener("auth:changed", onChange);
      window.removeEventListener("storage", onChange);
    };
  }, []);

  const handleLogout = () => {
    AuthService.logout();
    navigate("/");
  };

  return (
    <div className="navbar-container">
      <nav className="navbar">
        <div className="navbar-logo">
          <Link to="/">
            <img src={logo} alt="Logo HeyVet" />
          </Link>
        </div>
        <div className="navbar-links">
          <Link to="/sobre-nosotros">Sobre nosotros</Link>
          <Link to="/servicios">Servicios</Link>
        </div>

        {/* Botón login / menú usuario */}
        {logged ? (
          <Dropdown align="end">
            <Dropdown.Toggle
              id="user-menu"
              variant="light"
              className="login-button"
            >
              {name}
            </Dropdown.Toggle>
            <Dropdown.Menu>
              <Dropdown.Item as={Link} to="/mi-cuenta">
                <FaIdBadge className="me-2" /> Mi cuenta
              </Dropdown.Item>
              <Dropdown.Divider />
              <Dropdown.Item onClick={handleLogout}>
                <FaSignOutAlt className="me-2" /> Cerrar sesión
              </Dropdown.Item>
            </Dropdown.Menu>
          </Dropdown>
        ) : (
          <Link to="/login" className="login-button">
            Iniciar sesión
          </Link>
        )}
      </nav>
    </div>
  );
}
