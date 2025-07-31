import * as React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, MoreHorizontal, Download } from "lucide-react";

interface FiltersControlsProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  activeFilter: string;
  onFilterChange: (value: string) => void;
  sortOrder: string;
  onSortChange: (value: string) => void;
  onBulkActions: () => void;
  onExport: () => void;
}

export function FiltersControls({
  searchTerm,
  onSearchChange,
  activeFilter,
  onFilterChange,
  sortOrder,
  onSortChange,
  onBulkActions,
  onExport
}: FiltersControlsProps) {
  return (
    <div className="p-8 border-b border-border bg-gradient-to-r from-muted to-background" dir="rtl">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative">
            <Search className="absolute right-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              type="text"
              placeholder="البحث في الإشعارات..."
              className="pl-4 pr-12 w-full sm:w-96 h-12 bg-background backdrop-blur-sm border-border focus:border-primary focus:ring-2 focus:ring-primary rounded-xl transition-all duration-200"
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
            />
          </div>

          <Select value={activeFilter} onValueChange={onFilterChange}>
            <SelectTrigger className="w-48 h-12 bg-background backdrop-blur-sm border-border rounded-xl">
              <SelectValue placeholder="جميع الحالات" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">جميع الحالات</SelectItem>
              <SelectItem value="pending">قيد المراجعة</SelectItem>
              <SelectItem value="approved">تم الموافقة</SelectItem>
              <SelectItem value="rejected">تم الرفض</SelectItem>
            </SelectContent>
          </Select>

          <Select value="all" onValueChange={() => {}}>
            <SelectTrigger className="w-48 h-12 bg-background backdrop-blur-sm border-border rounded-xl">
              <SelectValue placeholder="جميع الأنواع" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">جميع الأنواع</SelectItem>
              <SelectItem value="payment">المدفوعات</SelectItem>
              <SelectItem value="registration">تسجيل المركبات</SelectItem>
              <SelectItem value="insurance">التأمين</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="flex items-center gap-3">
          <Select value={sortOrder} onValueChange={onSortChange}>
            <SelectTrigger className="w-48 h-12 bg-background backdrop-blur-sm border-border rounded-xl">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="newest">الأحدث أولاً</SelectItem>
              <SelectItem value="oldest">الأقدم أولاً</SelectItem>
            </SelectContent>
          </Select>

          <Button
            variant="default"
            className="h-12 px-6 bg-gradient-to-r from-primary to-primary hover:from-primary hover:to-primary shadow-lg hover:shadow-xl transition-all duration-200 rounded-xl btn-hover-lift"
            onClick={onBulkActions}
          >
            <MoreHorizontal className="w-5 h-5 ml-2" />
            إجراءات متعددة
          </Button>

          <Button
            variant="default"
            className="h-12 px-6 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 shadow-lg hover:shadow-xl transition-all duration-200 rounded-xl btn-hover-lift"
            onClick={onExport}
          >
            <Download className="w-5 h-5 ml-2" />
            تصدير
          </Button>
        </div>
      </div>
    </div>
  );
}
