import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ShieldAlert } from "lucide-react";
import { canManageContent, getCurrentUser } from "@/lib/auth";
import {
  getAdminOverview,
  listCategories,
  listCourses,
  listModulesWithLessonsAdmin,
  listSourceReferences,
  listUsersAdmin,
} from "@/lib/lms-service";
import { AdminCmsClient } from "@/components/AdminCmsClient";

export const metadata: Metadata = {
  title: "Admin & Instructor CMS",
};

export default async function AdminPage() {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/login?next=/admin");
  }

  if (!canManageContent(user)) {
    return (
      <div className="mx-auto max-w-lg px-4 py-16 text-center">
        <div className="surface-card p-8 space-y-4">
          <ShieldAlert
            className="mx-auto h-10 w-10 text-[var(--color-destructive)]"
            aria-hidden="true"
          />
          <h1 className="text-xl font-bold text-[var(--color-heading)]">
            403 — Akses Ditolak
          </h1>
          <p className="text-sm text-[var(--color-muted-foreground)]">
            Halaman Admin CMS hanya dapat diakses oleh role <code>admin</code> atau{" "}
            <code>instructor</code>. Akun Anda saat ini terdaftar sebagai{" "}
            <code>{user.role}</code>.
          </p>
          <div className="pt-2">
            <Link href="/dashboard" className="btn-primary">
              Kembali ke Student Dashboard
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const overview = getAdminOverview();
  const courses = listCourses({ includeUnpublished: true, pageSize: 100 }, user.id).items;
  const categories = listCategories();
  const modules = listModulesWithLessonsAdmin();
  const sources = listSourceReferences();
  const users = user.role === "admin" ? listUsersAdmin() : [];

  return (
    <AdminCmsClient
      user={user}
      overview={overview}
      courses={courses}
      categories={categories}
      modules={modules}
      sources={sources}
      users={users}
    />
  );
}
