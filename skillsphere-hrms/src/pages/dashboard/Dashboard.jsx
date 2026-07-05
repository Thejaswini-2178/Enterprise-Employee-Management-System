// const Dashboard = () => {
//   return (
//     <div className="space-y-6">
//       {/* Page Title */}
//       <div>
//         <h1 className="text-2xl font-bold text-slate-800">
//           Dashboard
//         </h1>
//         <p className="text-slate-500">
//           Welcome to SkillSphere HRMS
//         </p>
//       </div>

//       {/* Stats Cards */}
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
//         <div className="bg-white p-5 rounded-xl shadow-sm border">
//           <h3 className="text-slate-500 text-sm">Total Employees</h3>
//           <p className="text-2xl font-bold text-slate-800">128</p>
//         </div>

//         <div className="bg-white p-5 rounded-xl shadow-sm border">
//           <h3 className="text-slate-500 text-sm">Departments</h3>
//           <p className="text-2xl font-bold text-slate-800">8</p>
//         </div>

//         <div className="bg-white p-5 rounded-xl shadow-sm border">
//           <h3 className="text-slate-500 text-sm">Present Today</h3>
//           <p className="text-2xl font-bold text-green-600">112</p>
//         </div>

//         <div className="bg-white p-5 rounded-xl shadow-sm border">
//           <h3 className="text-slate-500 text-sm">On Leave</h3>
//           <p className="text-2xl font-bold text-red-500">16</p>
//         </div>
//       </div>

//       {/* Activity Section */}
//       <div className="bg-white p-5 rounded-xl shadow-sm border">
//         <h2 className="text-lg font-semibold mb-3">
//           Recent Activity
//         </h2>

//         <ul className="space-y-2 text-sm text-slate-600">
//           <li>• Rahul marked attendance</li>
//           <li>• Priya applied for leave</li>
//           <li>• New employee added: John Doe</li>
//           <li>• Payroll processed for November</li>
//         </ul>
//       </div>
//     </div>
//   );
// };

// export default Dashboard;


// const Dashboard = () => {
//   return (
//     <div className="space-y-6">

//       {/* Header */}
//       <div>
//         <h1 className="text-3xl font-bold text-slate-800">
//           Dashboard Overview
//         </h1>
//         <p className="text-slate-500">
//           Welcome to SkillSphere HRMS System
//         </p>
//       </div>

//       {/* Cards */}
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">

//         <div className="bg-white p-5 rounded-xl border shadow-sm">
//           <h3 className="text-slate-500 text-sm">Employees</h3>
//           <p className="text-2xl font-bold">128</p>
//         </div>

//         <div className="bg-white p-5 rounded-xl border shadow-sm">
//           <h3 className="text-slate-500 text-sm">Departments</h3>
//           <p className="text-2xl font-bold">8</p>
//         </div>

//         <div className="bg-white p-5 rounded-xl border shadow-sm">
//           <h3 className="text-slate-500 text-sm">Attendance</h3>
//           <p className="text-2xl font-bold text-green-600">92%</p>
//         </div>

//         <div className="bg-white p-5 rounded-xl border shadow-sm">
//           <h3 className="text-slate-500 text-sm">On Leave</h3>
//           <p className="text-2xl font-bold text-red-500">12</p>
//         </div>

//       </div>

//       {/* Bottom Section */}
//       <div className="bg-white p-5 rounded-xl border shadow-sm">
//         <h2 className="text-lg font-semibold mb-3">
//           Recent Activity
//         </h2>

//         <ul className="space-y-2 text-slate-600 text-sm">
//           <li>✔ Rahul marked attendance</li>
//           <li>✔ Priya applied leave</li>
//           <li>✔ Payroll processed</li>
//           <li>✔ New employee added</li>
//         </ul>
//       </div>

//     </div>
//   );
// };

// export default Dashboard;


// import { Users, Building2, CalendarCheck, Umbrella } from "lucide-react";

// const Dashboard = () => {
//   return (
//     <div className="space-y-6">

//       <div>
//         <h1 className="text-3xl font-bold">Dashboard Overview</h1>
//         <p className="text-slate-500">HRMS System Control Panel</p>
//       </div>

//       {/* CARDS */}
//       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">

//         <div className="bg-white p-5 rounded-xl border shadow-sm flex items-center gap-4">
//           <Users className="text-blue-500" />
//           <div>
//             <h3 className="text-sm text-slate-500">Employees</h3>
//             <p className="text-xl font-bold">128</p>
//           </div>
//         </div>

//         <div className="bg-white p-5 rounded-xl border shadow-sm flex items-center gap-4">
//           <Building2 className="text-green-500" />
//           <div>
//             <h3 className="text-sm text-slate-500">Departments</h3>
//             <p className="text-xl font-bold">8</p>
//           </div>
//         </div>

