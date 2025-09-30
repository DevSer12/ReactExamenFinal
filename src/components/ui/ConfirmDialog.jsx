// src/components/ui/ConfirmDialog.jsx
import React from "react";
import { Modal, Button } from "react-bootstrap";
import { FaExclamationTriangle } from "react-icons/fa";

export default function ConfirmDialog({
  show,
  title = "Confirmar acción",
  message = "¿Seguro que deseas continuar?",
  confirmLabel = "Aceptar",
  confirmVariant = "primary",
  cancelLabel = "Volver",
  onConfirm,
  onClose,
}) {
  return (
    <Modal show={show} onHide={onClose} centered aria-labelledby="confirm-title">
      <Modal.Header closeButton>
        <Modal.Title id="confirm-title" className="d-flex align-items-center gap-2">
          <FaExclamationTriangle className={confirmVariant === "danger" ? "text-danger" : "text-warning"} />
          {title}
        </Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <div className="text-muted">{message}</div>
      </Modal.Body>

      <Modal.Footer>
        <Button variant="secondary" onClick={onClose}>
          {cancelLabel}
        </Button>
        <Button variant={confirmVariant} onClick={onConfirm}>
          {confirmLabel}
        </Button>
      </Modal.Footer>
    </Modal>
  );
}
