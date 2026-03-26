"use client";

import Image from "next/image";
import { useState } from "react";

const API_BASE = process.env.NEXT_PUBLIC_API_URL!;

export default function Page() {
  const [loading, setLoading] = useState(false);

  const handleMicrosoftLogin = () => {
    if (loading) return;
    setLoading(true);

    const url = `${API_BASE}/auth/login?app=ticket`;
    window.location.href = url;
  };

  return (
    <>
      <div className="fixed top-0 left-0 right-0 z-1000 h-1">
        <div
          className="h-full transition-[width] duration-200 ease-out overflow-hidden shadow-sm"
          style={{ width: `0%` }}
        >
          <div className="h-full w-full bg-gradient-to-r from-blue-500 via-sky-400 to-blue-600" />
        </div>
      </div>

      <div
        style={{
          visibility: "visible",
          minHeight: "100vh",
        }}
      >
        <div className="relative min-h-screen flex items-center justify-center bg-no-repeat bg-cover bg-center bg-[url('/assets/fondo_login.jfif')]">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />

          <div className="relative z-10 w-full max-w-xl px-6 py-10 sm:px-10">
            <div
              aria-hidden
              className="pointer-events-none absolute right-3 top-8 h-[78%] w-12
                      rounded-2xl bg-gradient-to-b from-[#e91e63]/35 via-[#e91e63]/12 to-transparent
                      blur-xl"
            />

            <div
              className="relative bg-white/90 backdrop-blur-xl rounded-2xl
                      border border-white/60 ring-1 ring-white/40
                      shadow-[0_18px_60px_rgba(15,23,42,.28)]
                      p-8 sm:p-10"
            >
              <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight text-center pb-4">
                Ingrese con su correo institucional
              </h1>

              <p className="mt-2 text-sm sm:text-base text-slate-600 leading-relaxed">
                Use su cuenta <strong>@uma.edu.pe</strong>. Presione el botón
                para continuar con Microsoft.
              </p>

              <button
                type="button"
                onClick={handleMicrosoftLogin}
                disabled={loading}
                aria-busy={loading}
                className="mt-7 w-full h-14 rounded-full font-semibold tracking-wide
                            bg-[#e40d5e] text-white shadow-lg hover:bg-red-700
                  transition-colors disabled:opacity-80 disabled:cursor-not-allowed
                  focus:outline-none focus:ring-2 focus:ring-red-300"
                title="Ingresar con su correo institucional"
                aria-label="Ingresar con su correo institucional"
              >
                {loading ? (
                  <span
                    className="inline-block align-middle h-6 w-6 rounded-full border-2 border-white/70 border-t-transparent animate-spin"
                    aria-hidden="true"
                  />
                ) : (
                  <span className="inline-flex items-center justify-center gap-3">
                    <Image
                      src="/svg/outlook.svg"
                      alt="Microsoft"
                      width={28}
                      height={28}
                      priority
                    />
                    <span className="text-base sm:text-lg">
                      Ingresar con Microsoft
                    </span>
                  </span>
                )}
              </button>
            </div>

            <div className="mt-4 text-center text-xs text-white/80">
              Gestión UMA
            </div>
          </div>
        </div>
      </div>

      <div
        style={{
          position: "fixed",
          inset: 0,
          display: "none",
          placeItems: "center",
          background: "#ffffff",
          zIndex: 999,
        }}
      >
        <div
          style={{
            width: 32,
            height: 32,
            borderRadius: "50%",
            border: "3px solid rgba(0,0,0,0.18)",
            borderTopColor: "transparent",
            animation: "spin .8s linear infinite",
          }}
        />
        <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
      </div>
    </>
  );
}
