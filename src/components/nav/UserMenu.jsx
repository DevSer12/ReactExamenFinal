import React from "react";
import { Dropdown } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import { AuthService } from "../../services/auth.service";
import { FaIdBadge, FaSignOutAlt } from "react-icons/fa";
import "./UserMenu.css";

export default function UserMenu() {
  const navigate = useNavigate();
  const name = AuthService.getDisplayName();
  const role = AuthService.getRole();

  const handleLogout = () => {
    AuthService.logout();
    navigate("/");
  };

  const accountHref = role === "medico" ? "/medico/citas" : "/mi-cuenta";

  return (
    <Dropdown align="end">
      <Dropdown.Toggle
        id="user-menu"
        variant="light"
        className="usermenu-toggle rounded-pill px-3 fw-semibold"
      >
        {name}
      </Dropdown.Toggle>

      <Dropdown.Menu>
        <Dropdown.Item as={Link} to={accountHref}>
          <FaIdBadge className="me-2" /> Mi cuenta
        </Dropdown.Item>
        <Dropdown.Divider />
        <Dropdown.Item onClick={handleLogout}>
          <FaSignOutAlt className="me-2" /> Cerrar sesión
        </Dropdown.Item>
      </Dropdown.Menu>
    </Dropdown>
  );
}
