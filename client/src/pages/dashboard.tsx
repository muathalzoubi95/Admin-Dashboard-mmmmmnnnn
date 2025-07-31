import * as React from "react";
import { useState, useEffect, useRef } from "react";
import { useLocation } from "wouter";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { collection, query, orderBy, onSnapshot, doc, updateDoc, writeBatch } from "firebase/firestore";
import { onValue, ref } from "firebase/database";
import { auth, db, database } from "@/lib/firebase";
import { useToast } from "@/hooks/use-toast";
import { Sidebar } from "@/components/admin/sidebar";
import { Header } from "@/components/admin/header";
import { StatsCards } from "@/components/admin/stats-cards";
import { FiltersControls } from "@/components/admin/filters-controls";
import { NotificationsTable } from "@/components/admin/notifications-table";
import { DetailModal } from "@/components/admin/detail-modal";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "@/components/ui/pagination";
import type { Notification } from "@shared/schema";

// Custom hook for online users count
function useOnlineUsersCount() {
  const [onlineUsersCount, setOnlineUsersCount] = useState(0);

  useEffect(() => {
    const onlineUsersRef = ref(database, "status");
    const unsubscribe = onValue(onlineUsersRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const onlineCount = Object.values(data).filter((status: any) => status.state === "online").length;
        setOnlineUsersCount(onlineCount);
      }
    });

    return () => unsubscribe();
  }, []);

  return onlineUsersCount;
}

