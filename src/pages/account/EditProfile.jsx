// src/pages/account/EditProfile.jsx
import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Form, Button, Card, Row, Col } from "react-bootstrap";
import { useForm } from "react-hook-form";
import { UserService } from "../../services/user.service";

export default function EditProfile() {
  const navigate = useNavigate();
  const { register, handleSubmit, reset, watch, formState: { errors, isSubmitting } } = useForm({
    defaultValues: {
      firstName: "", lastName: "",
      documentType: "", documentNumber: "",
      email: "", phone: "",
      discoverySource: "", discoveryDetail: "",
    }
  });

  const discoverySource = watch("discoverySource");

  useEffect(() => {
    const u = UserService.get();
    if (u) reset(u);
  }, [reset]);

  const onSubmit = async (values) => {
    UserService.save(values);
    navigate("/mi-cuenta");
  };

  return (
    <section className="container py-4" aria-labelledby="edit-heading">
      <h1 id="edit-heading" className="h4 mb-3">Editar información</h1>

      <Card>
        <Card.Body>
          <Form onSubmit={handleSubmit(onSubmit)} noValidate>
            <Row className="g-3">
              <Col md={6}>
                <Form.Group>
                  <Form.Label>Nombre(s) *</Form.Label>
                  <Form.Control
                    {...register("firstName", { required: "Requerido" })}
                    placeholder="Ej: José Miguel"
                  />
                  {errors.firstName && <div className="text-danger small">{errors.firstName.message}</div>}
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group>
                  <Form.Label>Apellido(s) *</Form.Label>
                  <Form.Control
                    {...register("lastName", { required: "Requerido" })}
                    placeholder="Ej: García López"
                  />
                  {errors.lastName && <div className="text-danger small">{errors.lastName.message}</div>}
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group>
                  <Form.Label>Tipo de documento *</Form.Label>
                  <Form.Select {...register("documentType", { required: "Requerido" })}>
                    <option value="">Seleccionar...</option>
                    <option value="DNI">DNI</option>
                    <option value="Pasaporte">Pasaporte</option>
                    <option value="Cédula Extranjera">Carnet de Extrajería</option>
                  </Form.Select>
                  {errors.documentType && <div className="text-danger small">{errors.documentType.message}</div>}
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group>
                  <Form.Label>Número de documento *</Form.Label>
                  <Form.Control
                    {...register("documentNumber", { required: "Requerido" })}
                  />
                  {errors.documentNumber && <div className="text-danger small">{errors.documentNumber.message}</div>}
                </Form.Group>
              </Col>

              <Col md={6}>
                <Form.Group>
                  <Form.Label>Correo electrónico *</Form.Label>
                  <Form.Control
                    type="email"
                    {...register("email", {
                      required: "Requerido",
                      pattern: { value: /\S+@\S+\.\S+/, message: "Correo inválido" }
                    })}
                    placeholder="tu-correo@gmail.com"
                  />
                  {errors.email && <div className="text-danger small">{errors.email.message}</div>}
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group>
                  <Form.Label>Celular *</Form.Label>
                  <Form.Control
                    type="tel"
                    {...register("phone", { required: "Requerido" })}
                  />
                  {errors.phone && <div className="text-danger small">{errors.phone.message}</div>}
                </Form.Group>
              </Col>


              {discoverySource === "Otro" && (
                <Col md={6}>
                  <Form.Group>
                    <Form.Label>Detalle</Form.Label>
                    <Form.Control {...register("discoveryDetail")} />
                  </Form.Group>
                </Col>
              )}
            </Row>

            <div className="d-flex justify-content-end gap-2 mt-3">
              <Button variant="secondary" type="button" onClick={() => history.back()}>Cancelar</Button>
              <Button variant="primary" type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Guardando…" : "Guardar cambios"}
              </Button>
            </div>
          </Form>
        </Card.Body>
      </Card>
    </section>
  );
}
