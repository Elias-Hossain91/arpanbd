import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/_authenticated")({
  ssr: false,
  beforeLoad: async () => {
    // The saved session decides, not a network call: a slow or failed request must not look like
    // being signed out. The server still checks the token on every data call.
    const { data } = await supabase.auth.getSession();
    if (!data.session) {
      throw redirect({ to: "/auth" });
    }
    return { userId: data.session.user.id };
  },
  component: () => <Outlet />,
});
