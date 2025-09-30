// src/pages/pets/PetForm.jsx
import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { Form } from 'react-bootstrap';

export default function PetForm({ initialData, onSubmit, submitLabel = 'Guardar' }) {
  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    defaultValues: {
      nombre: '',
      especie: 'Perro',
      raza: '',
      sexo: 'Hembra',
      edad: '',
      peso: '',
      color: '',
      notas: '',
    },
  });

  useEffect(() => {
    if (initialData) {
      reset({
        nombre: initialData.nombre ?? '',
        especie: initialData.especie ?? 'Perro',
        raza: initialData.raza ?? '',
        sexo: initialData.sexo ?? 'Hembra',
        edad: initialData.edad ?? '',
        peso: initialData.peso ?? '',
        color: initialData.color ?? '',
        notas: initialData.notas ?? '',
      });
    }
  }, [initialData, reset]);

  return (
    <Form onSubmit={handleSubmit(onSubmit)}>
      <Form.Group className="mb-3">
        <Form.Label>Nombre</Form.Label>
        <Form.Control
          {...register('nombre', { required: 'El nombre es obligatorio' })}
          placeholder="Ej. Luna"
        />
        {errors.nombre && <div className="text-danger small">{errors.nombre.message}</div>}
      </Form.Group>

      <div className="row">
        <Form.Group className="mb-3 col-md-6">
          <Form.Label>Especie</Form.Label>
          <Form.Select {...register('especie')}>
            <option>Perro</option>
            <option>Gato</option>
            <option>Ave</option>
            <option>Otro</option>
          </Form.Select>
        </Form.Group>

        <Form.Group className="mb-3 col-md-6">
          <Form.Label>Sexo</Form.Label>
          <Form.Select {...register('sexo')}>
            <option>Hembra</option>
            <option>Macho</option>
          </Form.Select>
        </Form.Group>
      </div>

      <div className="row">
        <Form.Group className="mb-3 col-md-6">
          <Form.Label>Raza</Form.Label>
          <Form.Control {...register('raza')} placeholder="Ej. Labrador" />
        </Form.Group>

        <Form.Group className="mb-3 col-md-3">
          <Form.Label>Edad (años)</Form.Label>
          <Form.Control type="number" step="1" min="0" {...register('edad', { valueAsNumber: true })} />
        </Form.Group>

        <Form.Group className="mb-3 col-md-3">
          <Form.Label>Peso (kg)</Form.Label>
          <Form.Control type="number" step="0.1" min="0" {...register('peso', { valueAsNumber: true })} />
        </Form.Group>
      </div>

      <div className="row">
        <Form.Group className="mb-3 col-md-6">
          <Form.Label>Color</Form.Label>
          <Form.Control {...register('color')} placeholder="Ej. Negro" />
        </Form.Group>
      </div>

      <Form.Group className="mb-3">
        <Form.Label>Notas</Form.Label>
        <Form.Control as="textarea" rows={3} {...register('notas')} placeholder="Observaciones importantes" />
      </Form.Group>

      <div className="d-flex justify-content-end gap-2">
        <button className="btn btn-primary" type="submit">{submitLabel}</button>
      </div>
    </Form>
  );
}