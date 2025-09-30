// src/services/auth.service.js
import { api } from "../lib/api";
import { UserService } from "./user.service";

export const AuthService = {
  isAuthenticated() {
    return !!UserService.getToken();
  },
  getDisplayName() {
    const u = UserService.get();
    if (!u) return "";
    const full = `${u.firstName || ""} ${u.lastName || ""}`.trim();
    return full || u.email || "Mi cuenta";
  },

  async register(payload) {
    const { token, user } = await api("/auth/register", { method: "POST", body: payload });
    // Guardamos token primero (para que /auth/me funcione si lo necesitas después)
    UserService.saveSession({
      token,
      user: mapUser(user),
      role: (user?.role || "CLIENTE").toUpperCase(),
    });
    return user;
  },

  async login(email, password) {
    const payload = {
      email: String(email || "").toLowerCase().trim(),
      password: String(password || "").trim(),
    };

    // Paso 1: pedir token
    const { token } = await api("/auth/login", { method: "POST", body: payload });

    // Paso 2: guardar token temporalmente
    localStorage.setItem("cv_token", token);

    // Paso 3: traer perfil con el token
    const me = await api("/auth/me");

    // Paso 4: guardar sesión completa
    UserService.saveSession({
      token,
      user: mapUser(me),
      role: (me?.role || "CLIENTE").toUpperCase(),
    });

    return me;
  },

  async loadSessionIfToken() {
    if (!UserService.getToken()) return null;
    try {
      const me = await api("/auth/me");
      UserService.setUser(mapUser(me));
      return me;
    } catch {
      this.logout();
      return null;
    }
  },

  logout() {
    UserService.clear();
  },

  getRole() {
    return UserService.getRole();
  },
};

function mapUser(u = {}) {
  return {
    id: u.id,
    firstName: u.first_name || u.firstName,
    lastName: u.last_name || u.lastName,
    email: u.email,
    phone: u.phone,
    documentType: u.document_type || u.documentType,
    documentNumber: u.document_number || u.documentNumber,
    role: (u.role || "CLIENTE").toUpperCase(),
  };
}