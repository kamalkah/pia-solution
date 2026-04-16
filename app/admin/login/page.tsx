import { redirect } from "next/navigation";

import AdminLoginForm from "@/component/AdminLoginForm";
import { getAdminSession } from "@/lib/auth";

export const metadata = {
  title: "Admin Login | Pia Solution",
};

export default async function AdminLoginPage() {
  const session = await getAdminSession();

  if (session) {
    redirect("/admin");
  }

  return (
    <main className="min-h-screen bg-[#F4FBFB] px-6 py-20">
      <div className="mx-auto grid max-w-5xl gap-10 md:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-[2rem] bg-black p-10 text-white">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.25em] text-[#0CB1AB]">
            Administration
          </p>
          <h1 className="text-4xl font-bold leading-tight">
            Espace admin pour gerer les produits
          </h1>
          <p className="mt-6 max-w-xl text-white/70">
            Cette zone est reservee aux administrateurs. Vous pouvez ajouter,
            modifier, masquer ou supprimer les produits affiches sur la page
            d&apos;accueil.
          </p>
        </div>

        <div className="self-center">
          <AdminLoginForm />
        </div>
      </div>
    </main>
  );
}
