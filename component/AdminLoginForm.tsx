"use client";

import { useActionState } from "react";

import { loginAdmin, type LoginFormState } from "@/app/actions/admin";

const initialState: LoginFormState = {};

export default function AdminLoginForm() {
  const [state, action, pending] = useActionState(loginAdmin, initialState);

  return (
    <form
      action={action}
      className="grid gap-5 rounded-3xl border border-black/10 bg-white p-8 shadow-sm"
    >
      <div className="grid gap-2">
        <label htmlFor="email" className="text-sm font-medium text-black">
          Email admin
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          className="rounded-xl border border-black/10 px-4 py-3 outline-none"
          placeholder="admin@pia-solution.com"
        />
      </div>

      <div className="grid gap-2">
        <label htmlFor="password" className="text-sm font-medium text-black">
          Mot de passe
        </label>
        <input
          id="password"
          name="password"
          type="password"
          required
          className="rounded-xl border border-black/10 px-4 py-3 outline-none"
          placeholder="Votre mot de passe"
        />
      </div>

      {state?.error ? (
        <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
          {state.error}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={pending}
        className="rounded-full bg-black px-6 py-3 font-medium text-white transition hover:bg-black/85 disabled:cursor-not-allowed disabled:opacity-70"
      >
        {pending ? "Connexion..." : "Se connecter"}
      </button>
    </form>
  );
}
