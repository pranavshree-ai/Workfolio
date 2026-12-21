import { redirect } from "next/navigation";
import Link from "next/link";
import { getAdminSession, isAdminAuthConfigured } from "@/lib/auth";
import { AdminLoginForm } from "@/components/AdminLoginForm";

export default async function AdminLoginPage() {
  const session = await getAdminSession();
  if (session) redirect("/admin");

  return (
    <div className="flex min-h-[75vh] items-center justify-center">
      <div className="editorial-sheet w-full max-w-md rounded-3xl p-8">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#9B482C]">
          Private Single-Author CMS
        </p>
        <h1 className="mt-2 font-editorial text-4xl text-[#242420]">Sign in</h1>
        <p className="mt-2 text-xs text-[#696960]">
          Admin access is protected by signed httpOnly sessions and excluded from search indexing.
        </p>
        <div className="mt-6">
          <AdminLoginForm configured={isAdminAuthConfigured()} />
        </div>
        <p className="mt-5 text-center text-xs text-[#696960]">
          <Link href="/" className="hover:text-[#9B482C]">
            ← Back to Work by Pranav Jadhav
          </Link>
        </p>
      </div>
    </div>
  );
}
