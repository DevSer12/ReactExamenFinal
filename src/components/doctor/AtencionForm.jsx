// src/components/doctor/AtencionForm.jsx
import React from "react";
import { Form, Button } from "react-bootstrap";
import { useForm } from "react-hook-form";

export default function AtencionForm({ initial = {}, onSubmit, submitting }) {
  const { register, handleSubmit, formState: { errors } } = useForm({
    defaultValues: {
      diagnostico: initial.diagnostico || "",
      tratamiento: initial.tratamiento || "",
      notas: initial.notas || "",
    }
  });

  return (
    <Form onSubmit={handleSubmit(onSubmit)} noValidate>
      <Form.Group className="mb-3">
        <Form.Label>Diagnóstico</Form.Label>
        <Form.Control
          as="textarea"
          rows={3}
          {...register("diagnostico", { required: "Ingresa el diagnóstico" })}
        />
        {errors.diagnostico && <div className="text-danger small">{errors.diagnostico.message}</div>}
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Tratamiento</Form.Label>
        <Form.Control
          as="textarea"
          rows={3}
          {...register("tratamiento", { required: "Ingresa el tratamiento" })}
        />
        {errors.tratamiento && <div className="text-danger small">{errors.tratamiento.message}</div>}
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Notas (opcional)</Form.Label>
        <Form.Control as="textarea" rows={2} {...register("notas")} />
      </Form.Group>

      <div className="text-end">
        <Button type="submit" variant="primary" disabled={submitting}>
          {submitting ? "Guardando…" : "Guardar atención"}
        </Button>
      </div>
    </Form>
  );
}