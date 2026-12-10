
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth, pool } from "@/lib/auth";

export async function requireNewsroomAdmin(requestHeaders?: Headers) {
  // Use the incoming request headers when supplied by an API route.
  // Other callers continue using Next.js headers().
  const sessionHeaders = requestHeaders ?? await headers();

  const session = await auth.api.getSession({
    headers: sessionHeaders,
  });

  if (!session) {
    redirect("/admin/login");
  }

  if (session.user.role !== "admin") {
    redirect("/admin/login");
  }

  const result = await pool.query(
    `SELECT id, auth_user_id, display_name, email, role
     FROM public.newsroom_users
     WHERE auth_user_id = $1
       AND is_active = TRUE
       AND role = 'admin'
     LIMIT 1`,
    [session.user.id]
  );

  if (result.rows.length === 0) {
    redirect("/admin/login");
  }

  return {
    session,
    newsroomUser: result.rows[0],
  };
}
