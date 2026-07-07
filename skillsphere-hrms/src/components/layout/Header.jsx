// import { useNavigate } from "react-router-dom";
// import { Bell } from "lucide-react";
// import { useState } from "react";

// const Header = () => {
//   const navigate = useNavigate();
//   const [showNotifications, setShowNotifications] = useState(false);

//   const handleLogout = () => {
//     sessionStorage.clear();

//     navigate("/login", { replace: true });

//     window.history.pushState(null, "", "/login");
//   };

//   return (
//     <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 shadow-sm">

//       {/* Company Name */}
//       <h1 className="text-xl font-bold text-blue-600">
//         SkillSphere HRMS
//       </h1>

//       <div className="flex items-center gap-4">

//         {/* Notification */}
//         <div className="relative">

//           <button
//             onClick={() => setShowNotifications(!showNotifications)}
//             className="relative rounded-lg bg-slate-100 p-2 hover:bg-slate-200"
//           >
//             <Bell size={20} />

//             <span className="absolute -top-1 -right-1 h-2.5 w-2.5 rounded-full bg-red-500"></span>
//           </button>

//           {showNotifications && (
//             <div className="absolute right-0 mt-3 w-72 rounded-xl border bg-white shadow-xl z-50">

//               <div className="border-b p-3 font-semibold">
//                 Notifications
//               </div>

//               <div className="p-3 text-sm text-slate-600">
//                 No new notifications.
//               </div>

//             </div>
//           )}

//         </div>

//         {/* Logout */}
//         <button
//           onClick={handleLogout}
//           className="rounded-lg bg-red-500 px-4 py-2 text-white hover:bg-red-600"
//         >
//           Logout
//         </button>

//         {/* Profile */}
//         <div className="flex items-center gap-3">

//           <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-white font-semibold">
//             A
//           </div>

//           <div>
//             <p className="font-semibold">Admin</p>
//             <p className="text-xs text-slate-500">
//               HR Manager
//             </p>
//           </div>

//         </div>

//       </div>

//     </header>
//   );
// };

// export default Header;




// import { useNavigate } from "react-router-dom";
// import { Bell, User } from "lucide-react";
// import { useEffect, useRef, useState } from "react";

// const Header = () => {
//   const navigate = useNavigate();
//   const { notifications } = useHRMS();

//   const [showNotifications, setShowNotifications] = useState(false);
//   const [showProfile, setShowProfile] = useState(false);

//   const notifRef = useRef();
//   const profileRef = useRef();

//   const handleLogout = () => {
//     sessionStorage.clear();
//     navigate("/login", { replace: true });
//   };

//   // CLOSE ON OUTSIDE CLICK (IMPORTANT)
//   useEffect(() => {
//     const handleClickOutside = (event) => {
//       if (notifRef.current && !notifRef.current.contains(event.target)) {
//         setShowNotifications(false);
//       }
//       if (profileRef.current && !profileRef.current.contains(event.target)) {
//         setShowProfile(false);
//       }
//     };

//     document.addEventListener("mousedown", handleClickOutside);
//     return () => document.removeEventListener("mousedown", handleClickOutside);
//   }, []);

//   return (
//     <header className="h-16 bg-white border-b flex items-center justify-between px-6 shadow-sm">

//       {/* LEFT */}
//       <h1 className="text-xl font-bold text-blue-600">
//         SkillSphere HRMS
//       </h1>

//       {/* RIGHT */}
//       <div className="flex items-center gap-4">

//         {/* NOTIFICATIONS */}
//         <div className="relative" ref={notifRef}>
//           <button
//             onClick={() => setShowNotifications(!showNotifications)}
//             className="relative rounded-lg bg-slate-100 p-2 hover:bg-slate-200"
//           >
//             <Bell size={20} />
//             <span className="absolute -top-1 -right-1 h-2.5 w-2.5 rounded-full bg-red-500"></span>
//           </button>

//           {showNotifications && (
//             <div className="absolute right-0 mt-3 w-72 rounded-xl border bg-white shadow-xl z-50">
//               <div className="border-b p-3 font-semibold">
//                 Notifications
//               </div>

//               <div className="p-3 text-sm text-slate-600 space-y-2">
//                 <p>✔ New employee added</p>
//                 <p>✔ Payroll processed</p>
//                 <p>✔ Leave request pending</p>
//               </div>
//             </div>
//           )}
//         </div>

