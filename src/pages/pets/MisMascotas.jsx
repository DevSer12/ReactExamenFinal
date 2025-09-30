// src/pages/pets/MisMascotas.jsx
import React, { useEffect, useMemo, useState } from "react";
import { Button, Modal, Table, Badge } from "react-bootstrap";
import { FaPaw, FaPlus, FaEdit, FaTrash, FaArrowLeft } from "react-icons/fa";
import PetForm from "./PetForm";
import { PetsService } from "../../services/pets.service";
import ConfirmDialog from "../../components/ui/ConfirmDialog";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "../../lib/toast";
import "../account/account-pages.css";

export default function MisMascotas() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState(null);

  const [confirm, setConfirm] = useState({ open: false, pet: null });

  const navigate = useNavigate();
  const goBack = () => navigate("/mi-cuenta");

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        const data = await PetsService.list();
        setItems(data || []);
      } catch (e) {
        toast.fire({ icon: "error", title: "No se pudo cargar tus mascotas" });
        setItems([]);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const total = useMemo(() => items.length, [items]);

  const openCreate = () => { setEditing(null); setShowModal(true); };
  const openEdit = async (id) => {
    try {
      const pet = await PetsService.get(id);
      setEditing(pet);
      setShowModal(true);
    } catch (e) {
      toast.fire({ icon: "error", title: "No se pudo cargar la mascota" });
    }
  };
  const closeModal = () => { setShowModal(false); setEditing(null); };

  const handleCreate = async (payload) => {
    try {
      const nuevo = await PetsService.create(payload);
      setItems(prev => [nuevo, ...prev]);
      closeModal();
    } catch (e) {
      toast.fire({ icon: "error", title: "No se pudo crear la mascota" });
    }
  };

  const handleUpdate = async (payload) => {
    try {
      const updated = await PetsService.update(editing.id, payload);
      setItems(prev => prev.map(p => p.id === updated.id ? updated : p));
      closeModal();
    } catch (e) {
      toast.fire({ icon: "error", title: "No se pudo actualizar la mascota" });
    }
  };

  const askDelete = (pet) => setConfirm({ open: true, pet });
  const closeConfirm = () => setConfirm({ open: false, pet: null });

  const doDelete = async () => {
    const pet = confirm.pet;
    if (!pet) return;
    try {
      await PetsService.remove(pet.id);
      setItems(prev => prev.filter(p => p.id !== pet.id));
      closeConfirm();
      toast.fire({ icon: "success", title: "Mascota eliminada" });
    } catch (e) {
      toast.fire({ icon: "error", title: "No se pudo eliminar la mascota" });
    }
  };

  return (
    <section className="container py-4 account-page">
      <header className="d-flex align-items-center justify-content-between mb-3">
        <div className="d-flex align-items-center gap-2">
          <Button variant="outline-secondary" size="sm" onClick={goBack}>
            <FaArrowLeft className="me-1" /> Volver
          </Button>
          <h1 className="h3 m-0 d-flex align-items-center gap-2">
            <FaPaw /> Mis Mascotas <Badge bg="secondary">{total}</Badge>
          </h1>
        </div>
        <Button variant="primary" onClick={openCreate}>
          <FaPlus className="me-2" /> Añadir mascota
        </Button>
      </header>

      {loading ? (
        <div className="text-muted">Cargando...</div>
      ) : items.length === 0 ? (
        <div className="alert alert-info d-flex align-items-center justify-content-between">
          <span className="me-2 mb-0">Aún no registras mascotas. Usa “Añadir mascota”.</span>
          {/* Por pedido: NO mostramos botón aquí (solo arriba a la derecha) */}
        </div>
      ) : (
        <Table responsive bordered hover>
          <thead className="table-light">
            <tr>
              <th>Nombre</th>
              <th>Especie</th>
              <th>Raza</th>
              <th>Sexo</th>
              <th>Edad</th>
              <th>Peso</th>
              <th>Color</th>
              <th style={{ width: 150 }}>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {items.map(pet => (
              <tr key={pet.id}>
                <td>
                  {/* Mejor usa Link para SPA; sin target="_blank" para mantener historial limpio */}
                  <Link
                    to={`/historia/${pet.id}`}
                    title="Ver historia clínica"
                    className="text-decoration-none"
                  >
                    {pet.nombre}
                  </Link>
                </td>
                <td>{pet.especie}</td>
                <td>{pet.raza || "-"}</td>
                <td>{pet.sexo}</td>
                <td>{Number(pet.edad) || 0}</td>
                <td>{Number(pet.peso) || 0} kg</td>
                <td>{pet.color || "-"}</td>
                <td className="text-center">
                  <Button
                    size="sm"
                    variant="outline-secondary"
                    className="me-2"
                    onClick={() => openEdit(pet.id)}
                    title="Editar"
                  >
                    <FaEdit />
                  </Button>
                  <Button
                    size="sm"
                    variant="outline-danger"
                    onClick={() => askDelete(pet)}
                    title="Eliminar"
                  >
                    <FaTrash />
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}

      {/* Modal crear/editar */}
      <Modal show={showModal} onHide={closeModal} centered>
        <Modal.Header closeButton>
          <Modal.Title>{editing ? "Editar mascota" : "Nueva mascota"}</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <PetForm
            initialData={editing}
            onSubmit={editing ? handleUpdate : handleCreate}
            submitLabel={editing ? "Actualizar" : "Guardar"}
          />
        </Modal.Body>
      </Modal>

      {/* Diálogo de confirmación para eliminar */}
      <ConfirmDialog
        show={confirm.open}
        title="Eliminar mascota"
        confirmVariant="danger"
        confirmLabel="Eliminar"
        cancelLabel="Volver"
        message={
          <>
            ¿Estás seguro de <strong>eliminar</strong> a <strong>{confirm.pet?.nombre}</strong>?<br />
            Esta acción no se puede deshacer.
          </>
        }
        onConfirm={doDelete}
        onClose={closeConfirm}
      />
    </section>
  );
}