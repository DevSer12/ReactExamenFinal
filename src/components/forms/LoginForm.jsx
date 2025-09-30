import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './LoginForm.css';
import { AuthService } from "../../services/auth.service";
import { toast } from "../../lib/toast";

const LoginForm = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await AuthService.login(email, password);
      toast.fire({ icon: "success", title: "Sesión iniciada" });
      navigate("/mi-cuenta");
    } catch (err) {
      toast.fire({ icon: "error", title: "Credenciales inválidas" });
    }
  };

  return (
    <div className="oe_website_login_container">
      <form className="oe_login_form" onSubmit={handleSubmit}>
        
        
        <div className="mb-3 field-login">
          <label htmlFor="login" className="form-label">Correo electrónico</label>
          <input
            type="email"
            placeholder="Email"
            id="login"
            required
            autoComplete="username"
            autoFocus
            value={email}
            onChange={(e) => setEmail(e.target.value.toLowerCase())}
            className="form-control"
          />
        </div>

        <div className="mb-3">
          <label htmlFor="password" className="form-label">Contraseña</label>
          <input
            type="password"
            placeholder="Contraseña"
            id="password"
            required
            autoComplete="current-password"
            maxLength="4096"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="form-control"
          />
        </div>

        <div className="clearfix oe_login_buttons text-center gap-1 d-grid mb-1 pt-3">
          <button type="submit" className="btn btn-primary">
            Iniciar sesión
          </button>
          
          <div className="justify-content-between mt-2 d-flex small gap-3">
            <a href="/registro" onClick={(e) => {
              e.preventDefault();
              navigate('/registro');
            }}>
              ¿No tiene una cuenta?
            </a>
            <a href="/restablecer-contrasena" onClick={(e) => {
              e.preventDefault();
              navigate('/restablecer-contrasena');
            }}>
              Restablecer contraseña
            </a>
          </div>
        </div>
      </form>
    </div>
  );
};

export default LoginForm;