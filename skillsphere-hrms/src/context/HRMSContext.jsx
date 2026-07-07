// import { createContext, useContext, useState } from "react";
import { createContext, useContext, useState, useEffect } from "react";

import { employees as employeeData } from "../data/employees";
import { departments as departmentData } from "../data/departments";
import { attendance as attendanceData } from "../data/attendance";
import { leaves as leaveData } from "../data/leaves";

const HRMSContext = createContext();
const getStorageData = (key, defaultValue) => {
  const saved = localStorage.getItem(key);

  return saved
    ? JSON.parse(saved)
    : defaultValue;
};

export const HRMSProvider = ({ children }) => {
  const [employees, setEmployees] = useState(
    getStorageData("employees", employeeData)
  );

  const [departments, setDepartments] = useState(
    getStorageData("departments", departmentData)
  );

  const [attendance, setAttendance] = useState(
    getStorageData("attendance", attendanceData)
  );

  const [leaves, setLeaves] = useState(
    getStorageData("leaves", leaveData)
  );

  const [reviews, setReviews] = useState(
    getStorageData("reviews", [])
  );

  const [notifications, setNotifications] = useState(
    getStorageData("notifications", [])
  );

  const addNotification = (title, message) => {
    const notification = {
      id: Date.now(),
      title,
      message,
      time: new Date().toLocaleString(),
      read: false,
    };

    setNotifications((prev) => [notification, ...prev]);
  };

  const markAsRead = (id) => {
    setNotifications((prev) =>
      prev.map((n) =>
        n.id === id ? { ...n, read: true } : n
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications((prev) =>
      prev.map((n) => ({
        ...n,
        read: true,
      }))
    );
  };

  const deleteNotification = (id) => {
    setNotifications((prev) =>
      prev.filter((n) => n.id !== id)
    );
  };

  const clearNotifications = () => {
    setNotifications([]);
  };
  useEffect(() => {
  localStorage.setItem(
    "employees",
    JSON.stringify(employees)
  );
}, [employees]);


useEffect(() => {
  localStorage.setItem(
    "departments",
    JSON.stringify(departments)
  );
}, [departments]);


useEffect(() => {
  localStorage.setItem(
    "attendance",
    JSON.stringify(attendance)
  );
}, [attendance]);


useEffect(() => {
  localStorage.setItem(
    "leaves",
    JSON.stringify(leaves)
  );
}, [leaves]);


useEffect(() => {
  localStorage.setItem(
    "reviews",
    JSON.stringify(reviews)
  );
}, [reviews]);


useEffect(() => {
  localStorage.setItem(
    "notifications",
    JSON.stringify(notifications)
  );
}, [notifications]);

  return (
    <HRMSContext.Provider
      value={{
        employees,
        setEmployees,

        departments,
        setDepartments,

        attendance,
        setAttendance,

        leaves,
        setLeaves,

        reviews,
        setReviews,

        notifications,
        setNotifications,

        addNotification,
        markAsRead,
        markAllAsRead,
        deleteNotification,
        clearNotifications,
      }}
    >
      {children}
    </HRMSContext.Provider>
  );
};

export const useHRMS = () => useContext(HRMSContext);