//         {/* PROFILE */}
//         <div className="relative" ref={profileRef}>
//           <button
//             onClick={() => setShowProfile(!showProfile)}
//             className="flex items-center gap-2"
//           >
//             <div className="h-10 w-10 flex items-center justify-center rounded-full bg-blue-600 text-white font-semibold">
//               A
//             </div>

//             <div className="text-left">
//               <p className="font-semibold text-sm">Admin</p>
//               <p className="text-xs text-slate-500">HR Manager</p>
//             </div>
//           </button>

//           {showProfile && (
//             <div className="absolute right-0 mt-3 w-64 rounded-xl border bg-white shadow-xl z-50 p-4 space-y-2">

//               <div className="flex items-center gap-2">
//                 <User size={18} />
//                 <p className="font-semibold">Profile</p>
//               </div>

//               <hr />

//               <p className="text-sm"><b>Name:</b> Admin</p>
//               <p className="text-sm"><b>Email:</b> admin@hrms.com</p>
//               <p className="text-sm"><b>Role:</b> HR Manager</p>

//               <button
//                 onClick={handleLogout}
//                 className="w-full mt-2 bg-red-500 text-white py-2 rounded-lg hover:bg-red-600"
//               >
//                 Logout
//               </button>
//             </div>
//           )}
//         </div>

//       </div>
//     </header>
//   );
// };

// export default Header;


// import { useNavigate } from "react-router-dom";
// import { Bell, User } from "lucide-react";
// import { useState } from "react";

// const Header = () => {
//   const navigate = useNavigate();

//   // ================= STATES =================
//   const [showNotifications, setShowNotifications] = useState(false);
//   const [showProfile, setShowProfile] = useState(false);

//   const [notifications] = useState([
//     { id: 1, message: "New employee added" },
//     { id: 2, message: "Leave request pending approval" },
//     { id: 3, message: "Payroll updated successfully" },
//   ]);

//   // ================= LOGOUT =================
//   const handleLogout = () => {
//     sessionStorage.clear();
//     navigate("/login", { replace: true });
//     window.history.pushState(null, "", "/login");
//   };

//   return (
//     <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 shadow-sm">

//       {/* ================= BRAND ================= */}
//       <h1 className="text-xl font-bold text-blue-600">
//         SkillSphere HRMS
//       </h1>

//       {/* ================= RIGHT SIDE ================= */}
//       <div className="flex items-center gap-4 relative">

//         {/* ================= NOTIFICATIONS ================= */}
//         <div className="relative">

//           <button
//             onClick={() => {
//               setShowNotifications(!showNotifications);
//               setShowProfile(false);
//             }}
//             className="relative rounded-lg bg-slate-100 p-2 hover:bg-slate-200"
//           >
//             <Bell size={20} />

//             {notifications.length > 0 && (
//               <span className="absolute -top-1 -right-1 h-2.5 w-2.5 rounded-full bg-red-500"></span>
//             )}
//           </button>

//           {showNotifications && (
//             <div className="absolute right-0 mt-3 w-72 rounded-xl border bg-white shadow-xl z-50">

//               <div className="border-b p-3 font-semibold">
//                 Notifications
//               </div>

//               <div className="p-3 text-sm text-slate-600 space-y-2">
//                 {notifications.length > 0 ? (
//                   notifications.map((n) => (
//                     <p key={n.id}>✔ {n.message}</p>
//                   ))
//                 ) : (
//                   <p>No new notifications</p>
//                 )}
//               </div>

//             </div>
//           )}
//         </div>

//         {/* ================= LOGOUT BUTTON ================= */}
//         <button
//           onClick={handleLogout}
//           className="rounded-lg bg-red-500 px-4 py-2 text-white hover:bg-red-600"
//         >
//           Logout
//         </button>

//         {/* ================= PROFILE ================= */}
//         <div className="relative">

//           {/* Avatar */}
//           <button
//             onClick={() => {
//               setShowProfile(!showProfile);
//               setShowNotifications(false);
//             }}
//             className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-white font-semibold"
//           >
//             A
//           </button>

//           {/* Dropdown */}
//           {showProfile && (
//             <div className="absolute right-0 mt-3 w-64 rounded-xl border bg-white shadow-xl z-50 p-4 space-y-2">

//               <div className="flex items-center gap-2">
//                 <User size={18} />
//                 <p className="font-semibold">Profile</p>
//               </div>

//               <hr />

//               <p className="text-sm"><b>Name:</b> Admin</p>
//               <p className="text-sm"><b>Email:</b> admin@hrms.com</p>
//               <p className="text-sm"><b>Role:</b> HR Manager</p>

