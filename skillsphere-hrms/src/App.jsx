// // // function App() {
// // //   return (
// // //     <div className="flex min-h-screen items-center justify-center bg-slate-100">
// // //       <div className="rounded-2xl bg-white p-10 shadow-2xl">
// // //         <h1 className="text-4xl font-bold text-blue-600">
// // //           SkillSphere HRMS
// // //         </h1>

// // //         <p className="mt-4 text-slate-600">
// // //           Enterprise Employee Management System
// // //         </p>
// // //       </div>
// // //     </div>
// // //   );
// // // }

// // // import MainLayout from "./layouts/MainLayout";

// // // function App() {
// // //   return <MainLayout />;
// // // }

// // // export default App;

// // import MainLayout from "./layouts/MainLayout";

// // function App() {
// //   return <MainLayout />;
// // }

// // export default App;

// // import { BrowserRouter } from "react-router-dom";
// // import AppRoutes from "./routes/AppRoutes";

// // function App() {
// //   return (
// //     <BrowserRouter>
// //       <AppRoutes />
// //     </BrowserRouter>
// //   );
// // }

// // export default App;
// import { BrowserRouter } from "react-router-dom";
// import AppRoutes from "./routes/AppRoutes";

// function App() {
//   return (
//     <BrowserRouter>
//       <AppRoutes />
//     </BrowserRouter>
//   );
// }

// export default App;


// import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
// import MainLayout from "./layouts/MainLayout";

// import Dashboard from "./pages/dashboard/Dashboard";
// import Employees from "./pages/employees/Employees";
// import Departments from "./pages/departments/Departments";
// import Attendance from "./pages/attendance/Attendance";
// import Leave from "./pages/leave/Leave";
// import Payroll from "./pages/payroll/Payroll";
// import Performance from "./pages/performance/Performance";
// import Recruitment from "./pages/recruitment/Recruitment";
// import Reports from "./pages/reports/Reports";
// import Settings from "./pages/settings/Settings";
// import Login from "./pages/authentication/Login";

// const isAuth = () => localStorage.getItem("auth") === "true";

// const ProtectedRoute = ({ children }) => {
//   return isAuth() ? children : <Navigate to="/login" />;
// };

// function App() {
//   return (
//     <BrowserRouter>
//       <Routes>

//         {/* LOGIN */}
//         <Route path="/login" element={<Login />} />

//         {/* PROTECTED APP */}
//         <Route
//           path="/"
//           element={
//             <ProtectedRoute>
//               <MainLayout />
//             </ProtectedRoute>
//           }
//         >
//           <Route index element={<Dashboard />} />
//           <Route path="employees" element={<Employees />} />
//           <Route path="departments" element={<Departments />} />
//           <Route path="attendance" element={<Attendance />} />
//           <Route path="leave" element={<Leave />} />
//           <Route path="payroll" element={<Payroll />} />
//           <Route path="performance" element={<Performance />} />
//           <Route path="recruitment" element={<Recruitment />} />
//           <Route path="reports" element={<Reports />} />
//           <Route path="settings" element={<Settings />} />
//         </Route>

//       </Routes>
//     </BrowserRouter>
//   );
// }

// export default App;
import { Routes, Route, Navigate } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";

import Dashboard from "./pages/dashboard/Dashboard";
import Employees from "./pages/employees/Employees";
import Departments from "./pages/departments/Departments";
import Attendance from "./pages/attendance/Attendance";
import Leave from "./pages/leave/Leave";
import Payroll from "./pages/payroll/Payroll";
import Performance from "./pages/performance/Performance";
import Recruitment from "./pages/recruitment/Recruitment";
import Reports from "./pages/reports/Reports";
import Settings from "./pages/settings/Settings";
import Login from "./pages/authentication/Login";

// const isAuth = () => {
//   return localStorage.getItem("auth") === "true";
// };
const isAuth = () => {
  return sessionStorage.getItem("auth") === "true";
};

const ProtectedRoute = ({ children }) => {
  if (!isAuth()) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

export default function App() {
  return (
    <Routes>

      {/* LOGIN */}
      <Route path="/login" element={<Login />} />

      {/* PROTECTED APP */}
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <MainLayout />
          </ProtectedRoute>
        }
      >

        <Route index element={<Navigate to="/dashboard" replace />} />

        <Route path="dashboard" element={<Dashboard />} />
        <Route path="employees" element={<Employees />} />
        <Route path="departments" element={<Departments />} />
        <Route path="attendance" element={<Attendance />} />
        <Route path="leave" element={<Leave />} />
        <Route path="payroll" element={<Payroll />} />
        <Route path="performance" element={<Performance />} />
        <Route path="recruitment" element={<Recruitment />} />
        <Route path="reports" element={<Reports />} />
        <Route path="settings" element={<Settings />} />

      </Route>

      {/* SAFE FALLBACK */}
      <Route path="*" element={<Navigate to="/login" replace />} />

    </Routes>
  );
}