//         <div className="bg-white p-5 rounded-xl border shadow-sm flex items-center gap-4">
//           <CalendarCheck className="text-purple-500" />
//           <div>
//             <h3 className="text-sm text-slate-500">Attendance</h3>
//             <p className="text-xl font-bold">92%</p>
//           </div>
//         </div>

//         <div className="bg-white p-5 rounded-xl border shadow-sm flex items-center gap-4">
//           <Umbrella className="text-red-500" />
//           <div>
//             <h3 className="text-sm text-slate-500">Leaves</h3>
//             <p className="text-xl font-bold">12</p>
//           </div>
//         </div>

//       </div>

//     </div>
//   );
// };

// export default Dashboard;


// import { useState } from "react";

// import { employees } from "../../data/employees";
// import { attendance } from "../../data/attendance";
// import { leaves } from "../../data/leaves";
// import { departments } from "../../data/departments";

// const Dashboard = () => {
//   const today = new Date().toISOString().split("T")[0];

//   const [selectedCard, setSelectedCard] = useState("employees");
//   const [selectedDate, setSelectedDate] = useState(today);
//   const isFutureDate = selectedDate > today;

//   // const presentEmployees = attendance.filter(
//   //   (item) =>
//   //     item.date === selectedDate &&
//   //     item.status === "Present"
//   // );
//   const presentEmployees = isFutureDate
//   ? []
//   : attendance.filter(
//       (item) =>
//         item.date === selectedDate &&
//         item.status === "Present"
//     );

//   const todayLeaves = leaves.filter(
//     (item) => item.date === selectedDate
//   );

//   const renderContent = () => {
//     switch (selectedCard) {

//       case "employees":
//         return (
//           <table className="w-full text-sm">
//             <thead className="bg-slate-100">
//               <tr>
//                 <th className="p-3 text-left">ID</th>
//                 <th className="p-3 text-left">Name</th>
//                 <th className="p-3 text-left">Department</th>
//                 <th className="p-3 text-left">Designation</th>
//                 <th className="p-3 text-left">Status</th>
//               </tr>
//             </thead>

//             <tbody>
//               {employees.map((emp) => (
//                 <tr key={emp.id} className="border-t">
//                   <td className="p-3">{emp.id}</td>
//                   <td className="p-3">{emp.name}</td>
//                   <td className="p-3">{emp.department}</td>
//                   <td className="p-3">{emp.designation}</td>
//                   <td className="p-3">{emp.status}</td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         );

//       // case "attendance":
//       //   return (
//       //     <table className="w-full text-sm">
//       //       <thead className="bg-slate-100">
//       //         <tr>
//       //           <th className="p-3 text-left">Employee ID</th>
//       //           <th className="p-3 text-left">Status</th>
//       //         </tr>
//       //       </thead>

//       //       <tbody>
//       //         {presentEmployees.map((emp) => (
//       //           <tr key={emp.id} className="border-t">
//       //             <td className="p-3">{emp.id}</td>
//       //             <td className="p-3 text-green-600">
//       //               {emp.status}
//       //             </td>
//       //           </tr>
//       //         ))}
//       //       </tbody>
//       //     </table>
//       //   );
//       case "attendance":
//   return isFutureDate ? (
//     <div className="text-center py-16">
//       <h2 className="text-2xl font-semibold text-slate-700">
//         Attendance Not Available
//       </h2>

//       <p className="text-slate-500 mt-3">
//         Attendance will be generated only after this day is completed.
//       </p>
//     </div>
//   ) : (
//     <table className="w-full text-sm">
//       <thead className="bg-slate-100">
//         <tr>
//           <th className="p-3 text-left">Employee ID</th>
//           <th className="p-3 text-left">Status</th>
//         </tr>
//       </thead>

//       <tbody>
//         {presentEmployees.map((emp) => (
//           <tr key={emp.id} className="border-t">
//             <td className="p-3">{emp.id}</td>
//             <td className="p-3 text-green-600">{emp.status}</td>
//           </tr>
//         ))}
//       </tbody>
//     </table>
//   );

//       case "leave":
//         return (
//           <table className="w-full text-sm">
//             <thead className="bg-slate-100">
//               <tr>
//                 <th className="p-3 text-left">Employee</th>
//                 <th className="p-3 text-left">Department</th>
//                 <th className="p-3 text-left">Leave Type</th>
//                 <th className="p-3 text-left">Status</th>
//               </tr>
//             </thead>

//             <tbody>
//               {todayLeaves.length === 0 ? (
//                 <tr>
//                   <td className="p-4" colSpan="4">
//                     No leave requests today.
//                   </td>
//                 </tr>
//               ) : (
//                 todayLeaves.map((leave) => (
//                   <tr key={leave.id} className="border-t">
//                     <td className="p-3">{leave.name}</td>
//                     <td className="p-3">{leave.department}</td>
//                     <td className="p-3">{leave.type}</td>
//                     <td className="p-3">{leave.status}</td>
//                   </tr>
//                 ))
//               )}
//             </tbody>
//           </table>
//         );

