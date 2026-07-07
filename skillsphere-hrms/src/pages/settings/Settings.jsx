// import { useState } from "react";

// const Settings = () => {
//   const [activeTab, setActiveTab] = useState("profile");

//   // ✅ PROFILE STATE
//   const [profile, setProfile] = useState({
//     name: "",
//     email: "",
//     phone: "",
//   });

//   // ✅ COMPANY STATE
//   const [company, setCompany] = useState({
//     name: "",
//     location: "",
//     industry: "",
//   });

//   // ✅ SECURITY STATE
//   const [security, setSecurity] = useState({
//     current: "",
//     newPass: "",
//     confirm: "",
//   });

//   // ================= HANDLERS =================

//   const handleProfileSave = () => {
//     console.log("Profile Saved:", profile);
//     alert("Profile updated successfully");
//   };

//   const handleCompanySave = () => {
//     console.log("Company Updated:", company);
//     alert("Company updated successfully");
//   };

//   const handlePasswordChange = () => {
//     if (security.newPass !== security.confirm) {
//       alert("Passwords do not match");
//       return;
//     }

//     console.log("Password Changed:", security);
//     alert("Password changed successfully");

//     setSecurity({ current: "", newPass: "", confirm: "" });
//   };

//   return (
//     <div className="p-6 bg-gray-50 min-h-screen space-y-6">

//       {/* HEADER */}
//       <div>
//         <h1 className="text-2xl font-bold">Settings</h1>
//       </div>

//       <div className="grid md:grid-cols-4 gap-6">

//         {/* SIDEBAR */}
//         <div className="bg-white p-4 rounded-xl border space-y-2">

//           {["profile", "company", "security", "notifications"].map((tab) => (
//             <button
//               key={tab}
//               onClick={() => setActiveTab(tab)}
//               className={`w-full text-left px-3 py-2 rounded-lg ${
//                 activeTab === tab ? "bg-blue-600 text-white" : "hover:bg-gray-100"
//               }`}
//             >
//               {tab.toUpperCase()}
//             </button>
//           ))}

//         </div>

//         {/* CONTENT */}
//         <div className="md:col-span-3 bg-white p-6 rounded-xl border">

//           {/* PROFILE */}
//           {activeTab === "profile" && (
//             <div className="space-y-3">
//               <input
//                 className="w-full border p-2 rounded"
//                 placeholder="Full Name"
//                 value={profile.name}
//                 onChange={(e) =>
//                   setProfile({ ...profile, name: e.target.value })
//                 }
//               />

//               <input
//                 className="w-full border p-2 rounded"
//                 placeholder="Email"
//                 value={profile.email}
//                 onChange={(e) =>
//                   setProfile({ ...profile, email: e.target.value })
//                 }
//               />

//               <input
//                 className="w-full border p-2 rounded"
//                 placeholder="Phone"
//                 value={profile.phone}
//                 onChange={(e) =>
//                   setProfile({ ...profile, phone: e.target.value })
//                 }
//               />

//               <button
//                 onClick={handleProfileSave}
//                 className="bg-blue-600 text-white px-4 py-2 rounded"
//               >
//                 Save Profile
//               </button>
//             </div>
//           )}

//           {/* COMPANY */}
//           {activeTab === "company" && (
//             <div className="space-y-3">
//               <input
//                 className="w-full border p-2 rounded"
//                 placeholder="Company Name"
//                 value={company.name}
//                 onChange={(e) =>
//                   setCompany({ ...company, name: e.target.value })
//                 }
//               />

//               <input
//                 className="w-full border p-2 rounded"
//                 placeholder="Location"
//                 value={company.location}
//                 onChange={(e) =>
//                   setCompany({ ...company, location: e.target.value })
//                 }
//               />

//               <input
//                 className="w-full border p-2 rounded"
//                 placeholder="Industry"
//                 value={company.industry}
//                 onChange={(e) =>
//                   setCompany({ ...company, industry: e.target.value })
//                 }
//               />

//               <button
//                 onClick={handleCompanySave}
//                 className="bg-green-600 text-white px-4 py-2 rounded"
//               >
//                 Update Company
//               </button>
//             </div>
//           )}

//           {/* SECURITY */}
//           {activeTab === "security" && (
//             <div className="space-y-3">
//               <input
//                 className="w-full border p-2 rounded"
//                 placeholder="Current Password"
//                 type="password"
//                 value={security.current}
//                 onChange={(e) =>
//                   setSecurity({ ...security, current: e.target.value })
//                 }
//               />

