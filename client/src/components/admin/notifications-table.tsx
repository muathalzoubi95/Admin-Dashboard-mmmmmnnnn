import * as React from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { UserStatus } from "./user-status";
import { 
  User, 
  CreditCard, 
  Car, 
  Shield, 
  Eye, 
  Check, 
  X, 
  MoreHorizontal,
  Clock,
  CheckCircle,
  XCircle
} from "lucide-react";
import type { Notification } from "@shared/schema";
import { formatDistanceToNow } from "date-fns";
import { ar } from "date-fns/locale";

interface NotificationsTableProps {
  notifications: Notification[];
  selectedNotifications: string[];
  onSelectNotification: (id: string, selected: boolean) => void;
  onSelectAll: (selected: boolean) => void;
  onViewDetails: (notification: Notification) => void;
  onApprove: (id: string) => void;
  onReject: (id: string) => void;
  onShowMenu: (notification: Notification) => void;
}

export function NotificationsTable({
  notifications,
  selectedNotifications,
  onSelectNotification,
  onSelectAll,
  onViewDetails,
  onApprove,
  onReject,
  onShowMenu
}: NotificationsTableProps) {
  const allSelected = notifications.length > 0 && selectedNotifications.length === notifications.length;
  const someSelected = selectedNotifications.length > 0 && selectedNotifications.length < notifications.length;

  const getStatusBadge = (status?: string) => {
    if (!status || status === "pending") {
      return (
        <Badge variant="outline" className="bg-amber-100 dark:bg-amber-900/20 text-amber-800 dark:text-amber-400 border-amber-200 dark:border-amber-800">
          <Clock className="w-3 h-3 ml-1" />
          قيد المراجعة
        </Badge>
      );
    } else if (status === "approved") {
      return (
        <Badge variant="outline" className="bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-400 border-green-200 dark:border-green-800">
          <CheckCircle className="w-3 h-3 ml-1" />
          تم الموافقة
        </Badge>
      );
    } else {
      return (
        <Badge variant="outline" className="bg-red-100 dark:bg-red-900/20 text-red-800 dark:text-red-400 border-red-200 dark:border-red-800">
          <XCircle className="w-3 h-3 ml-1" />
          تم الرفض
        </Badge>
      );
    }
  };

  const getPageType = (pagename?: string) => {
    switch (pagename) {
      case "6":
        return (
          <div className="flex items-center gap-2">
            <CreditCard className="w-4 h-4 text-gray-400" />
            <span className="text-sm text-gray-900 dark:text-white">دفع</span>
          </div>
        );
      case "1":
        return (
          <div className="flex items-center gap-2">
            <Car className="w-4 h-4 text-gray-400" />
            <span className="text-sm text-gray-900 dark:text-white">تسجيل مركبة</span>
          </div>
        );
      case "8888":
        return (
          <div className="flex items-center gap-2">
            <Shield className="w-4 h-4 text-gray-400" />
            <span className="text-sm text-gray-900 dark:text-white">نفاذ</span>
          </div>
        );
      default:
        return (
          <div className="flex items-center gap-2">
            <CreditCard className="w-4 h-4 text-gray-400" />
            <span className="text-sm text-gray-900 dark:text-white">{pagename || "عام"}</span>
          </div>
        );
    }
  };

  const formatDate = (dateString?: string) => {
    if (!dateString) return "غير محدد";
    try {
      const date = new Date(dateString);
      return formatDistanceToNow(date, { locale: ar, addSuffix: true });
    } catch {
      return "غير محدد";
    }
  };

  return (
    <div className="overflow-x-auto" dir="rtl">
      <Table className="table-professional">
        <TableHeader>
          <TableRow className="bg-muted border-b border-border">
            <TableHead className="text-right w-16 py-4">
              <input
                type="checkbox"
                className="rounded-md border-border text-primary focus:ring-primary focus:ring-2 transition-colors"
                checked={allSelected}
                ref={(input) => {
                  if (input) input.indeterminate = someSelected;
                }}
                onChange={(e) => onSelectAll(e.target.checked)}
              />
            </TableHead>
            <TableHead className="text-right py-4 font-semibold text-foreground">المستخدم</TableHead>
            <TableHead className="text-right py-4 font-semibold text-foreground">الحالة</TableHead>
            <TableHead className="text-right py-4 font-semibold text-foreground">النوع</TableHead>
            <TableHead className="text-right py-4 font-semibold text-foreground">التاريخ</TableHead>
            <TableHead className="text-right py-4 font-semibold text-foreground">الإجراءات</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {notifications.map((notification) => (
            <TableRow 
              key={notification.id} 
              className="hover:bg-muted transition-all duration-200 border-b border-border"
            >
              <TableCell className="py-4">  
                <input
                  type="checkbox"
                  className="rounded-md border-border text-primary focus:ring-primary focus:ring-2 transition-colors"
                  checked={selectedNotifications.includes(notification.id)}
                  onChange={(e) => onSelectNotification(notification.id, e.target.checked)}
                />
              </TableCell>
              <TableCell className="py-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-blue-50 dark:from-blue-900 dark:to-blue-800 rounded-xl flex items-center justify-center">
                    <User className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-foreground">
                      {notification.fullName || notification.documentOwnerFullName || "غير محدد"}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {notification.phone || "غير محدد"}
                    </p>
                    <div className="mt-2">
                      <UserStatus userId={notification.id} />
                    </div>
                  </div>
                </div>
              </TableCell>
              <TableCell className="py-4">
                {getStatusBadge(notification.status || undefined)}
              </TableCell>
              <TableCell className="py-4">
                {getPageType(notification.pagename || undefined)}
              </TableCell>
              <TableCell className="py-4">
                <div className="text-sm font-medium text-foreground">
                  {formatDate(notification.createdDate?.toString())}
                </div>
                <div className="text-sm text-muted-foreground mt-1">
                  {notification.createdDate ? 
                    new Date(notification.createdDate).toLocaleDateString('ar-SA') : 
                    "غير محدد"
                  }
                </div>
              </TableCell>
              <TableCell className="py-4">
                <TooltipProvider>
                  <div className="flex items-center gap-1">
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="p-2.5 rounded-xl text-primary hover:bg-primary hover:bg-opacity-10 transition-all duration-200"
                          onClick={() => onViewDetails(notification)}
                        >
                          <Eye className="w-4 h-4" />
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent>عرض التفاصيل</TooltipContent>
                    </Tooltip>

                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="p-2.5 rounded-xl text-green-600 hover:bg-green-50 dark:hover:bg-green-900/20 transition-all duration-200"
                          onClick={() => onApprove(notification.id)}
                        >
                          <Check className="w-4 h-4" />
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent>موافقة</TooltipContent>
                    </Tooltip>

                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="p-2.5 rounded-xl text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all duration-200"
                          onClick={() => onReject(notification.id)}
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent>رفض</TooltipContent>
                    </Tooltip>

                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="p-2.5 rounded-xl text-muted-foreground hover:text-foreground hover:bg-accent transition-all duration-200"
                          onClick={() => onShowMenu(notification)}
                        >
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent>المزيد</TooltipContent>
                    </Tooltip>
                  </div>
                </TooltipProvider>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
