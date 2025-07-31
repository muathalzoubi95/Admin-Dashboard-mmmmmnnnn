import * as React from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Shield, 
  Bell, 
  Users, 
  CreditCard, 
  Car, 
  FileText, 
  Settings, 
  User, 
  LogOut 
} from "lucide-react";

interface SidebarProps {
  notificationCount: number;
  currentUser?: {
    name: string;
    role: string;
  };
  onLogout: () => void;
}

export function Sidebar({ notificationCount, currentUser, onLogout }: SidebarProps) {
  return (
    <aside className="w-72 bg-card border-r border-border shadow-sm backdrop-blur-xl" dir="rtl">
      <div className="p-6">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 bg-gradient-to-br from-primary via-primary to-primary rounded-xl flex items-center justify-center shadow-lg">
            <Shield className="w-6 h-6 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-foreground">لوحة التحكم</h1>
            <p className="text-xs text-muted-foreground">نظام إدارة الإشعارات</p>
          </div>
        </div>

        <nav className="space-y-1">
          <Button
            variant="secondary"
            className="w-full justify-start gap-3 h-12 bg-primary text-primary-foreground hover:bg-primary shadow-sm"
          >
            <Bell className="w-5 h-5" />
            <span className="font-medium">الإشعارات</span>
            <Badge className="mr-auto bg-white bg-opacity-20 text-primary-foreground text-xs px-2 py-1">
              {notificationCount.toLocaleString()}
            </Badge>
          </Button>

          <Button variant="ghost" className="w-full justify-start gap-3 h-12 text-muted-foreground hover:text-foreground hover:bg-accent">
            <Users className="w-5 h-5" />
            <span>المستخدمون</span>
          </Button>

          <Button variant="ghost" className="w-full justify-start gap-3 h-12 text-muted-foreground hover:text-foreground hover:bg-accent">
            <CreditCard className="w-5 h-5" />
            <span>المدفوعات</span>
          </Button>

          <Button variant="ghost" className="w-full justify-start gap-3 h-12 text-muted-foreground hover:text-foreground hover:bg-accent">
            <Car className="w-5 h-5" />
            <span>تسجيل المركبات</span>
          </Button>

          <Button variant="ghost" className="w-full justify-start gap-3 h-12 text-muted-foreground hover:text-foreground hover:bg-accent">
            <FileText className="w-5 h-5" />
            <span>التقارير</span>
          </Button>

          <Button variant="ghost" className="w-full justify-start gap-3 h-12 text-muted-foreground hover:text-foreground hover:bg-accent">
            <Settings className="w-5 h-5" />
            <span>الإعدادات</span>
          </Button>
        </nav>

        <div className="mt-auto pt-8">
          <div className="flex items-center gap-3 px-4 py-3 bg-muted rounded-xl border border-border">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-primary rounded-full flex items-center justify-center">
              <User className="w-5 h-5 text-primary-foreground" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-foreground truncate">
                {currentUser?.name || "المدير"}
              </p>
              <p className="text-xs text-muted-foreground">
                {currentUser?.role || "مدير النظام"}
              </p>
            </div>
            <Button
              variant="ghost"
              size="sm"
              className="p-2 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-lg transition-colors"
              onClick={onLogout}
            >
              <LogOut className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </aside>
  );
}