//               <input
//                 className="w-full border p-2 rounded"
//                 placeholder="New Password"
//                 type="password"
//                 value={security.newPass}
//                 onChange={(e) =>
//                   setSecurity({ ...security, newPass: e.target.value })
//                 }
//               />

//               <input
//                 className="w-full border p-2 rounded"
//                 placeholder="Confirm Password"
//                 type="password"
//                 value={security.confirm}
//                 onChange={(e) =>
//                   setSecurity({ ...security, confirm: e.target.value })
//                 }
//               />

//               <button
//                 onClick={handlePasswordChange}
//                 className="bg-red-600 text-white px-4 py-2 rounded"
//               >
//                 Change Password
//               </button>
//             </div>
//           )}

//           {/* NOTIFICATIONS */}
//           {activeTab === "notifications" && (
//             <div className="space-y-3">
//               <label className="flex gap-2">
//                 <input type="checkbox" />
//                 Email Notifications
//               </label>

//               <label className="flex gap-2">
//                 <input type="checkbox" />
//                 SMS Alerts
//               </label>

//               <label className="flex gap-2">
//                 <input type="checkbox" />
//                 System Updates
//               </label>

//               <button
//                 onClick={() => alert("Preferences saved")}
//                 className="bg-blue-600 text-white px-4 py-2 rounded"
//               >
//                 Save Preferences
//               </button>
//             </div>
//           )}

//         </div>
//       </div>
//     </div>
//   );
// };

// export default Settings;


import { useState, useEffect } from "react";

