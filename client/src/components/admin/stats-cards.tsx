import * as React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Bell, Clock, CheckCircle, XCircle } from "lucide-react";

interface StatsCardsProps {
  stats: {
    total: number;
    pending: number;
    approved: number;
    rejected: number;
  };
}

export function StatsCards({ stats }: StatsCardsProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6" dir="rtl">
      <Card className="bg-gradient-to-br from-card to-card border-border shadow-lg hover:shadow-xl transition-all duration-300 card-hover">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">إجمالي الإشعارات</p>
              <p className="text-3xl font-bold text-foreground mt-2">{stats.total.toLocaleString()}</p>
              <div className="flex items-center gap-1 mt-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <p className="text-sm text-green-600 dark:text-green-400">+12% من الشهر الماضي</p>
              </div>
            </div>
            <div className="w-14 h-14 bg-gradient-to-br from-blue-100 to-blue-50 dark:from-blue-900 dark:to-blue-800 rounded-2xl flex items-center justify-center">
              <Bell className="w-7 h-7 text-primary" />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-br from-card to-card border-border shadow-lg hover:shadow-xl transition-all duration-300 card-hover">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">قيد المراجعة</p>
              <p className="text-3xl font-bold text-amber-600 dark:text-amber-400 mt-2">{stats.pending}</p>
              <div className="flex items-center gap-1 mt-2">
                <div className="w-2 h-2 bg-amber-500 rounded-full animate-pulse"></div>
                <p className="text-sm text-amber-600 dark:text-amber-400">يتطلب مراجعة</p>
              </div>
            </div>
            <div className="w-14 h-14 bg-gradient-to-br from-amber-100 to-amber-50 dark:from-amber-900 dark:to-amber-800 rounded-2xl flex items-center justify-center">
              <Clock className="w-7 h-7 text-amber-600 dark:text-amber-400" />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-br from-card to-card border-border shadow-lg hover:shadow-xl transition-all duration-300 card-hover">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">تم الموافقة</p>
              <p className="text-3xl font-bold text-green-600 dark:text-green-400 mt-2">{stats.approved.toLocaleString()}</p>
              <div className="flex items-center gap-1 mt-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <p className="text-sm text-green-600 dark:text-green-400">تمت الموافقة</p>
              </div>
            </div>
            <div className="w-14 h-14 bg-gradient-to-br from-green-100 to-green-50 dark:from-green-900 dark:to-green-800 rounded-2xl flex items-center justify-center">
              <CheckCircle className="w-7 h-7 text-green-600 dark:text-green-400" />
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-br from-card to-card border-border shadow-lg hover:shadow-xl transition-all duration-300 card-hover">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">تم الرفض</p>
              <p className="text-3xl font-bold text-red-600 dark:text-red-400 mt-2">{stats.rejected}</p>
              <div className="flex items-center gap-1 mt-2">
                <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                <p className="text-sm text-red-600 dark:text-red-400">تم الرفض</p>
              </div>
            </div>
            <div className="w-14 h-14 bg-gradient-to-br from-red-100 to-red-50 dark:from-red-900 dark:to-red-800 rounded-2xl flex items-center justify-center">
              <XCircle className="w-7 h-7 text-red-600 dark:text-red-400" />
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
