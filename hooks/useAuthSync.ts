"use client";

import { useEffect } from "react";
import { useAuthStore } from "@/store/auth-store";
import { api } from "@/lib/api";
import { Core_Usuario } from "@/types/core";
import { useRouter } from "next/navigation";

export function useAuthSync() {
  const router = useRouter();

  const setUser = useAuthStore((s) => s.setUser);
  const setLoading = useAuthStore((s) => s.setLoading);
  const setHydrated = useAuthStore((s) => s.setHydrated);
  const setError = useAuthStore((s) => s.setError);
  const reset = useAuthStore((s) => s.reset);

  useEffect(() => {
    let active = true;

    async function sync() {
      setLoading(true);

      try {
        const user = await api.get("auth/me").json<Core_Usuario>();

        if (!active) return;

        console.log("🟢 Sesión válida:", user);
        setUser(user); // 👉 Guardamos usuario en Zustand
      } catch (err: any) {
        if (!active) return;

        console.log("🔴 No hay sesión o expiró:", err.message);

        // 👉 Si el backend respondió 401 → limpiar usuario
        reset();
        setError(err);
        router.replace("/login");
      } finally {
        if (active) {
          setLoading(false); // terminó la petición
          setHydrated(true); // ya está sincronizado con backend
        }
      }
    }

    sync();

    return () => {
      active = false;
    };
  }, [setUser, setLoading, setHydrated, reset, setError, router]);
}