const Settings = () => {
  const [activeTab, setActiveTab] = useState("profile");

  // ================= PROFILE =================
  const [profile, setProfile] = useState({
    name: "",
    email: "",
    phone: "",
    role: "HR Manager",
  });

  // ================= COMPANY =================
  const [company, setCompany] = useState({
    name: "",
    location: "",
    industry: "",
  });

  // ================= SECURITY =================
  const [security, setSecurity] = useState({
    current: "",
    newPass: "",
    confirm: "",
  });

  // ================= NOTIFICATIONS =================
  const [preferences, setPreferences] = useState({
    email: true,
    sms: false,
    updates: true,
  });

  // ================= LOAD SAVED DATA =================
  useEffect(() => {
    const savedProfile = localStorage.getItem("profile");
    const savedCompany = localStorage.getItem("company");
    const savedPreferences = localStorage.getItem("preferences");

    if (savedProfile) {
      setProfile(JSON.parse(savedProfile));
    }

    if (savedCompany) {
      setCompany(JSON.parse(savedCompany));
    }

    if (savedPreferences) {
      setPreferences(JSON.parse(savedPreferences));
    }
  }, []);

  // ================= SAVE PROFILE =================
  const handleProfileSave = () => {
    localStorage.setItem("profile", JSON.stringify(profile));

    alert("Profile updated successfully");
  };

  // ================= SAVE COMPANY =================
  const handleCompanySave = () => {
    localStorage.setItem("company", JSON.stringify(company));

    alert("Company details updated");
  };

  // ================= CHANGE PASSWORD =================
  const handlePasswordChange = () => {
    if (
      security.current === "" ||
      security.newPass === "" ||
      security.confirm === ""
    ) {
      alert("Fill all password fields");
      return;
    }

    if (security.newPass !== security.confirm) {
      alert("Passwords do not match");
      return;
    }

    localStorage.setItem("password", security.newPass);

    alert("Password changed successfully");

    setSecurity({
      current: "",
      newPass: "",
      confirm: "",
    });
  };

  // ================= SAVE NOTIFICATIONS =================
  const handleNotificationSave = () => {
    localStorage.setItem(
      "preferences",
      JSON.stringify(preferences)
    );

    alert("Notification preferences saved");
  };

  return (
        <div className="p-6 bg-gray-50 min-h-screen space-y-6">

      {/* HEADER */}
      <div>
        <h1 className="text-3xl font-bold text-slate-800">Settings</h1>
        <p className="text-slate-500">
          Manage your profile, company and security settings.
        </p>
      </div>

      <div className="grid md:grid-cols-4 gap-6">

        {/* SIDEBAR */}
        <div className="bg-white rounded-xl shadow p-4 space-y-2">

          {["profile", "company", "security", "notifications"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`w-full text-left px-4 py-3 rounded-lg font-medium transition ${
                activeTab === tab
                  ? "bg-blue-600 text-white"
                  : "hover:bg-slate-100"
              }`}
            >
              {tab.toUpperCase()}
            </button>
          ))}

        </div>

        {/* CONTENT */}
        <div className="md:col-span-3 bg-white rounded-xl shadow p-6">

          {/* PROFILE */}
          {activeTab === "profile" && (
            <div className="space-y-4">

              <input
                className="w-full border rounded-lg p-3"
                placeholder="Full Name"
                value={profile.name}
                onChange={(e) =>
                  setProfile({
                    ...profile,
                    name: e.target.value,
                  })
                }
              />

              <input
                className="w-full border rounded-lg p-3"
                placeholder="Email"
                value={profile.email}
                onChange={(e) =>
                  setProfile({
                    ...profile,
                    email: e.target.value,
                  })
                }
              />

              <input
                className="w-full border rounded-lg p-3"
                placeholder="Phone"
                value={profile.phone}
                onChange={(e) =>
                  setProfile({
                    ...profile,
                    phone: e.target.value,
                  })
                }
              />

              <input
                className="w-full border rounded-lg p-3"
                placeholder="Role"
                value={profile.role}
                onChange={(e) =>
                  setProfile({
                    ...profile,
                    role: e.target.value,
                  })
                }
              />

              <button
                onClick={handleProfileSave}
                className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg"
              >
                Save Profile
              </button>

            </div>
          )}

          {/* COMPANY */}
          {activeTab === "company" && (
            <div className="space-y-4">

              <input
                className="w-full border rounded-lg p-3"
                placeholder="Company Name"
                value={company.name}
                onChange={(e) =>
                  setCompany({
                    ...company,
                    name: e.target.value,
                  })
                }
              />

              <input
                className="w-full border rounded-lg p-3"
                placeholder="Location"
                value={company.location}
                onChange={(e) =>
                  setCompany({
                    ...company,
                    location: e.target.value,
                  })
                }
              />

              <input
                className="w-full border rounded-lg p-3"
                placeholder="Industry"
                value={company.industry}
                onChange={(e) =>
                  setCompany({
                    ...company,
                    industry: e.target.value,
                  })
                }
              />

              <button
                onClick={handleCompanySave}
                className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-lg"
              >
                Update Company
              </button>

            </div>
          )}

          {/* SECURITY */}
          {activeTab === "security" && (
            <div className="space-y-4">

              <input
                type="password"
                className="w-full border rounded-lg p-3"
                placeholder="Current Password"
                value={security.current}
                onChange={(e) =>
                  setSecurity({
                    ...security,
                    current: e.target.value,
                  })
                }
              />

              <input
                type="password"
                className="w-full border rounded-lg p-3"
                placeholder="New Password"
                value={security.newPass}
                onChange={(e) =>
                  setSecurity({
                    ...security,
                    newPass: e.target.value,
                  })
                }
              />

              <input
                type="password"
                className="w-full border rounded-lg p-3"
                placeholder="Confirm Password"
                value={security.confirm}
                onChange={(e) =>
                  setSecurity({
                    ...security,
                    confirm: e.target.value,
                  })
                }
              />

              <button
                onClick={handlePasswordChange}
                className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded-lg"
              >
                Change Password
              </button>

            </div>
          )}

          {/* NOTIFICATIONS */}
          {activeTab === "notifications" && (
            <div className="space-y-4">

              <label className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={preferences.email}
                  onChange={(e) =>
                    setPreferences({
                      ...preferences,
                      email: e.target.checked,
                    })
                  }
                />
                Email Notifications
              </label>

              <label className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={preferences.sms}
                  onChange={(e) =>
                    setPreferences({
                      ...preferences,
                      sms: e.target.checked,
                    })
                  }
                />
                SMS Alerts
              </label>

              <label className="flex items-center gap-3">
                <input
                  type="checkbox"
                  checked={preferences.updates}
                  onChange={(e) =>
                    setPreferences({
                      ...preferences,
                      updates: e.target.checked,
                    })
                  }
                />
                System Updates
              </label>

              <button
                onClick={handleNotificationSave}
                className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg"
              >
                Save Preferences
              </button>

            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default Settings;