export default function Dashboard() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [filteredNotifications, setFilteredNotifications] = useState<Notification[]>([]);
  const [paginatedNotifications, setPaginatedNotifications] = useState<Notification[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [activeFilter, setActiveFilter] = useState("all");
  const [sortOrder, setSortOrder] = useState("newest");
  const [selectedNotifications, setSelectedNotifications] = useState<string[]>([]);
  const [selectedNotification, setSelectedNotification] = useState<Notification | null>(null);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  
  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(50);
  const [totalPages, setTotalPages] = useState(0);

  // Audio ref for notification sound
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const previousNotificationCountRef = useRef<number>(0);

  const onlineUsersCount = useOnlineUsersCount();

  // Initialize audio
  useEffect(() => {
    audioRef.current = new Audio("data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmsbCjiN1fPTgjAKIHPH8dCUQAoTXrPl66hUFApGot9yvmsbCjaN1vLTgzAJIXPH8dCUQQoTXrPn66hUFApGod/wvmsbCjaN1vLTgzAJIXLH8dCUQQsUX7Pm66hUFApGodzyv2sbCjaN1vLTgzAJIXLH8dCUQQsUX7Pm66hUFApGodz2v2sbCjaN1vLTgzAJIXLH8dCUQQsUX7Pm66hUFApGodzxvmsbCjaN1vPTgzAJIXLH8dCUQQsUX7Pm66hVFApGodvyvmkbCjaN1vPTgzAJInLH8dCUQQsUX7Pm66hVFApGptvxvmkbCjaN1vPTgzAJInLH8NCUQQsUX7Pm66hVFApGptvxvmkbCjaN1vPTgzAJInLH8NCUQQsUX7Pm66hVFApGptvxvmkbCjaN1vPTgzAJInLH8NCUQQsUX7Pm66hVFApGptvxvmkbCjaN1vPTgzAJInLH8NCVQwsUX7Pm66hVFApGptvxvmkbCjaN1vPTgzAJInLH8NCVQwsUX7Pm66hVFApGptzxvmkbCjaN1vPTgzAJInLH8NCVQwsUX7Pm66hVFApGptzxvmkbCjaN1vPTgzAJInLH8NCVQwsUX7Pm66hVFApGptzxvmkbCjaN1vPTgzAJInLH8NCVQwsUX7Pm66hVFApGptzxvmkbCjaN1vPTgzAJInLH8NCVQwsUX7Pm66hVFApGptzxvmkbCjaN1vPTgzAJInLH8NCVQwsUX7Pm66hVFApGptzxvmkbCjaN1vPTgzAJInLH8NCVQwsUX7Pm66hVFApGptzxvmkbCjaN1vPTgzAJInLH8NCVQwsUX7Pm66hVFApGptzxvmkbCjaN1vPTgzAJInLH8NCVQwsUX7Pm66hVFApGptzxvmkbCjaN1vPTgzAJInLH8NCVQwsUX7Pm66hVFApGptzxvmkbCjaN1vPTgzAJInLH8NCVQwsUX7Pm66hVFApGptzxvmkbCjaN1vPTgzAJInLH8NCVQwsUX7Pm66hVFApGptzxvmkbCjaN1vPTgzAJInLH8NCVQwsUX7Pm66hVFApGptzxvmkbCjaN1vPTgzAJInLH8NCVQwsUX7Pm66hVFApGptzxvmkbC");
    audioRef.current.preload = "auto";
  }, []);

  const playNotificationSound = () => {
    if (soundEnabled && audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch((error) => {
        console.error("Failed to play notification sound:", error);
      });
    }
  };

  // Auth check
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (!user) {
        setLocation("/login");
      } else {
        fetchNotifications();
      }
    });
    return () => unsubscribe();
  }, [setLocation]);

  const fetchNotifications = () => {
    setIsLoading(true);
    const q = query(collection(db, "pays"), orderBy("createdDate", "desc"));

    const unsubscribe = onSnapshot(
      q,
      (querySnapshot) => {
        const notificationsData = querySnapshot.docs
          .map((doc) => ({ id: doc.id, ...doc.data() }) as Notification)
          .filter((notification) => !notification.isHidden);

        // Check for new notifications
        const currentCount = notificationsData.length;
        const previousCount = previousNotificationCountRef.current;

        if (previousCount > 0 && currentCount > previousCount && soundEnabled) {
          playNotificationSound();
          toast({
            title: "إشعار جديد",
            description: "وصل إشعار جديد إلى النظام",
          });
        }

        previousNotificationCountRef.current = currentCount;
        setNotifications(notificationsData);
        setIsLoading(false);
      },
      (error) => {
        console.error("Error fetching notifications:", error);
        setIsLoading(false);
        toast({
          title: "خطأ",
          description: "حدث خطأ أثناء جلب البيانات",
          variant: "destructive",
        });
      }
    );

    return unsubscribe;
  };

  // Filter and search logic
  useEffect(() => {
    let filtered = notifications;

    // Apply search filter
    if (searchTerm.trim()) {
      filtered = filtered.filter((notification) =>
        notification.fullName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        notification.documentOwnerFullName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        notification.phone?.includes(searchTerm) ||
        notification.cardNumber?.includes(searchTerm)
      );
    }

    // Apply status filter
    if (activeFilter && activeFilter !== "all") {
      filtered = filtered.filter((notification) => {
        switch (activeFilter) {
          case "pending":
            return !notification.status || notification.status === "pending";
          case "approved":
            return notification.status === "approved";
          case "rejected":
            return notification.status === "rejected";
          default:
            return true;
        }
      });
    }

    // Apply sorting
    filtered = [...filtered].sort((a, b) => {
      const dateA = new Date(a.createdDate || 0).getTime();
      const dateB = new Date(b.createdDate || 0).getTime();
      return sortOrder === "newest" ? dateB - dateA : dateA - dateB;
    });

    setFilteredNotifications(filtered);
    setCurrentPage(1); // Reset to first page when filters change
  }, [notifications, searchTerm, activeFilter, sortOrder]);

  // Pagination logic
  useEffect(() => {
    const totalItems = filteredNotifications.length;
    const pages = Math.ceil(totalItems / itemsPerPage);
    setTotalPages(pages);

    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const paginatedData = filteredNotifications.slice(startIndex, endIndex);
    setPaginatedNotifications(paginatedData);
  }, [filteredNotifications, currentPage, itemsPerPage]);

  // Calculate stats
  const stats = React.useMemo(() => {
    const total = notifications.length;
    const pending = notifications.filter(n => !n.status || n.status === "pending").length;
    const approved = notifications.filter(n => n.status === "approved").length;
    const rejected = notifications.filter(n => n.status === "rejected").length;
    
    return { total, pending, approved, rejected };
  }, [notifications]);

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
      toast({
        title: "تم التحديث",
        description: "تم تحديث البيانات بنجاح",
      });
    }, 1000);
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      setLocation("/login");
    } catch (error) {
      console.error("Error signing out:", error);
      toast({
        title: "خطأ",
        description: "حدث خطأ أثناء تسجيل الخروج",
        variant: "destructive",
      });
    }
  };

  const handleApprove = async (id: string) => {
    try {
      const docRef = doc(db, "pays", id);
      await updateDoc(docRef, {
        status: "approved",
        paymentStatus: "approved",
      });
      
      playNotificationSound();
      toast({
        title: "تم الموافقة",
        description: "تم قبول الطلب بنجاح",
      });
    } catch (error) {
      console.error("Error approving notification:", error);
      toast({
        title: "خطأ",
        description: "حدث خطأ أثناء الموافقة على الطلب",
        variant: "destructive",
      });
    }
  };

  const handleReject = async (id: string) => {
    try {
      const docRef = doc(db, "pays", id);
      await updateDoc(docRef, {
        status: "rejected",
        paymentStatus: "rejected",
      });
      
      playNotificationSound();
      toast({
        title: "تم الرفض",
        description: "تم رفض الطلب",
        variant: "destructive",
      });
    } catch (error) {
      console.error("Error rejecting notification:", error);
      toast({
        title: "خطأ",
        description: "حدث خطأ أثناء رفض الطلب",
        variant: "destructive",
      });
    }
  };

  const handleSelectNotification = (id: string, selected: boolean) => {
    if (selected) {
      setSelectedNotifications(prev => [...prev, id]);
    } else {
      setSelectedNotifications(prev => prev.filter(nId => nId !== id));
    }
  };

  const handleSelectAll = (selected: boolean) => {
    if (selected) {
      setSelectedNotifications(paginatedNotifications.map(n => n.id));
    } else {
      setSelectedNotifications([]);
    }
  };

  const handleViewDetails = (notification: Notification) => {
    setSelectedNotification(notification);
    setShowDetailModal(true);
  };

  const handleBulkActions = () => {
    if (selectedNotifications.length === 0) {
      toast({
        title: "تحديد مطلوب",
        description: "يرجى تحديد إشعار واحد على الأقل",
        variant: "destructive",
      });
      return;
    }
    // Implement bulk actions logic
    toast({
      title: "الإجراءات المتعددة",
      description: `تم تحديد ${selectedNotifications.length} إشعار`,
    });
  };

  const handleExport = () => {
    // Implement export logic
    toast({
      title: "التصدير",
      description: "سيتم تصدير البيانات قريباً",
    });
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex" dir="rtl">
        <div className="w-64 bg-white dark:bg-gray-800 border-l border-gray-200 dark:border-gray-700 p-6">
          <Skeleton className="h-8 w-48 mb-8" />
          <div className="space-y-2">
            {[1, 2, 3, 4, 5].map((i) => (
              <Skeleton key={i} className="h-10 w-full" />
            ))}
          </div>
        </div>
        <div className="flex-1 p-6">
          <Skeleton className="h-16 w-full mb-6" />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            {[1, 2, 3, 4].map((i) => (
              <Skeleton key={i} className="h-32 w-full" />
            ))}
          </div>
          <Skeleton className="h-96 w-full" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted flex" dir="rtl">
      <Sidebar
        notificationCount={stats.total}
        currentUser={{ name: "أحمد محمد", role: "مدير النظام" }}
        onLogout={handleLogout}
      />

      <main className="flex-1 overflow-auto">
        <Header
          onlineUsersCount={onlineUsersCount}
          soundEnabled={soundEnabled}
          onToggleSound={() => setSoundEnabled(!soundEnabled)}
          onRefresh={handleRefresh}
          isRefreshing={isRefreshing}
        />

        <div className="p-8 space-y-8">
          <StatsCards stats={stats} />

          <div className="bg-card backdrop-blur-xl rounded-2xl border border-border shadow-xl overflow-hidden">
            <FiltersControls
              searchTerm={searchTerm}
              onSearchChange={setSearchTerm}
              activeFilter={activeFilter}
              onFilterChange={setActiveFilter}
              sortOrder={sortOrder}
              onSortChange={setSortOrder}
              onBulkActions={handleBulkActions}
              onExport={handleExport}
            />

            <NotificationsTable
              notifications={paginatedNotifications}
              selectedNotifications={selectedNotifications}
              onSelectNotification={handleSelectNotification}
              onSelectAll={handleSelectAll}
              onViewDetails={handleViewDetails}
              onApprove={handleApprove}
              onReject={handleReject}
              onShowMenu={(notification) => {
                setSelectedNotification(notification);
                // Show context menu
              }}
            />

            {/* Pagination */}
            <div className="px-8 py-6 border-t border-border bg-muted">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-sm text-muted-foreground font-medium">عرض</span>
                  <select
                    className="px-3 py-2 border border-border rounded-xl bg-background text-foreground text-sm font-medium focus:border-primary focus:ring-2 focus:ring-primary transition-all"
                    value={itemsPerPage}
                    onChange={(e) => setItemsPerPage(Number(e.target.value))}
                  >
                    <option value="25">25</option>
                    <option value="50">50</option>
                    <option value="100">100</option>
                  </select>
                  <span className="text-sm text-muted-foreground font-medium">من</span>
                  <span className="text-sm font-bold text-foreground px-2 py-1 bg-primary bg-opacity-10 rounded-lg">
                    {filteredNotifications.length.toLocaleString()}
                  </span>
                  <span className="text-sm text-muted-foreground font-medium">عنصر</span>
                </div>

                <Pagination>
                  <PaginationContent>
                    <PaginationItem>
                      <PaginationPrevious
                        onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                        className={currentPage === 1 ? "pointer-events-none opacity-50" : "cursor-pointer"}
                      />
                    </PaginationItem>
                    
                    {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                      const pageNum = Math.max(1, currentPage - 2) + i;
                      if (pageNum > totalPages) return null;
                      
                      return (
                        <PaginationItem key={pageNum}>
                          <PaginationLink
                            onClick={() => setCurrentPage(pageNum)}
                            isActive={currentPage === pageNum}
                            className="cursor-pointer"
                          >
                            {pageNum}
                          </PaginationLink>
                        </PaginationItem>
                      );
                    })}
                    
                    <PaginationItem>
                      <PaginationNext
                        onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                        className={currentPage === totalPages ? "pointer-events-none opacity-50" : "cursor-pointer"}
                      />
                    </PaginationItem>
                  </PaginationContent>
                </Pagination>
              </div>
            </div>
          </div>
        </div>
      </main>

      <DetailModal
        notification={selectedNotification}
        isOpen={showDetailModal}
        onClose={() => setShowDetailModal(false)}
        onApprove={handleApprove}
        onReject={handleReject}
      />
    </div>
  );
}
