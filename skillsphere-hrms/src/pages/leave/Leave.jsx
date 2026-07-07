import { useState } from "react";
import { useHRMS } from "../../context/HRMSContext";

const Leave = () => {
const {
  employees,
  leaves,
  setLeaves,
  departments,
  addNotification,
} = useHRMS();

  const today = new Date().toISOString().split("T")[0];

  const [search, setSearch] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  const [showModal, setShowModal] = useState(false);
  const [editingRecord, setEditingRecord] = useState(null);

  const [form, setForm] = useState({
    id: "",
    name: "",
    department: "",
    type: "Casual Leave",
    fromDate: "",
    toDate: "",
    status: "Pending",
    reason: "",
  });

  // Auto Fill Employee Details
  const handleEmployeeChange = (employeeId) => {
    const employee = employees.find(
      (emp) => emp.id === employeeId
    );

    if (!employee) return;

    setForm((prev) => ({
      ...prev,
      id: employee.id,
      name: employee.name,
      department: employee.department,
    }));
  };

  // Search + Filter
  const filteredLeaves = leaves.filter((leave) => {
    const searchMatch =
      leave.name.toLowerCase().includes(search.toLowerCase()) ||
      leave.department.toLowerCase().includes(search.toLowerCase()) ||
      leave.type.toLowerCase().includes(search.toLowerCase());

    const departmentMatch =
      departmentFilter === "All" ||
      leave.department === departmentFilter;

    const statusMatch =
      statusFilter === "All" ||
      leave.status === statusFilter;

    return searchMatch && departmentMatch && statusMatch;
  });
  // Calculate Leave Days
const calculateDays = (fromDate, toDate) => {
  if (!fromDate || !toDate) return 0;

  const start = new Date(fromDate);
  const end = new Date(toDate);

  const diff =
    Math.ceil((end - start) / (1000 * 60 * 60 * 24)) + 1;

  return diff > 0 ? diff : 0;
};

// Clear Form
const clearForm = () => {
  setEditingRecord(null);

  setForm({
    id: "",
    name: "",
    department: "",
    type: "Casual Leave",
    fromDate: "",
    toDate: "",
    status: "Pending",
    reason: "",
  });
};

// Add / Update Leave
const handleSubmit = () => {
  if (
    !form.id ||
    !form.type ||
    !form.fromDate ||
    !form.toDate ||
    !form.reason
  ) {
    alert("Please fill all required fields.");
    return;
  }

  if (new Date(form.fromDate) > new Date(form.toDate)) {
    alert("From Date cannot be after To Date.");
    return;
  }

  const leaveRecord = {
    ...form,
    days: calculateDays(form.fromDate, form.toDate),
  };

  if (editingRecord) {
    setLeaves((prev) =>
      prev.map((leave) =>
        leave.id === editingRecord.id &&
        leave.fromDate === editingRecord.fromDate
          ? leaveRecord
          : leave
      )
    );
      addNotification(
    "Leave Updated",
    `${form.name}'s leave request updated successfully`
  );
  } else {
    const duplicate = leaves.find(
      (leave) =>
        leave.id === form.id &&
        leave.fromDate === form.fromDate &&
        leave.toDate === form.toDate
    );

    if (duplicate) {
      alert("Leave already exists for these dates.");
      return;
    }

    setLeaves((prev) => [...prev, leaveRecord]);
    addNotification(
  "New Leave Request",
  `${form.name} applied for ${form.type}`
);
  }

  clearForm();
  setShowModal(false);
};

// Edit Leave
const handleEdit = (record) => {
  setEditingRecord(record);

  setForm({
    id: record.id,
    name: record.name,
    department: record.department,
    type: record.type,
    fromDate: record.fromDate,
    toDate: record.toDate,
    status: record.status,
    reason: record.reason,
  });

  setShowModal(true);
};

// Delete Leave
const handleDelete = (record) => {
  if (!window.confirm("Delete this leave record?")) return;

  setLeaves((prev) =>
    prev.filter(
      (leave) =>
        !(
          leave.id === record.id &&
          leave.fromDate === record.fromDate
        )
    )
  );
    addNotification(
    "Leave Deleted",
    `${record.name}'s leave record deleted`
  );
};
return (
  <div className="space-y-6">

    {/* Header */}
    <div className="flex justify-between items-center">
      <div>
        <h1 className="text-3xl font-bold text-slate-800">
          Leave Management
        </h1>

        <p className="text-slate-500">
          Manage employee leave requests
        </p>
      </div>

      <button
        onClick={() => {
          clearForm();
          setShowModal(true);
        }}
        className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl font-semibold"
      >
        + Apply Leave
      </button>
    </div>

    {/* Statistics */}

    <div className="grid grid-cols-1 md:grid-cols-4 gap-5">

      <div className="bg-blue-600 text-white rounded-xl p-5 shadow">
        <p>Total Leaves</p>
        <h2 className="text-4xl font-bold mt-2">
          {leaves.length}
        </h2>
      </div>

      <div className="bg-yellow-500 text-white rounded-xl p-5 shadow">
        <p>Pending</p>
        <h2 className="text-4xl font-bold mt-2">
          {
            leaves.filter(
              (leave) => leave.status === "Pending"
            ).length
          }
        </h2>
      </div>

      <div className="bg-green-600 text-white rounded-xl p-5 shadow">
        <p>Approved</p>
        <h2 className="text-4xl font-bold mt-2">
          {
            leaves.filter(
              (leave) => leave.status === "Approved"
            ).length
          }
        </h2>
      </div>

      <div className="bg-red-600 text-white rounded-xl p-5 shadow">
        <p>Rejected</p>
        <h2 className="text-4xl font-bold mt-2">
          {
            leaves.filter(
              (leave) => leave.status === "Rejected"
            ).length
          }
        </h2>
      </div>

    </div>

    {/* Filters */}

    <div className="bg-white rounded-xl shadow p-5">

      <div className="grid md:grid-cols-3 gap-4">

        <input
          type="text"
          placeholder="Search Employee..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
          className="border rounded-lg px-4 py-3"
        />

        <select
          value={departmentFilter}
          onChange={(e) =>
            setDepartmentFilter(e.target.value)
          }
          className="border rounded-lg px-4 py-3"
        >
          <option value="All">
            All Departments
          </option>

          {departments.map((dept) => (
            <option
              key={dept.id}
              value={dept.shortName}
            >
              {dept.name}
            </option>
          ))}

        </select>

        <select
          value={statusFilter}
          onChange={(e) =>
            setStatusFilter(e.target.value)
          }
          className="border rounded-lg px-4 py-3"
        >
          <option value="All">
            All Status
          </option>

          <option>Pending</option>
          <option>Approved</option>
          <option>Rejected</option>

        </select>

      </div>

    </div>

    {/* Leave Table */}

    <div className="bg-white rounded-xl shadow overflow-hidden">

      <table className="w-full text-sm">

        <thead className="bg-slate-100">

          <tr>

            <th className="p-4 text-left">Employee</th>

            <th className="p-4 text-left">Department</th>

            <th className="p-4 text-left">Leave Type</th>

            <th className="p-4 text-left">From</th>

            <th className="p-4 text-left">To</th>

            <th className="p-4 text-left">Days</th>

            <th className="p-4 text-left">Status</th>

            <th className="p-4 text-center">
              Actions
            </th>

          </tr>

        </thead>

        <tbody>

          {filteredLeaves.length > 0 ? (

            filteredLeaves.map((leave) => (

              <tr
                key={`${leave.id}-${leave.fromDate}`}
                className="border-t hover:bg-slate-50"
              >

                <td className="p-4 font-medium">
                  {leave.name}
                </td>

                <td className="p-4">
                  {leave.department}
                </td>

                <td className="p-4">
                  {leave.type}
                </td>

                <td className="p-4">
                  {leave.fromDate}
                </td>

                <td className="p-4">
                  {leave.toDate}
                </td>

                <td className="p-4">
                  {leave.days}
                </td>

                <td className="p-4">

                  <span
                    className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      leave.status === "Approved"
                        ? "bg-green-100 text-green-700"
                        : leave.status === "Rejected"
                        ? "bg-red-100 text-red-700"
                        : "bg-yellow-100 text-yellow-700"
                    }`}
                  >
                    {leave.status}
                  </span>

                </td>

                <td className="p-4">

                  <div className="flex justify-center gap-2">

                    <button
                      onClick={() =>
                        handleEdit(leave)
                      }
                      className="bg-amber-500 hover:bg-amber-600 text-white px-4 py-2 rounded-lg"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() =>
                        handleDelete(leave)
                      }
                      className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
                    >
                      Delete
                    </button>

                  </div>

                </td>

              </tr>

            ))

          ) : (

            <tr>

              <td
                colSpan="8"
                className="text-center py-10 text-slate-500"
              >
                No leave records found.
              </td>

            </tr>

          )}

        </tbody>

      </table>

    </div>
        {/* Add / Edit Leave Modal */}

    {showModal && (
      <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">

        <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl p-6">

          <div className="flex justify-between items-center mb-6">

            <h2 className="text-2xl font-bold">
              {editingRecord ? "Edit Leave" : "Apply Leave"}
            </h2>

            <button
              onClick={() => {
                setShowModal(false);
                clearForm();
              }}
              className="text-3xl text-slate-500 hover:text-red-500"
            >
              ×
            </button>

          </div>

          <div className="grid md:grid-cols-2 gap-4">

            {/* Employee */}

            <select
              value={form.id}
              disabled={editingRecord}
              onChange={(e) =>
                handleEmployeeChange(e.target.value)
              }
              className="border rounded-lg px-4 py-3"
            >
              <option value="">
                Select Employee
              </option>

              {employees.map((emp) => (
                <option
                  key={emp.id}
                  value={emp.id}
                >
                  {emp.id} - {emp.name}
                </option>
              ))}

            </select>

            {/* Department */}

            <input
              type="text"
              value={form.department}
              readOnly
              className="border rounded-lg px-4 py-3 bg-slate-100"
            />

            {/* Leave Type */}

            <select
              value={form.type}
              onChange={(e) =>
                setForm({
                  ...form,
                  type: e.target.value,
                })
              }
              className="border rounded-lg px-4 py-3"
            >
              <option>Casual Leave</option>
              <option>Sick Leave</option>
              <option>Earned Leave</option>
              <option>Maternity Leave</option>
              <option>Paternity Leave</option>
              <option>Work From Home</option>
            </select>

            {/* Status */}

            <select
              value={form.status}
              onChange={(e) =>
                setForm({
                  ...form,
                  status: e.target.value,
                })
              }
              className="border rounded-lg px-4 py-3"
            >
              <option>Pending</option>
              <option>Approved</option>
              <option>Rejected</option>
            </select>

            {/* From Date */}

            <input
              type="date"
              value={form.fromDate}
              min={today}
              onChange={(e) =>
                setForm({
                  ...form,
                  fromDate: e.target.value,
                })
              }
              className="border rounded-lg px-4 py-3"
            />

            {/* To Date */}

            <input
              type="date"
              value={form.toDate}
              min={form.fromDate || today}
              onChange={(e) =>
                setForm({
                  ...form,
                  toDate: e.target.value,
                })
              }
              className="border rounded-lg px-4 py-3"
            />

          </div>

          {/* Reason */}

          <textarea
            rows="4"
            placeholder="Reason for Leave..."
            value={form.reason}
            onChange={(e) =>
              setForm({
                ...form,
                reason: e.target.value,
              })
            }
            className="border rounded-lg px-4 py-3 w-full mt-4"
          />

          <div className="flex justify-end gap-4 mt-6">

            <button
              onClick={() => {
                clearForm();
                setShowModal(false);
              }}
              className="px-5 py-3 rounded-lg border"
            >
              Cancel
            </button>

            <button
              onClick={handleSubmit}
              className={`px-6 py-3 rounded-lg text-white font-semibold ${
                editingRecord
                  ? "bg-orange-500 hover:bg-orange-600"
                  : "bg-blue-600 hover:bg-blue-700"
              }`}
            >
              {editingRecord
                ? "Update Leave"
                : "Apply Leave"}
            </button>

          </div>

        </div>

      </div>
    )}

  </div>
);

};

export default Leave;

// import { useState } from "react";
// import { useHRMS } from "../../context/HRMSContext";

// const Leave = () => {
//   const {
//     employees,
//     leaves,
//     setLeaves,
//   } = useHRMS();

//   const today = new Date().toISOString().split("T")[0];

//   const [search, setSearch] = useState("");
//   const [statusFilter, setStatusFilter] = useState("All");
//   const [showModal, setShowModal] = useState(false);
//   const [editingRecord, setEditingRecord] = useState(null);

//   const [form, setForm] = useState({
//     id: "",
//     employeeName: "",
//     department: "",
//     type: "Casual Leave",
//     reason: "",
//     fromDate: "",
//     toDate: "",
//     totalDays: 0,
//     status: "Pending",
//   });

//   const clearForm = () => {
//     setEditingRecord(null);

//     setForm({
//       id: "",
//       employeeName: "",
//       department: "",
//       type: "Casual Leave",
//       reason: "",
//       fromDate: "",
//       toDate: "",
//       totalDays: 0,
//       status: "Pending",
//     });
//   };
//     // Add / Update Leave
//   const handleSubmit = () => {
//     if (
//       !form.id ||
//       !form.employeeName ||
//       !form.department ||
//       !form.type ||
//       !form.reason ||
//       !form.fromDate ||
//       !form.toDate
//     ) {
//       alert("Please fill all required fields.");
//       return;
//     }

//     if (new Date(form.fromDate) > new Date(form.toDate)) {
//       alert("From Date cannot be greater than To Date.");
//       return;
//     }

//     const leaveData = {
//       ...form,
//       totalDays: calculateDays(form.fromDate, form.toDate),
//     };

//     if (editingRecord) {
//       setLeaves((prev) =>
//         prev.map((leave) =>
//           leave.id === editingRecord.id &&
//           leave.fromDate === editingRecord.fromDate
//             ? leaveData
//             : leave
//         )
//       );
//     } else {
//       const exists = leaves.some(
//         (leave) =>
//           leave.id === form.id &&
//           leave.fromDate === form.fromDate &&
//           leave.toDate === form.toDate
//       );

//       if (exists) {
//         alert("Leave already applied for these dates.");
//         return;
//       }

//       setLeaves((prev) => [...prev, leaveData]);
//     }

//     clearForm();
//     setShowModal(false);
//   };

//   // Edit Leave
//   const handleEdit = (leave) => {
//     setEditingRecord(leave);

//     setForm({
//       id: leave.id,
//       employeeName: leave.employeeName,
//       department: leave.department,
//       type: leave.type,
//       reason: leave.reason,
//       fromDate: leave.fromDate,
//       toDate: leave.toDate,
//       totalDays: leave.totalDays,
//       status: leave.status,
//     });

//     setShowModal(true);
//   };

//   // Delete Leave
//   const handleDelete = (leave) => {
//     if (!window.confirm("Delete this leave request?")) return;

//     setLeaves((prev) =>
//       prev.filter(
//         (item) =>
//           !(
//             item.id === leave.id &&
//             item.fromDate === leave.fromDate
//           )
//       )
//     );
//   };

//   // Auto Update Leave Days
//   const handleDateChange = (field, value) => {
//     const updatedForm = {
//       ...form,
//       [field]: value,
//     };

//     updatedForm.totalDays = calculateDays(
//       updatedForm.fromDate,
//       updatedForm.toDate
//     );

//     setForm(updatedForm);
//   };
//   return (
//   <div className="space-y-6">

//     {/* Header */}

//     <div className="flex justify-between items-center">

//       <div>
//         <h1 className="text-3xl font-bold text-slate-800">
//           Leave Management
//         </h1>

//         <p className="text-slate-500">
//           Manage employee leave requests
//         </p>
//       </div>

//       <button
//         onClick={() => {
//           clearForm();
//           setShowModal(true);
//         }}
//         className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl font-semibold shadow"
//       >
//         + Apply Leave
//       </button>

//     </div>

//     {/* Dashboard Cards */}

//     <div className="grid grid-cols-1 md:grid-cols-4 gap-5">

//       <div className="bg-blue-600 text-white rounded-xl p-5 shadow">
//         <p>Total Requests</p>
//         <h2 className="text-4xl font-bold mt-2">
//           {totalLeaves}
//         </h2>
//       </div>

//       <div className="bg-yellow-500 text-white rounded-xl p-5 shadow">
//         <p>Pending</p>
//         <h2 className="text-4xl font-bold mt-2">
//           {pendingLeaves}
//         </h2>
//       </div>

//       <div className="bg-green-600 text-white rounded-xl p-5 shadow">
//         <p>Approved</p>
//         <h2 className="text-4xl font-bold mt-2">
//           {approvedLeaves}
//         </h2>
//       </div>

//       <div className="bg-red-600 text-white rounded-xl p-5 shadow">
//         <p>Rejected</p>
//         <h2 className="text-4xl font-bold mt-2">
//           {rejectedLeaves}
//         </h2>
//       </div>

//     </div>

//     {/* Search & Filter */}

//     <div className="bg-white rounded-xl shadow p-5">

//       <div className="grid md:grid-cols-2 gap-4">

//         <input
//           type="text"
//           placeholder="Search Employee..."
//           value={search}
//           onChange={(e) =>
//             setSearch(e.target.value)
//           }
//           className="border rounded-lg px-4 py-3"
//         />

//         <select
//           value={statusFilter}
//           onChange={(e) =>
//             setStatusFilter(e.target.value)
//           }
//           className="border rounded-lg px-4 py-3"
//         >
//           <option value="All">All Status</option>
//           <option>Pending</option>
//           <option>Approved</option>
//           <option>Rejected</option>
//         </select>

//       </div>

//     </div>

//     {/* Leave Table */}

//     <div className="bg-white rounded-xl shadow overflow-hidden">

//       <table className="w-full">

//         <thead className="bg-slate-100">

//           <tr>

//             <th className="p-4 text-left">ID</th>

//             <th className="p-4 text-left">Employee</th>

//             <th className="p-4 text-left">Department</th>

//             <th className="p-4 text-left">Leave Type</th>

//             <th className="p-4 text-left">From</th>

//             <th className="p-4 text-left">To</th>

//             <th className="p-4 text-left">Days</th>

//             <th className="p-4 text-left">Status</th>

//             <th className="p-4 text-center">
//               Actions
//             </th>

//           </tr>

//         </thead>

//         <tbody>

//           {filteredLeaves.length > 0 ? (

//             filteredLeaves.map((leave) => (

//               <tr
//                 key={`${leave.id}-${leave.fromDate}`}
//                 className="border-t hover:bg-slate-50"
//               >

//                 <td className="p-4">
//                   {leave.id}
//                 </td>

//                 <td className="p-4 font-medium">
//                   {leave.employeeName}
//                 </td>

//                 <td className="p-4">
//                   {leave.department}
//                 </td>

//                 <td className="p-4">
//                   {leave.type}
//                 </td>

//                 <td className="p-4">
//                   {leave.fromDate}
//                 </td>

//                 <td className="p-4">
//                   {leave.toDate}
//                 </td>

//                 <td className="p-4">
//                   {leave.totalDays}
//                 </td>

//                 <td className="p-4">

//                   <span
//                     className={`px-3 py-1 rounded-full text-xs font-semibold ${
//                       leave.status === "Approved"
//                         ? "bg-green-100 text-green-700"
//                         : leave.status === "Rejected"
//                         ? "bg-red-100 text-red-700"
//                         : "bg-yellow-100 text-yellow-700"
//                     }`}
//                   >
//                     {leave.status}
//                   </span>

//                 </td>

//                 <td className="p-4">

//                   <div className="flex justify-center gap-2">

//                     <button
//                       onClick={() => handleEdit(leave)}
//                       className="bg-amber-500 hover:bg-amber-600 text-white px-4 py-2 rounded-lg"
//                     >
//                       Edit
//                     </button>

//                     <button
//                       onClick={() => handleDelete(leave)}
//                       className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
//                     >
//                       Delete
//                     </button>

//                   </div>

//                 </td>

//               </tr>

//             ))

//           ) : (

//             <tr>

//               <td
//                 colSpan="9"
//                 className="text-center py-8 text-slate-500"
//               >
//                 No Leave Requests Found
//               </td>

//             </tr>

//           )}

//         </tbody>

//       </table>

//     </div>
//         {/* Add / Edit Leave Modal */}

//     {showModal && (
//       <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">

//         <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl p-6">

//           <div className="flex justify-between items-center mb-6">

//             <h2 className="text-2xl font-bold">
//               {editingRecord ? "Edit Leave" : "Apply Leave"}
//             </h2>

//             <button
//               onClick={() => {
//                 clearForm();
//                 setShowModal(false);
//               }}
//               className="text-3xl text-slate-500 hover:text-red-500"
//             >
//               ×
//             </button>

//           </div>

//           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

//             {/* Employee */}

//             <select
//               value={form.id}
//               disabled={editingRecord !== null}
//               onChange={(e) =>
//                 handleEmployeeChange(e.target.value)
//               }
//               className="border rounded-lg px-4 py-3"
//             >
//               <option value="">
//                 Select Employee
//               </option>

//               {employees.map((emp) => (
//                 <option
//                   key={emp.id}
//                   value={emp.id}
//                 >
//                   {emp.id} - {emp.name}
//                 </option>
//               ))}
//             </select>

//             {/* Department */}

//             <input
//               type="text"
//               value={form.department}
//               readOnly
//               className="border rounded-lg px-4 py-3 bg-slate-100"
//             />

//             {/* Leave Type */}

//             <select
//               value={form.type}
//               onChange={(e) =>
//                 setForm({
//                   ...form,
//                   type: e.target.value,
//                 })
//               }
//               className="border rounded-lg px-4 py-3"
//             >
//               <option>Casual Leave</option>
//               <option>Sick Leave</option>
//               <option>Earned Leave</option>
//               <option>Maternity Leave</option>
//               <option>Paternity Leave</option>
//               <option>Work From Home</option>
//             </select>

//             {/* Status */}

//             <select
//               value={form.status}
//               onChange={(e) =>
//                 setForm({
//                   ...form,
//                   status: e.target.value,
//                 })
//               }
//               className="border rounded-lg px-4 py-3"
//             >
//               <option>Pending</option>
//               <option>Approved</option>
//               <option>Rejected</option>
//             </select>

//             {/* From Date */}

//             <input
//               type="date"
//               value={form.fromDate}
//               min={today}
//               onChange={(e) =>
//                 handleDateChange("fromDate", e.target.value)
//               }
//               className="border rounded-lg px-4 py-3"
//             />

//             {/* To Date */}

//             <input
//               type="date"
//               value={form.toDate}
//               min={form.fromDate || today}
//               onChange={(e) =>
//                 handleDateChange("toDate", e.target.value)
//               }
//               className="border rounded-lg px-4 py-3"
//             />

//             {/* Total Days */}

//             <input
//               type="text"
//               readOnly
//               value={`${form.totalDays} Day(s)`}
//               className="border rounded-lg px-4 py-3 bg-slate-100"
//             />

//           </div>

//           {/* Reason */}

//           <textarea
//             rows="4"
//             placeholder="Reason for Leave..."
//             value={form.reason}
//             onChange={(e) =>
//               setForm({
//                 ...form,
//                 reason: e.target.value,
//               })
//             }
//             className="border rounded-lg px-4 py-3 w-full mt-4"
//           />

//           <div className="flex justify-end gap-4 mt-6">

//             <button
//               onClick={() => {
//                 clearForm();
//                 setShowModal(false);
//               }}
//               className="px-5 py-3 rounded-lg border hover:bg-slate-100"
//             >
//               Cancel
//             </button>

//             <button
//               onClick={handleSubmit}
//               className={`px-6 py-3 rounded-lg text-white font-semibold ${
//                 editingRecord
//                   ? "bg-orange-500 hover:bg-orange-600"
//                   : "bg-blue-600 hover:bg-blue-700"
//               }`}
//             >
//               {editingRecord ? "Update Leave" : "Apply Leave"}
//             </button>

//           </div>

//         </div>

//       </div>
//     )}

//   </div>
// );

// };

// export default Leave;
