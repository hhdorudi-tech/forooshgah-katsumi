import { AdminNavbar } from "./components/admin-navbar/admin-navbar";
import { AdminSidebar } from "./components/admin-sidebar/admin-sidebar";

interface AdminLayoutProps {
  children: React.ReactNode;
}

export default function AdminLayout({ children }: AdminLayoutProps) {
  return (
    <div className="flex min-h-dvh bg-muted/30">
      {/* Sidebar */}
      <AdminSidebar />

      {/* Main content */}
      <div className="flex min-w-0 flex-1 flex-col">
        <AdminNavbar />
        <main className="min-w-0 flex-1 overflow-x-hidden p-4 md:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