//               <button
//                 onClick={handleLogout}
//                 className="w-full mt-2 bg-red-500 text-white py-2 rounded-lg hover:bg-red-600"
//               >
//                 Logout
//               </button>

//             </div>
//           )}

//         </div>

//       </div>
//     </header>
//   );
// };

// export default Header;    


// import { useNavigate } from "react-router-dom";
// import { Bell, User, Mail, Phone, Briefcase } from "lucide-react";
// import { useState, useEffect } from "react";

// const Header = () => {
//   const navigate = useNavigate();

//   // ================= STATES =================
//   const [showNotifications, setShowNotifications] = useState(false);
//   const [showProfile, setShowProfile] = useState(false);

//   // ================= PROFILE =================
//   const [profile, setProfile] = useState({
//     name: "Admin",
//     email: "admin@hrms.com",
//     phone: "-",
//     role: "HR Manager",
//   });

//   // ================= NOTIFICATIONS =================
//   const [notifications] = useState([
//     {
//       id: 1,
//       message: "New employee added",
//     },
//     {
//       id: 2,
//       message: "Leave request pending approval",
//     },
//     {
//       id: 3,
//       message: "Payroll updated successfully",
//     },
//   ]);

//   // ================= LOAD PROFILE =================
//   useEffect(() => {
//     const loadProfile = () => {
//       const saved = localStorage.getItem("profile");

//       if (saved) {
//         setProfile(JSON.parse(saved));
//       }
//     };

//     loadProfile();

//     // Update automatically when profile changes
//     window.addEventListener("storage", loadProfile);

//     return () => {
//       window.removeEventListener("storage", loadProfile);
//     };
//   }, []);

//   // ================= LOGOUT =================
//   const handleLogout = () => {
//     sessionStorage.clear();

//     navigate("/login", {
//       replace: true,
//     });

//     window.history.pushState(null, "", "/login");
//   };

//   return (
//         <header className="h-16 bg-white border-b border-slate-200 shadow-sm flex items-center justify-between px-6">

//       {/* ================= BRAND ================= */}
//       <h1 className="text-xl font-bold text-blue-600">
//         SkillSphere HRMS
//       </h1>

//       {/* ================= RIGHT SIDE ================= */}
//       <div className="flex items-center gap-4 relative">

//         {/* ================= NOTIFICATIONS ================= */}
//         <div className="relative">

//           <button
//             onClick={() => {
//               setShowNotifications(!showNotifications);
//               setShowProfile(false);
//             }}
//             className="relative rounded-lg bg-slate-100 p-2 hover:bg-slate-200 transition"
//           >
//             <Bell size={20} />

//             {notifications.length > 0 && (
//               <span className="absolute -top-1 -right-1 h-2.5 w-2.5 rounded-full bg-red-500"></span>
//             )}
//           </button>

//           {showNotifications && (
//             <div className="absolute right-0 mt-3 w-80 rounded-xl border bg-white shadow-xl z-50">

//               <div className="border-b p-3 font-semibold">
//                 Notifications
//               </div>

//               <div className="max-h-72 overflow-y-auto">

//                 {notifications.length > 0 ? (
//                   notifications.map((item) => (
//                     <div
//                       key={item.id}
//                       className="border-b last:border-0 p-3 hover:bg-slate-50"
//                     >
//                       {item.message}
//                     </div>
//                   ))
//                 ) : (
//                   <div className="p-4 text-center text-slate-500">
//                     No new notifications
//                   </div>
//                 )}

//               </div>

//             </div>
//           )}

//         </div>

//         {/* ================= PROFILE ================= */}
//         <div className="relative">

//           <button
//             onClick={() => {
//               const saved = localStorage.getItem("profile");

//               if (saved) {
//                 setProfile(JSON.parse(saved));
//               }

//               setShowProfile(!showProfile);
//               setShowNotifications(false);
//             }}
//             className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-white font-semibold text-lg"
//           >
//             {profile.name
//               ? profile.name.charAt(0).toUpperCase()
//               : "A"}
//           </button>

//           {showProfile && (
//             <div className="absolute right-0 mt-3 w-80 rounded-xl border bg-white shadow-xl z-50">

//               <div className="bg-blue-600 text-white p-5 rounded-t-xl">

//                 <div className="flex items-center gap-3">

//                   <div className="h-14 w-14 rounded-full bg-white text-blue-600 flex items-center justify-center text-2xl font-bold">
//                     {profile.name
//                       ? profile.name.charAt(0).toUpperCase()
//                       : "A"}
//                   </div>

