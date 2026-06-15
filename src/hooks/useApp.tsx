import { createContext, useContext, useState, useCallback, useEffect, ReactNode } from "react";
import { SITE_CONFIG } from "../data/content";

export interface User {
  id: string;
  name: string;
  email: string;
  role: "user" | "admin" | "volunteer" | "partner" | "donor";
  joinedAt: string;
  avatar: string; // initials
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: "success" | "info" | "warning" | "achievement";
  href?: string;
  read: boolean;
  createdAt: string;
}

export interface Toast {
  id: string;
  title: string;
  message?: string;
  type: "success" | "error" | "info";
  duration?: number;
}

interface AppCtx {
  // User
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  register: (name: string, email: string, password: string) => Promise<boolean>;
  logout: () => void;
  // Notifications
  notifications: Notification[];
  unreadCount: number;
  addNotification: (n: Omit<Notification, "id" | "read" | "createdAt">) => void;
  markAllRead: () => void;
  clearNotifications: () => void;
  // Toasts
  toasts: Toast[];
  toast: (t: Omit<Toast, "id">) => void;
  dismissToast: (id: string) => void;
  // Search
  searchOpen: boolean;
  setSearchOpen: (v: boolean) => void;
}

const Ctx = createContext<AppCtx | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [searchOpen, setSearchOpen] = useState(false);

  // Restore from localStorage
  useEffect(() => {
    try {
      const u = localStorage.getItem("ebu-user");
      if (u) setUser(JSON.parse(u));
      const n = localStorage.getItem("ebu-notifications");
      if (n) setNotifications(JSON.parse(n));
    } catch {}
  }, []);

  // Persist
  useEffect(() => {
    try {
      if (user) localStorage.setItem("ebu-user", JSON.stringify(user));
      else localStorage.removeItem("ebu-user");
    } catch {}
  }, [user]);

  useEffect(() => {
    try {
      localStorage.setItem("ebu-notifications", JSON.stringify(notifications));
    } catch {}
  }, [notifications]);

  // Keyboard shortcut for search
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setSearchOpen(prev => !prev);
      }
      if (e.key === "Escape" && searchOpen) setSearchOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [searchOpen]);

  const login = useCallback(async (email: string, password: string): Promise<boolean> => {
    if (!email || !password || password.length < 4) return false;
    await new Promise(r => setTimeout(r, 600));
    const newUser: User = {
      id: "u_" + Date.now().toString(36),
      name: email.split("@")[0].split(".").map(s => s.charAt(0).toUpperCase() + s.slice(1)).join(" "),
      email,
      role: "user",
      joinedAt: new Date().toISOString(),
      avatar: email.charAt(0).toUpperCase(),
    };
    setUser(newUser);
    setNotifications([{
      id: "n_" + Date.now().toString(36),
      title: "Welcome back!",
      message: `You're signed in as ${newUser.name}.`,
      type: "success",
      read: false,
      createdAt: new Date().toISOString(),
    }]);
    return true;
  }, []);

  const register = useCallback(async (name: string, email: string, password: string): Promise<boolean> => {
    if (!name || !email || !password || password.length < 4) return false;
    await new Promise(r => setTimeout(r, 800));
    const newUser: User = {
      id: "u_" + Date.now().toString(36),
      name,
      email,
      role: "user",
      joinedAt: new Date().toISOString(),
      avatar: name.charAt(0).toUpperCase(),
    };
    setUser(newUser);
    setNotifications([{
      id: "n_" + Date.now().toString(36),
      title: "Welcome to EBUWACI!",
      message: `Your account is ready, ${name.split(" ")[0]}.`,
      type: "achievement",
      read: false,
      createdAt: new Date().toISOString(),
    }]);
    return true;
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    setNotifications([]);
  }, []);

  const addNotification = useCallback((n: Omit<Notification, "id" | "read" | "createdAt">) => {
    const notif: Notification = {
      ...n,
      id: "n_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
      read: false,
      createdAt: new Date().toISOString(),
    };
    setNotifications(prev => [notif, ...prev].slice(0, 30));
  }, []);

  const markAllRead = useCallback(() => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  }, []);

  const clearNotifications = useCallback(() => setNotifications([]), []);

  const toast = useCallback((t: Omit<Toast, "id">) => {
    const id = "t_" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
    setToasts(prev => [...prev, { ...t, id }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(x => x.id !== id));
    }, t.duration ?? 4500);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts(prev => prev.filter(x => x.id !== id));
  }, []);

  const unreadCount = notifications.filter(n => !n.read).length;

  void SITE_CONFIG; // used in default user

  return (
    <Ctx.Provider
      value={{
        user, login, register, logout,
        notifications, unreadCount, addNotification, markAllRead, clearNotifications,
        toasts, toast, dismissToast,
        searchOpen, setSearchOpen,
      }}
    >
      {children}
    </Ctx.Provider>
  );
}

export function useApp() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useApp must be inside AppProvider");
  return ctx;
}
