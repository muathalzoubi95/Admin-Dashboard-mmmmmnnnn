import * as React from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Volume2, VolumeX, Moon, Sun, RefreshCw } from "lucide-react";
import { useTheme } from "@/hooks/use-theme";

interface HeaderProps {
  onlineUsersCount: number;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onRefresh: () => void;
  isRefreshing?: boolean;
}

export function Header({ 
  onlineUsersCount, 
  soundEnabled, 
  onToggleSound, 
  onRefresh, 
  isRefreshing 
}: HeaderProps) {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="bg-card backdrop-blur-xl border-b border-border px-6 py-4 sticky top-0 z-10" dir="rtl">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-6">
          <div>
            <h2 className="text-2xl font-bold text-foreground">إدارة الإشعارات</h2>
            <p className="text-sm text-muted-foreground">مراقبة وإدارة الطلبات في الوقت الفعلي</p>
          </div>
          <div className="flex items-center gap-3">
            <Badge variant="outline" className="bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800 text-green-700 dark:text-green-300 px-3 py-1.5">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse ml-2" />
              <span className="font-semibold text-lg">{onlineUsersCount}</span>
              <span className="text-sm mr-1">متصل الآن</span>
            </Badge>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            className={`p-3 rounded-xl transition-all duration-200 ${
              soundEnabled 
                ? "text-green-600 hover:text-green-700 hover:bg-green-50 dark:text-green-400 dark:hover:bg-green-900/20" 
                : "text-muted-foreground hover:text-foreground hover:bg-accent"
            }`}
            onClick={onToggleSound}
            title="تشغيل/إيقاف الأصوات"
          >
            {soundEnabled ? (
              <Volume2 className="w-5 h-5" />
            ) : (
              <VolumeX className="w-5 h-5" />
            )}
          </Button>

          <Button
            variant="ghost"
            size="sm"
            className="p-3 rounded-xl text-muted-foreground hover:text-foreground hover:bg-accent transition-all duration-200"
            onClick={toggleTheme}
            title="تبديل المظهر"
          >
            {theme === "dark" ? (
              <Sun className="w-5 h-5" />
            ) : (
              <Moon className="w-5 h-5" />
            )}
          </Button>

          <Button
            variant="ghost"
            size="sm"
            className="p-3 rounded-xl text-muted-foreground hover:text-foreground hover:bg-accent transition-all duration-200 disabled:opacity-50"
            onClick={onRefresh}
            disabled={isRefreshing}
            title="تحديث البيانات"
          >
            <RefreshCw className={`w-5 h-5 ${isRefreshing ? "animate-spin" : ""}`} />
          </Button>
        </div>
      </div>
    </header>
  );
}