//                   <div>
//                     <h2 className="font-bold text-lg">
//                       {profile.name || "Admin"}
//                     </h2>

//                     <p className="text-sm text-blue-100">
//                       {profile.role || "HR Manager"}
//                     </p>
//                   </div>

//                 </div>

//               </div>

//               <div className="p-4 space-y-3">

//                 <div className="flex items-center gap-3">
//                   <Mail size={18} className="text-blue-600" />
//                   <span>{profile.email || "admin@hrms.com"}</span>
//                 </div>

//                 <div className="flex items-center gap-3">
//                   <Phone size={18} className="text-blue-600" />
//                   <span>{profile.phone || "-"}</span>
//                 </div>

//                 <div className="flex items-center gap-3">
//                   <Briefcase size={18} className="text-blue-600" />
//                   <span>{profile.role || "HR Manager"}</span>
//                 </div>

//                 <hr />

//                 <button
//                   onClick={handleLogout}
//                   className="w-full rounded-lg bg-red-500 py-2 text-white hover:bg-red-600 transition"
//                 >
//                   Logout
//                 </button>

//               </div>

//             </div>
//           )}

//         </div>

//       </div>

//     </header>
//   );
// };

// export default Header;

import { useNavigate } from "react-router-dom";
import {
  Bell,
  User,
  Mail,
  Phone,
  Briefcase,
  Check,
  Trash2,
  CheckCheck,
} from "lucide-react";
import { useState, useEffect } from "react";
import { useHRMS } from "../../context/HRMSContext";

