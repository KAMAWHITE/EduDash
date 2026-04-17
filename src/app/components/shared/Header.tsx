import { BookOpen, Menu } from "lucide-react";
import { ThemeToggle } from "../ui/theme-toggle";
import { Button } from "../ui/button";

interface HeaderProps {
  fullName: string;
  onMenuClick?: () => void;
}

export function Header({ fullName, onMenuClick }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 border-b border-white/20 bg-orange-400 dark:bg-sidebar backdrop-blur-xl transition-colors duration-300">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              className="lg:hidden text-white hover:bg-white/20"
              onClick={onMenuClick}
            >
              <Menu className="h-6 w-6" />
              <span className="sr-only">Toggle Menu</span>
            </Button>
            <BookOpen className="h-8 w-8 text-white hidden sm:block" />
            <div>
              <h1 className="text-lg sm:text-xl font-bold text-white leading-tight">English Learning Platform</h1>
              <p className="text-xs sm:text-sm text-white/80 transition-colors duration-300">Master your vocabulary</p>
            </div>
          </div>
          <div className="flex items-center gap-2 sm:gap-4">
            <ThemeToggle />
            <div className="text-right text-white hidden xs:block">
              <p className="text-sm font-bold truncate max-w-[100px] sm:max-w-none">{fullName}</p>
              <p className="text-[10px] sm:text-xs text-white/80">Learning Dashboard</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
