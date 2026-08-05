"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

interface NotificationContextType {
  notificationCount: number;
  incrementNotification: () => void;
  resetNotifications: () => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export function NotificationProvider({ children }: { children: React.ReactNode }) {
  const [notificationCount, setNotificationCount] = useState(0);

  // Load from local storage on mount
  useEffect(() => {
    const saved = localStorage.getItem("luxonn_notifications");
    if (saved) {
      setNotificationCount(parseInt(saved, 10));
    }
  }, []);

  const incrementNotification = () => {
    setNotificationCount((prev) => {
      const newCount = prev + 1;
      localStorage.setItem("luxonn_notifications", newCount.toString());
      return newCount;
    });
  };

  const resetNotifications = () => {
    setNotificationCount(0);
    localStorage.removeItem("luxonn_notifications");
  };

  return (
    <NotificationContext.Provider value={{ notificationCount, incrementNotification, resetNotifications }}>
      {children}
    </NotificationContext.Provider>
  );
}

export function useNotification() {
  const context = useContext(NotificationContext);
  if (context === undefined) {
    throw new Error("useNotification must be used within a NotificationProvider");
  }
  return context;
}