const Header = () => {
  const navigate = useNavigate();

  const {
    notifications,
    addNotification,
    markAsRead,
    markAllAsRead,
    deleteNotification,
    clearNotifications,
  } = useHRMS();

  // ================= STATES =================
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  // ================= PROFILE =================
  const [profile, setProfile] = useState({
    name: "Admin",
    email: "admin@hrms.com",
    phone: "-",
    role: "HR Manager",
  });

  // ================= LOAD PROFILE =================
  useEffect(() => {
    const loadProfile = () => {
      const saved = localStorage.getItem("profile");

      if (saved) {
        setProfile(JSON.parse(saved));
      }
    };

    loadProfile();

    window.addEventListener("storage", loadProfile);

    return () => {
      window.removeEventListener("storage", loadProfile);
    };
  }, []);

  // ================= LOGOUT =================
  const handleLogout = () => {
    sessionStorage.clear();

    navigate("/login", {
      replace: true,
    });

    window.history.pushState(null, "", "/login");
  };

  // ================= COUNTS =================
  const unreadCount = notifications.filter(
    (item) => !item.read
  ).length;

  return (
    <header className="h-16 bg-white border-b border-slate-200 shadow-sm flex items-center justify-between px-6">

      {/* ================= BRAND ================= */}

      <h1 className="text-xl font-bold text-blue-600">
        SkillSphere HRMS
      </h1>

      {/* ================= RIGHT SIDE ================= */}

      <div className="flex items-center gap-4 relative">

        {/* ================= NOTIFICATIONS ================= */}

        <div className="relative">

          <button
            onClick={() => {
              setShowNotifications(!showNotifications);
              setShowProfile(false);
            }}
            className="relative rounded-lg bg-slate-100 p-2 hover:bg-slate-200 transition"
          >
            <Bell size={20} />

            {unreadCount > 0 && (
              <span className="absolute -top-2 -right-2 min-w-[18px] h-[18px] rounded-full bg-red-600 text-white text-[10px] flex items-center justify-center">
                {unreadCount}
              </span>
            )}
          </button>
                    {showNotifications && (
            <div className="absolute right-0 mt-3 w-[420px] rounded-xl border bg-white shadow-2xl z-50 overflow-hidden">

              {/* Header */}
              <div className="flex items-center justify-between px-4 py-3 border-b bg-slate-50">

                <div>
                  <h2 className="font-semibold text-slate-800">
                    Notifications
                  </h2>

                  <p className="text-xs text-slate-500">
                    {unreadCount} Unread Notification
                    {unreadCount !== 1 ? "s" : ""}
                  </p>
                </div>

                <div className="flex gap-2">

                  {notifications.length > 0 && (
                    <>
                      <button
                        onClick={markAllAsRead}
                        className="flex items-center gap-1 rounded-md bg-blue-600 px-2 py-1 text-xs text-white hover:bg-blue-700"
                      >
                        <CheckCheck size={14} />
                        Read All
                      </button>

                      <button
                        onClick={clearNotifications}
                        className="flex items-center gap-1 rounded-md bg-red-500 px-2 py-1 text-xs text-white hover:bg-red-600"
                      >
                        <Trash2 size={14} />
                        Clear
                      </button>
                    </>
                  )}

                </div>

              </div>

              {/* Body */}

              <div className="max-h-[420px] overflow-y-auto">

                {notifications.length === 0 ? (

                  <div className="py-12 text-center">

                    <Bell
                      size={40}
                      className="mx-auto text-slate-300"
                    />

                    <p className="mt-3 text-slate-500">
                      No Notifications
                    </p>

                  </div>

                ) : (

                  notifications.map((item) => (

                    <div
                      key={item.id}
                      className={`border-b last:border-0 p-4 transition hover:bg-slate-50 ${
                        !item.read
                          ? "bg-blue-50"
                          : "bg-white"
                      }`}
                    >

                      <div className="flex justify-between">

                        <div className="flex-1">

                          <div className="flex items-center gap-2">

                            {!item.read && (
                              <span className="h-2.5 w-2.5 rounded-full bg-red-500"></span>
                            )}

                            <h3 className="font-semibold text-slate-800">
                              {item.title}
                            </h3>

                          </div>

                          <p className="mt-1 text-sm text-slate-600">
                            {item.message}
                          </p>

                          <p className="mt-2 text-xs text-slate-400">
                            {item.time}
                          </p>

                        </div>

                        <div className="flex flex-col gap-2 ml-3">

                          {!item.read && (
                            <button
                              onClick={() =>
                                markAsRead(item.id)
                              }
                              className="rounded-md bg-green-500 p-2 text-white hover:bg-green-600"
                              title="Mark as Read"
                            >
                              <Check size={16} />
                            </button>
                          )}

                          <button
                            onClick={() =>
                              deleteNotification(item.id)
                            }
                            className="rounded-md bg-red-500 p-2 text-white hover:bg-red-600"
                            title="Delete"
                          >
                            <Trash2 size={16} />
                          </button>

                        </div>

                      </div>

                    </div>

                  ))

                )}

              </div>

            </div>
          )}

        </div>

        {/* ================= PROFILE ================= */}

        <div className="relative">

          <button
            onClick={() => {
              const saved =
                localStorage.getItem("profile");

              if (saved) {
                setProfile(JSON.parse(saved));
              }

              setShowProfile(!showProfile);
              setShowNotifications(false);
            }}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 text-white text-lg font-semibold"
          >
            {profile.name
              ? profile.name.charAt(0).toUpperCase()
              : "A"}
          </button>
                    {showProfile && (
            <div className="absolute right-0 mt-3 w-80 rounded-xl border bg-white shadow-2xl z-50 overflow-hidden">

              {/* Profile Header */}
              <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-5 text-white">

                <div className="flex items-center gap-4">

                  <div className="h-16 w-16 rounded-full bg-white text-blue-600 flex items-center justify-center text-2xl font-bold shadow">
                    {profile.name
                      ? profile.name.charAt(0).toUpperCase()
                      : "A"}
                  </div>

                  <div>
                    <h2 className="text-lg font-bold">
                      {profile.name || "Admin"}
                    </h2>

                    <p className="text-sm text-blue-100">
                      {profile.role || "HR Manager"}
                    </p>
                  </div>

                </div>

              </div>

              {/* Profile Body */}
              <div className="p-5 space-y-4">

                <div className="flex items-center gap-3">
                  <Mail size={18} className="text-blue-600" />
                  <div>
                    <p className="text-xs text-slate-500">Email</p>
                    <p className="text-sm font-medium">
                      {profile.email || "admin@hrms.com"}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Phone size={18} className="text-blue-600" />
                  <div>
                    <p className="text-xs text-slate-500">Phone</p>
                    <p className="text-sm font-medium">
                      {profile.phone || "-"}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <Briefcase size={18} className="text-blue-600" />
                  <div>
                    <p className="text-xs text-slate-500">Role</p>
                    <p className="text-sm font-medium">
                      {profile.role || "HR Manager"}
                    </p>
                  </div>
                </div>

                <hr />

                <button
                  onClick={handleLogout}
                  className="w-full rounded-lg bg-red-500 py-2.5 text-white font-medium hover:bg-red-600 transition"
                >
                  Logout
                </button>

              </div>

            </div>
          )}

        </div>

      </div>

    </header>
  );
};

export default Header;