//       case "departments":
//         return (
//           <table className="w-full text-sm">
//             <thead className="bg-slate-100">
//               <tr>
//                 <th className="p-3 text-left">Department</th>
//                 <th className="p-3 text-left">Employees</th>
//               </tr>
//             </thead>

//             <tbody>
//               {departments.map((dept) => (
//                 <tr key={dept.id} className="border-t">
//                   <td className="p-3">{dept.name}</td>
//                   <td className="p-3">{dept.employees}</td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         );

//       default:
//         return null;
//     }
//   };

//   return (
//     <div className="space-y-6">

//       <div className="flex justify-between items-center">

//         <h1 className="text-3xl font-bold">
//           Dashboard
//         </h1>

//         <input
//           type="date"
//           value={selectedDate}
//           onChange={(e) => setSelectedDate(e.target.value)}
//           className="border rounded-lg px-3 py-2"
//         />

//       </div>

//       <div className="grid grid-cols-1 md:grid-cols-4 gap-5">

//         <div
//           onClick={() => setSelectedCard("employees")}
//           className="cursor-pointer rounded-xl bg-blue-600 text-white p-6"
//         >
//           <h2>Total Employees</h2>
//           <p className="text-4xl font-bold mt-3">
//             {employees.length}
//           </p>
//         </div>

//         <div
//           onClick={() => setSelectedCard("attendance")}
//           className="cursor-pointer rounded-xl bg-green-600 text-white p-6"
//         >
//           <h2>Present Today</h2>
//           <p className="text-4xl font-bold mt-3">
//             {presentEmployees.length}
//           </p>
//         </div>

//         <div
//           onClick={() => setSelectedCard("leave")}
//           className="cursor-pointer rounded-xl bg-orange-500 text-white p-6"
//         >
//           <h2>Leave Today</h2>
//           {/* <p className="text-4xl font-bold mt-3">
//             {todayLeaves.length}
//           </p> */}
//           <p className="text-4xl font-bold mt-3">
//             {isFutureDate ? "--" : presentEmployees.length}
//           </p>
//         </div>

//         <div
//           onClick={() => setSelectedCard("departments")}
//           className="cursor-pointer rounded-xl bg-purple-600 text-white p-6"
//         >
//           <h2>Departments</h2>
//           <p className="text-4xl font-bold mt-3">
//             {departments.length}
//           </p>
//         </div>

//       </div>

//       <div className="bg-white rounded-xl shadow p-6 overflow-auto">
//         {renderContent()}
//       </div>

//     </div>
//   );
// };

// export default Dashboard;

// import { useState } from "react";
// import { useHRMS } from "../../context/HRMSContext";

// const Dashboard = () => {
//   const { employees, departments, attendance, leaves } = useHRMS();

//   const today = new Date().toISOString().split("T")[0];

//   const [selectedCard, setSelectedCard] = useState("employees");
//   const [selectedDate, setSelectedDate] = useState(today);

//   const isFutureDate = selectedDate > today;

//   const todayAttendance = attendance.filter(
//     (item) => item.date === selectedDate
//   );

//   const presentEmployees = isFutureDate
//     ? []
//     : todayAttendance.filter((item) => item.status === "Present");

//   const todayLeaves = isFutureDate
//     ? []
//     : leaves.filter((leave) => leave.date === selectedDate);

//   const attendanceTable = presentEmployees.map((record) => {
//     const employee = employees.find((emp) => emp.id === record.id);

//     return {
//       ...record,
//       name: employee?.name || "-",
//       department: employee?.department || "-",
//       designation: employee?.designation || "-",
//     };
//   });

//   const departmentTable = departments.map((dept) => ({
//     ...dept,
//     employeeCount: employees.filter(
//       (emp) => emp.department === dept.shortName
//     ).length,
//   }));

//   const renderContent = () => {
//     switch (selectedCard) {
//       case "employees":
//         return <div>Employees UI here</div>;

//       case "departments":
//         return <div>Departments UI here</div>;

//       case "attendance":
//         return <div>Attendance UI here</div>;

//       case "leaves":
//         return <div>Leaves UI here</div>;

//       default:
//         return null;
//     }
//   };

//   return (
//     <div>
//       {renderContent()}
//     </div>
//   );
// };

// export default Dashboard;

import { useState } from "react";
import { useHRMS } from "../../context/HRMSContext";

