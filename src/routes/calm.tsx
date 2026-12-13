import { createFileRoute, Outlet } from "@tanstack/react-router";
import { CalmProvider } from "@/lib/calm-context";

// Layout for every Calm Mode page: keeps chosen sounds playing between them.
export const Route = createFileRoute("/calm")({
  component: CalmLayout,
});

function CalmLayout() {
  return (
    <CalmProvider>
      <Outlet />
    </CalmProvider>
  );
}
