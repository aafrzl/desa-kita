import { createFileRoute, redirect } from "@tanstack/react-router";
import { getSession } from "@/lib/auth.functions";

export const Route = createFileRoute("/auth/callback")({
  beforeLoad: async () => {
    const session = await getSession();

    if (!session) {
      throw redirect({ to: "/login" });
    }

    throw redirect({
      to:
        session.user.role === "kd"
          ? "/dashboard/kd"
          : "/dashboard/kk",
    });
  },
  component: () => null,
});