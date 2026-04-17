import { useState } from "react";
import { Outlet } from "react-router";
import { Header } from "./shared/Header";
import { Sidebar } from "./shared/Sidebar";
import { RegistrationView } from "./RegistrationView";
import { Sheet, SheetContent } from "./ui/sheet";
import { useAuth } from "../context/AuthContext";

export function Layout() {
  const { user } = useAuth();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  if (!user) {
    return <RegistrationView />;
  }

  return (
    <div className="min-h-screen bg-background transition-colors duration-300">
      <Header fullName={user.displayName || user.email || "Student"} onMenuClick={() => setIsMobileMenuOpen(true)} />

      <div className="flex">
        {/* Desktop Sidebar */}
        <Sidebar />

        {/* Mobile Sidebar (Drawer) */}
        <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
          <SheetContent side="left" className="p-0 w-64 bg-sidebar border-white/10">
            <Sidebar />
          </SheetContent>
        </Sheet>

        <main className="flex-1 lg:ml-64 p-4 sm:p-8 min-h-[calc(100vh-73px)]">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
