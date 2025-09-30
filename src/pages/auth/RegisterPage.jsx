import React from 'react';
import RegisterForm from '/src/components/forms/RegisterForm';

const RegisterPage = () => {
  const handleRegisterSubmit = (formData) => {
    console.log('Datos recibidos en la página:', formData);
    
  };

  return (
    <div className="register-page-container">
      <div className="register-page-content">
        <RegisterForm onSubmit={handleRegisterSubmit} />
      </div>
    </div>
  );
};

export default RegisterPage;