import * as React from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { X } from "lucide-react";
import type { Notification } from "@shared/schema";

interface DetailModalProps {
  notification: Notification | null;
  isOpen: boolean;
  onClose: () => void;
  onApprove: (id: string) => void;
  onReject: (id: string) => void;
}

export function DetailModal({ 
  notification, 
  isOpen, 
  onClose, 
  onApprove, 
  onReject 
}: DetailModalProps) {
  if (!notification) return null;

  const getStatusBadge = (status?: string) => {
    if (!status || status === "pending") {
      return (
        <Badge variant="outline" className="bg-amber-100 dark:bg-amber-900/20 text-amber-800 dark:text-amber-400 border-amber-200 dark:border-amber-800">
          قيد المراجعة
        </Badge>
      );
    } else if (status === "approved") {
      return (
        <Badge variant="outline" className="bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-400 border-green-200 dark:border-green-800">
          تم الموافقة
        </Badge>
      );
    } else {
      return (
        <Badge variant="outline" className="bg-red-100 dark:bg-red-900/20 text-red-800 dark:text-red-400 border-red-200 dark:border-red-800">
          تم الرفض
        </Badge>
      );
    }
  };

  const formatCardNumber = (cardNumber?: string) => {
    if (!cardNumber) return "غير محدد";
    return `**** **** **** ${cardNumber.slice(-4)}`;
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto" dir="rtl">
        <DialogHeader>
          <DialogTitle className="flex items-center justify-between">
            <span>تفاصيل الإشعار</span>
            <Button
              variant="ghost"
              size="sm"
              className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
              onClick={onClose}
            >
              <X className="w-5 h-5" />
            </Button>
          </DialogTitle>
        </DialogHeader>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Personal Information */}
          <div className="space-y-4">
            <h4 className="text-md font-medium text-gray-900 dark:text-white">المعلومات الشخصية</h4>
            <div className="space-y-3">
              <div>
                <label className="text-sm font-medium text-gray-500 dark:text-gray-400">الاسم الكامل</label>
                <p className="text-sm text-gray-900 dark:text-white">
                  {notification.fullName || notification.documentOwnerFullName || "غير محدد"}
                </p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500 dark:text-gray-400">رقم الهاتف</label>
                <p className="text-sm text-gray-900 dark:text-white">
                  {notification.phone || "غير محدد"}
                </p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500 dark:text-gray-400">رقم الهوية</label>
                <p className="text-sm text-gray-900 dark:text-white">
                  {notification.ownerIdentityNumber || "غير محدد"}
                </p>
              </div>
              {notification.phone2 && (
                <div>
                  <label className="text-sm font-medium text-gray-500 dark:text-gray-400">رقم الهاتف الثاني</label>
                  <p className="text-sm text-gray-900 dark:text-white">{notification.phone2}</p>
                </div>
              )}
            </div>
          </div>

          {/* Payment Information */}
          <div className="space-y-4">
            <h4 className="text-md font-medium text-gray-900 dark:text-white">معلومات الدفع</h4>
            <div className="space-y-3">
              <div>
                <label className="text-sm font-medium text-gray-500 dark:text-gray-400">رقم البطاقة</label>
                <p className="text-sm text-gray-900 dark:text-white font-mono">
                  {formatCardNumber(notification.cardNumber || undefined)}
                </p>
              </div>
              {notification.cardMonth && notification.cardYear && (
                <div>
                  <label className="text-sm font-medium text-gray-500 dark:text-gray-400">تاريخ الانتهاء</label>
                  <p className="text-sm text-gray-900 dark:text-white">
                    {notification.cardMonth}/{notification.cardYear}
                  </p>
                </div>
              )}
              <div>
                <label className="text-sm font-medium text-gray-500 dark:text-gray-400">حالة الدفع</label>
                <div className="mt-1">
                  {getStatusBadge(notification.paymentStatus || undefined)}
                </div>
              </div>
            </div>
          </div>

          {/* Vehicle Information */}
          {notification.vehicleType && (
            <div className="space-y-4">
              <h4 className="text-md font-medium text-gray-900 dark:text-white">معلومات المركبة</h4>
              <div className="space-y-3">
                <div>
                  <label className="text-sm font-medium text-gray-500 dark:text-gray-400">نوع المركبة</label>
                  <p className="text-sm text-gray-900 dark:text-white">{notification.vehicleType}</p>
                </div>
                {notification.vehicleManufactureNumber && (
                  <div>
                    <label className="text-sm font-medium text-gray-500 dark:text-gray-400">رقم التصنيع</label>
                    <p className="text-sm text-gray-900 dark:text-white">{notification.vehicleManufactureNumber}</p>
                  </div>
                )}
                {notification.serialNumber && (
                  <div>
                    <label className="text-sm font-medium text-gray-500 dark:text-gray-400">الرقم التسلسلي</label>
                    <p className="text-sm text-gray-900 dark:text-white">{notification.serialNumber}</p>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Additional Information */}
          <div className="space-y-4">
            <h4 className="text-md font-medium text-gray-900 dark:text-white">معلومات إضافية</h4>
            <div className="space-y-3">
              <div>
                <label className="text-sm font-medium text-gray-500 dark:text-gray-400">تاريخ الإنشاء</label>
                <p className="text-sm text-gray-900 dark:text-white">
                  {notification.createdDate ? 
                    new Date(notification.createdDate).toLocaleString('ar-SA') : 
                    "غير محدد"
                  }
                </p>
              </div>
              <div>
                <label className="text-sm font-medium text-gray-500 dark:text-gray-400">الحالة</label>
                <div className="mt-1">
                  {getStatusBadge(notification.status || undefined)}
                </div>
              </div>
              {notification.pagename && (
                <div>
                  <label className="text-sm font-medium text-gray-500 dark:text-gray-400">نوع الصفحة</label>
                  <p className="text-sm text-gray-900 dark:text-white">{notification.pagename}</p>
                </div>
              )}
            </div>
          </div>
        </div>

        <DialogFooter className="flex gap-3 pt-6">
          <Button
            variant="outline"
            onClick={onClose}
          >
            إغلاق
          </Button>
          <Button
            variant="destructive"
            onClick={() => {
              onReject(notification.id);
              onClose();
            }}
          >
            رفض
          </Button>
          <Button
            variant="default"
            className="bg-green-600 hover:bg-green-700"
            onClick={() => {
              onApprove(notification.id);
              onClose();
            }}
          >
            موافقة
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
