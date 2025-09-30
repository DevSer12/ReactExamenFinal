// src/services/user.service.js
const USER_KEY = "cv_user";
const TOKEN_KEY = "cv_token";
const ROLE_KEY = "cv_role";
const DOC_ID_KEY = "cv_doctor_id";
const DOC_NAME_KEY = "cv_doctor_name";

function safeGetItem(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}
function safeSetItem(key, val) {
  try {
    localStorage.setItem(key, val);
  } catch {}
}
function safeRemoveItem(key) {
  try {
    localStorage.removeItem(key);
  } catch {}
}
function notifyAuthChanged() {
  try {
    window.dispatchEvent(new Event("auth:changed"));
  } catch {}
}

export const UserService = {
  /** Devuelve el usuario (objeto) o null */
  get() {
    try {
      const raw = safeGetItem(USER_KEY) || "null";
      return JSON.parse(raw);
    } catch {
      return null;
    }
  },

  /**
   * Guarda la sesión completa.
   * role se persiste en minúsculas (p.ej. "medico" | "cliente").
   * doctor: { id, nombre } opcional.
   */
  saveSession({ token, user, role, doctor }) {
    if (token) safeSetItem(TOKEN_KEY, token);
    if (user) safeSetItem(USER_KEY, JSON.stringify(user));
    if (role) safeSetItem(ROLE_KEY, String(role).toLowerCase());

    if (doctor?.id) safeSetItem(DOC_ID_KEY, String(doctor.id));
    if (doctor?.nombre) safeSetItem(DOC_NAME_KEY, String(doctor.nombre));

    notifyAuthChanged();
  },

  /** Actualiza solo el usuario */
  setUser(user) {
    safeSetItem(USER_KEY, JSON.stringify(user || null));
    notifyAuthChanged();
  },

  /** Devuelve el token o cadena vacía */
  getToken() {
    return safeGetItem(TOKEN_KEY) || "";
  },

  /** Devuelve el rol en minúsculas (default "cliente") */
  getRole() {
    return (safeGetItem(ROLE_KEY) || "cliente").toLowerCase();
  },

  /** Devuelve datos del doctor guardados (o null si no hay) */
  getDoctor() {
    const id = safeGetItem(DOC_ID_KEY);
    const nombre = safeGetItem(DOC_NAME_KEY);
    if (!id && !nombre) return null;
    return { id: id || null, nombre: nombre || null };
  },

  /** Setea/actualiza el doctor cacheado */
  setDoctor(doctor) {
    if (!doctor) {
      safeRemoveItem(DOC_ID_KEY);
      safeRemoveItem(DOC_NAME_KEY);
    } else {
      if (doctor.id) safeSetItem(DOC_ID_KEY, String(doctor.id));
      if (doctor.nombre) safeSetItem(DOC_NAME_KEY, String(doctor.nombre));
    }
    notifyAuthChanged();
  },

  /** Limpia toda la sesión */
  clear() {
    safeRemoveItem(USER_KEY);
    safeRemoveItem(TOKEN_KEY);
    safeRemoveItem(ROLE_KEY);
    safeRemoveItem(DOC_ID_KEY);
    safeRemoveItem(DOC_NAME_KEY);
    notifyAuthChanged();
  },
};