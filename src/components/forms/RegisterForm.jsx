import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './RegisterForm.css';
import { AuthService } from "../../services/auth.service";
import { toast } from "../../lib/toast";
import { useNavigate } from "react-router-dom";

const RegisterPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    documentType: '',
    documentNumber: '',
    email: '',
    phone: '',
    discoverySource: '',
    discoveryDetail: '',
    password: '',
    confirmPassword: ''
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);


  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await AuthService.register(formData);
  
      toast.fire({
        icon: "success",
        title: "Registro exitoso",
      });
  
      navigate("/mi-cuenta");
    } catch (err) {
      const msg = err?.message || "Error al registrar.";
      toast.fire({
        icon: "error",
        title: /correo|documento|registrad/i.test(msg)
          ? "Correo o documento ya registrados"
          : msg,
      });
    }
  };

  return (
    <div className="register-container">
      <div className="register-image-container">
        <img 
          src="/src/assets/img/auth_signup.png" 
          alt="Perro en consulta" 
          className="register-image"
        />
      </div>

      <form className="register-form" onSubmit={handleSubmit}>
        <div className="register-header">
          <h3 className="mb-4">Estás a un paso de darle el mejor cuidado a tu mascota.</h3>
          <h3>Completa tus datos.</h3>
          <span className="required-fields">*Datos obligatorios</span>
        </div>

        {/* Imágenes para móvil y tablet */}
        <div className="register-mobile-image">
          <img 
            src="/images/auth_signup_mobile.png" 
            alt="Perro en consulta móvil" 
            className="register-image"
          />
        </div>

        <div className="row">
          {/* Nombre y Apellido */}
          <div className="form-group col-lg-6 col-md-12">
            <label htmlFor="firstName">Nombre(s) *</label>
            <input
              type="text"
              id="firstName"
              name="firstName"
              value={formData.firstName}
              onChange={handleChange}
              placeholder="Ej: José Miguel"
              required
            />
          </div>

          <div className="form-group col-lg-6 col-md-12">
            <label htmlFor="lastName">Apellido(s) *</label>
            <input
              type="text"
              id="lastName"
              name="lastName"
              value={formData.lastName}
              onChange={handleChange}
              placeholder="Ej: García López"
              required
            />
          </div>

          {/* Tipo de documento */}
          <div className="form-group col-lg-6 col-md-12">
            <label htmlFor="documentType">Tipo de documento de identidad *</label>
            <select
              id="documentType"
              name="documentType"
              value={formData.documentType}
              onChange={handleChange}
              required
            >
              <option value="" disabled>Seleccionar...</option>
              <option value="DNI">DNI</option>
              <option value="Pasaporte">Pasaporte</option>
              <option value="Cédula Extranjera">Cédula Extranjera</option>
            </select>
          </div>

          {/* Número de documento */}
          <div className="form-group col-lg-6 col-md-12">
            <label htmlFor="documentNumber">Número de documento *</label>
            <input
              type="text"
              id="documentNumber"
              name="documentNumber"
              value={formData.documentNumber}
              onChange={handleChange}
              required
            />
          </div>

          {/* Email y Teléfono */}
          <div className="form-group col-lg-6">
            <label htmlFor="email">Correo electrónico *</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={(e) => {
                handleChange({
                  target: {
                    name: 'email',
                    value: e.target.value.toLowerCase()
                  }
                });
              }}
              placeholder="tu-correo@gmail.com"
              required
            />
          </div>

          <div className="form-group col-lg-6">
            <label htmlFor="phone">Celular *</label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
            />
          </div>

          {/* Cómo nos conociste */}
          <div className="form-group col-lg-6 col-md-12">
            <label htmlFor="discoverySource">¿Cómo nos conociste?</label>
            <select
              id="discoverySource"
              name="discoverySource"
              value={formData.discoverySource}
              onChange={handleChange}
            >
              <option value="">Seleccionar...</option>
              <option value="Redes sociales">Redes sociales</option>
              <option value="Recomendación">Recomendación de un amigo o familiar</option>
              <option value="Google">Búsqueda en Google</option>
              <option value="Local">Caminando cerca del local</option>
              <option value="Otro">Otro</option>
              <option value="Volantes">Volantes</option>
            </select>
          </div>

          {/* Detalle (condicional) */}
          {formData.discoverySource === 'Otro' && (
            <div className="form-group col-lg-6">
              <label htmlFor="discoveryDetail">Detalle</label>
              <input
                type="text"
                id="discoveryDetail"
                name="discoveryDetail"
                value={formData.discoveryDetail}
                onChange={handleChange}
              />
            </div>
          )}

          {/* Contraseñas */}
          <div className="form-group col-lg-6">
            <label htmlFor="password">Contraseña *</label>
            <div className="password-input">
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                required
              />
              <button
                type="button"
                className="toggle-password"
                onClick={() => setShowPassword(!showPassword)}
              >
                <i className={`fa ${showPassword ? 'fa-eye-slash' : 'fa-eye'}`} />
              </button>
            </div>
            <small className="form-text">
              Contraseña de más de 8 caracteres con mayúsculas y minúsculas.
            </small>
          </div>

          <div className="form-group col-lg-6">
            <label htmlFor="confirmPassword">Confirmar Contraseña *</label>
            <div className="password-input">
              <input
                type={showConfirmPassword ? "text" : "password"}
                id="confirmPassword"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                required
              />
              <button
                type="button"
                className="toggle-password"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                <i className={`fa ${showConfirmPassword ? 'fa-eye-slash' : 'fa-eye'}`} />
              </button>
            </div>
            <small className="form-text">
              Escriba la misma contraseña
            </small>
          </div>
        </div>

        <div className="form-submit">
          <button type="submit" className="submit-button">
            Registrarme
          </button>
        </div>

        <div className="login-link">
          ¿Ya tienes una cuenta? <Link to="/login">Inicia sesión</Link>
        </div>
      </form>
    </div>
  );
};

export default RegisterPage;