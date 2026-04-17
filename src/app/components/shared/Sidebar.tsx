import { Link, useLocation } from "react-router";
import { BrainCircuit, LayoutGrid, LogOut } from "lucide-react";
import { Button } from "../ui/button";
import { cn } from "../ui/utils";
import { signOut } from "firebase/auth";
import { auth } from "../../lib/firebase";

const mainNavItems = [
  { path: "/units", label: "Units", icon: LayoutGrid, title: "All learning units" },
  { path: "/tests", label: "Tests", icon: BrainCircuit, title: "All practice tests" },
];

export function Sidebar() {
  const location = useLocation();

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  return (
    <aside className="fixed top-[73px] left-0 h-[calc(100vh-73px)] w-64 overflow-y-auto border-r border-white/10 bg-sidebar shadow-2xl z-40 hidden lg:block">
      <nav className="flex flex-col h-full gap-2 p-4">
        <div className="flex-1 space-y-2">
          {mainNavItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path || location.pathname.startsWith(`${item.path}/`);

            return (
              <Link key={item.path} to={item.path}>
                <Button
                  variant={isActive ? "secondary" : "outline"}
                  className={cn(
                    "h-auto w-full justify-start gap-4 py-4 shadow-sm",
                    isActive 
                      ? "bg-white text-primary border-white shadow-white/20 hover:bg-white" 
                      : "bg-transparent text-white border-white/30 hover:bg-transparent hover:text-white",
                  )}
                >
                  <Icon className="h-5 w-5 shrink-0" />
                  <div className="text-left">
                    <div className="font-bold text-sm tracking-tight">{item.label}</div>
                    <div
                      className={cn(
                        "text-[10px] leading-tight",
                        isActive ? "text-primary/60" : "text-white/60",
                      )}
                    >
                      {item.title}
                    </div>
                  </div>
                </Button>
              </Link>
            );
          })}
        </div>

        <Button
          variant="outline"
          onClick={handleLogout}
          className="mt-auto h-auto w-full justify-start gap-4 py-4 bg-transparent text-white border-white/30 hover:bg-white/10 hover:text-white"
        >
          <LogOut className="h-5 w-5 shrink-0 text-white/60" />
          <div className="text-left">
            <div className="font-bold text-sm tracking-tight">Logout</div>
            <div className="text-[10px] leading-tight text-white/60">Sign out of account</div>
          </div>
        </Button>
      </nav>
    </aside>
  );
}

