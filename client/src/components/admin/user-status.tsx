import * as React from "react";
import { Badge } from "@/components/ui/badge";
import { onValue, ref } from "firebase/database";
import { database } from "@/lib/firebase";

interface UserStatusProps {
  userId: string;
}

export function UserStatus({ userId }: UserStatusProps) {
  const [status, setStatus] = React.useState<"online" | "offline" | "unknown">("unknown");

  React.useEffect(() => {
    if (!userId) return;

    const userStatusRef = ref(database, `/status/${userId}`);
    const unsubscribe = onValue(userStatusRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        setStatus(data.state === "online" ? "online" : "offline");
      } else {
        setStatus("unknown");
      }
    });

    return () => unsubscribe();
  }, [userId]);

  const getStatusConfig = () => {
    switch (status) {
      case "online":
        return {
          text: "متصل",
          className: "bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-300 border-green-200 dark:border-green-800",
          dotClassName: "bg-green-500 animate-pulse"
        };
      case "offline":
        return {
          text: "غير متصل",
          className: "bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 border-gray-300 dark:border-gray-600",
          dotClassName: "bg-gray-400"
        };
      default:
        return {
          text: "غير معروف",
          className: "bg-amber-100 dark:bg-amber-900/20 text-amber-700 dark:text-amber-300 border-amber-300 dark:border-amber-600",
          dotClassName: "bg-amber-400 animate-pulse"
        };
    }
  };

  const config = getStatusConfig();

  return (
    <Badge variant="outline" className={`text-xs px-2 py-0.5 transition-all duration-200 ${config.className}`}>
      <span className={`mr-1.5 inline-block h-2 w-2 rounded-full ${config.dotClassName}`} />
      {config.text}
    </Badge>
  );
}
