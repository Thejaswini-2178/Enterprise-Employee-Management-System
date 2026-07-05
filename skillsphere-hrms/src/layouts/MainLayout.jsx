// // import Header from "../components/layout/Header";
// // import Sidebar from "../components/layout/Sidebar";
// // import Footer from "../components/layout/Footer";

// // const MainLayout = () => {
// //   return (
// //     <div className="flex bg-slate-100">
// //       <Sidebar />

// //       <div className="flex min-h-screen flex-1 flex-col">
// //         <Header />

// //         <main className="flex-1 p-6">
// //           <div className="rounded-xl border border-dashed border-gray-300 bg-white p-10 text-center text-gray-500">
// //             Dashboard Content Coming Soon...
// //           </div>
// //         </main>

// //         <Footer />
// //       </div>
// //     </div>
// //   );
// // };

// // export default MainLayout;


// // import { Outlet } from "react-router-dom";
// // import Header from "../components/layout/Header";
// // import Sidebar from "../components/layout/Sidebar";
// // import Footer from "../components/layout/Footer";

// // const MainLayout = () => {
// //   return (
// //     <div className="flex min-h-screen bg-slate-100">
// //       <Sidebar />

// //       <div className="flex flex-1 flex-col">
// //         <Header />

// //         <main className="flex-1 p-6">
// //           <Outlet />
// //         </main>

// //         <Footer />
// //       </div>
// //     </div>
// //   );
// // };

// // export default MainLayout;

// // import { Outlet } from "react-router-dom";
// // import Header from "../components/layout/Header";
// // import Sidebar from "../components/layout/Sidebar";
// // import Footer from "../components/layout/Footer";

// // const MainLayout = () => {
// //   return (
// //     <div className="flex min-h-screen bg-slate-100">
// //       <Sidebar />

// //       <div className="flex flex-1 flex-col">
// //         <Header />

// //         <main className="flex-1 p-6">
// //           <Outlet />
// //         </main>

// //         <Footer />
// //       </div>
// //     </div>
// //   );
// // };

// // export default MainLayout;

// import { Outlet } from "react-router-dom";
// import Header from "../components/layout/Header";
// import Sidebar from "../components/layout/Sidebar";
// import Footer from "../components/layout/Footer";

// const MainLayout = () => {
//   return (
//     <div className="flex h-screen bg-slate-100 overflow-hidden">
//       {/* Sidebar */}
//       <Sidebar />

//       {/* Right Side */}
//       <div className="flex flex-col flex-1 overflow-hidden">
//         {/* Header */}
//         <Header />

//         {/* Page Content */}
//         <main className="flex-1 overflow-y-auto p-6">
//           <Outlet />
//         </main>

//         {/* Footer */}
//         <Footer />
//       </div>
//     </div>
//   );
// };

// export default MainLayout;


// import { Outlet, useNavigate } from "react-router-dom";
// import Header from "../components/layout/Header";
// import Sidebar from "../components/layout/Sidebar";
// import Footer from "../components/layout/Footer";

// const MainLayout = () => {
//   const navigate = useNavigate();

//   const handleLogout = () => {
//     localStorage.removeItem("auth");
//     navigate("/login");
//   };

//   return (
//     <div className="flex bg-slate-100">

//       <Sidebar />

//       <div className="flex min-h-screen flex-1 flex-col">

//         {/* Header with logout action */}
//         <Header onLogout={handleLogout} />

//         <main className="flex-1 p-6">
//           <Outlet />
//         </main>

//         <Footer />

//       </div>
//     </div>
//   );
// };

// export default MainLayout;


import { Outlet } from "react-router-dom";
import Header from "../components/layout/Header";
import Sidebar from "../components/layout/Sidebar";
import Footer from "../components/layout/Footer";

const MainLayout = () => {
  return (
    <div className="flex min-h-screen bg-slate-100">

      {/* Sidebar */}
      <Sidebar />

      {/* Main Area */}
      <div className="flex flex-col flex-1">

        {/* Header */}
        <Header />

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-6">
          <Outlet />
        </main>

        {/* Footer */}
        <Footer />

      </div>

    </div>
  );
};

export default MainLayout;