const Dashboard = () => {
  const { employees, departments, attendance, leaves } = useHRMS();

  const [activeView, setActiveView] = useState(null);

  const today = new Date().toISOString().split("T")[0];

  const todayAttendance = attendance.filter(a => a.date === today);
  const presentToday = todayAttendance.filter(a => a.status === "Present");
  const absentToday = todayAttendance.filter(a => a.status === "Absent");

  const todayLeaves = leaves.filter(l => l.date === today);

  const sections = [
    {
      key: "employees",
      title: "Employees",
      count: employees.length,
      bg: "bg-blue-500",
    },
    {
      key: "departments",
      title: "Departments",
      count: departments.length,
      bg: "bg-purple-500",
    },
    {
      key: "attendance",
      title: "Present Today",
      count: presentToday.length,
      bg: "bg-green-500",
    },
    {
      key: "absent",
      title: "Absent Today",
      count: absentToday.length,
      bg: "bg-red-500",
    },
    {
      key: "leaves",
      title: "Leaves Today",
      count: todayLeaves.length,
      bg: "bg-orange-500",
    },
  ];

  return (
    <div className="min-h-screen bg-slate-100 p-6 space-y-6">

      {/* HEADER */}
      <div>
        <h1 className="text-3xl font-bold text-slate-800">
          HRMS Dashboard
        </h1>
        <p className="text-slate-500">
          Click a section to view details
        </p>
      </div>

      {/* 5 SECTION CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">

        {sections.map(sec => (
          <div
            key={sec.key}
            onClick={() => setActiveView(sec.key)}
            className={`
              cursor-pointer
              ${sec.bg}
              text-white
              rounded-xl p-5
              shadow-lg
              hover:scale-105
              transition-all duration-300
            `}
          >
            <p className="text-sm opacity-90">
              {sec.title}
            </p>

            <h2 className="text-3xl font-bold mt-2">
              {sec.count}
            </h2>

            <p className="text-xs opacity-80 mt-1">
              Click to open
            </p>
          </div>
        ))}

      </div>

      {/* DETAILS PANEL */}
      <div className="bg-white rounded-xl p-6 shadow border">

        {!activeView && (
          <p className="text-slate-500 text-center py-10">
            Select a section above
          </p>
        )}

        {/* EMPLOYEES */}
        {activeView === "employees" && (
          <div>
            <h2 className="text-xl font-semibold mb-4">Employees</h2>

            <div className="space-y-2">
              {employees.map(emp => (
                <div className="p-3 border rounded flex justify-between">
                  <div>
                    <p className="font-medium">{emp.name}</p>
                    <p className="text-xs text-slate-500">ID: {emp.id}</p>
                  </div>
                  <span>{emp.department}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ATTENDANCE */}
        {activeView === "attendance" && (
          <div>
            <h2 className="text-xl font-semibold mb-4">Present Today</h2>

            {presentToday.map(a => {
              const emp = employees.find(e => e.id === a.id);

              return (
                <div className="p-3 border rounded flex justify-between mb-2">
                  <div>
                    <p className="font-medium">{emp?.name}</p>
                    <p className="text-xs text-slate-500">ID: {emp?.id}</p>
                  </div>
                  <span className="text-green-600">Present</span>
                </div>
              );
            })}
          </div>
        )}

        {/* ABSENT */}
        {activeView === "absent" && (
          <div>
            <h2 className="text-xl font-semibold mb-4">Absent Today</h2>

            {absentToday.map(a => {
              const emp = employees.find(e => e.id === a.id);

              return (
                <div className="p-3 border rounded flex justify-between mb-2">
                  <div>
                    <p className="font-medium">{emp?.name}</p>
                    <p className="text-xs text-slate-500">ID: {emp?.id}</p>
                  </div>
                  <span className="text-red-600">Absent</span>
                </div>
              );
            })}
          </div>
        )}

        {/* LEAVES */}
        {activeView === "leaves" && (
          <div>
            <h2 className="text-xl font-semibold mb-4">Leaves Today</h2>

            {todayLeaves.length === 0 ? (
              <p className="text-slate-500">No leaves today</p>
            ) : (
              todayLeaves.map(l => {
                const emp = employees.find(
                  e =>
                    e.id == l.employeeId ||
                    e.id == l.empId ||
                    e.id == l.id
                );

                return (
                  <div className="p-3 border rounded flex justify-between mb-2">
                    <div>
                      <p className="font-medium">
                        {emp?.name || "Not Found"}
                      </p>
                      <p className="text-xs text-slate-500">
                        ID: {emp?.id || l.employeeId}
                      </p>
                    </div>
                    <span className="text-orange-600">On Leave</span>
                  </div>
                );
              })
            )}
          </div>
        )}

        {/* DEPARTMENTS */}
        {activeView === "departments" && (
          <div>
            <h2 className="text-xl font-semibold mb-4">Departments</h2>

            {departments.map(d => (
              <div className="p-3 border rounded flex justify-between mb-2">
                <span>{d.name}</span>
                <span className="text-slate-500">{d.shortName}</span>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
};

export default Dashboard;