import { useState } from "react";
import { useHRMS } from "../../context/HRMSContext";

const Attendance = () => {
  const {
    employees,
    attendance,
    setAttendance,
    leaves,
  } = useHRMS();

  const today = new Date().toISOString().split("T")[0];

  const [search, setSearch] = useState("");
  const [selectedDate, setSelectedDate] = useState(today);
  const [selectedDepartment, setSelectedDepartment] = useState("All");

  const [showModal, setShowModal] = useState(false);
  const [editingRecord, setEditingRecord] = useState(null);

  const [form, setForm] = useState({
    id: "",
    date: today,
    status: "Present",
  });

  // Attendance for selected date

  const attendanceOfDay = attendance.filter(
    (item) => item.date === selectedDate
  );

  // Merge employee + attendance

  const attendanceList = employees
    .map((emp) => {
      const record = attendanceOfDay.find(
        (att) => att.id === emp.id
      );

      return {
        ...emp,
        date: selectedDate,
        // status: record?.status || "Not Marked",
        status: record?.status || "Pending",
      };
    })
    .filter((emp) => {
      const matchesDepartment =
        selectedDepartment === "All" ||
        emp.department === selectedDepartment;

      const keyword = search.toLowerCase();

      const matchesSearch =
        emp.id.toLowerCase().includes(keyword) ||
        emp.name.toLowerCase().includes(keyword) ||
        emp.department.toLowerCase().includes(keyword);

      return matchesDepartment && matchesSearch;
    });

  // Dashboard Cards

  const totalEmployees = employees.length;

  const presentCount = attendanceOfDay.filter(
    (item) => item.status === "Present"
  ).length;

  const absentCount = attendanceOfDay.filter(
    (item) => item.status === "Absent"
  ).length;

  const leaveCount = attendanceOfDay.filter(
    (item) => item.status === "Leave"
  ).length;
    const clearForm = () => {
    setForm({
      id: "",
      date: selectedDate,
      status: "Present",
    });

    setEditingRecord(null);
  };

  const handleSubmit = () => {
    if (!form.id) {
      alert("Please select an employee.");
      return;
    }
    

    

    // Check Approved Leave
    const approvedLeave = leaves.find(
      (leave) =>
        leave.id === form.id &&
        leave.date === form.date &&
        leave.status === "Approved"
    );

    if (
      approvedLeave &&
      form.status !== "Leave"
    ) {
      alert(
        "This employee has an approved leave for this date."
      );
      return;
    }

    // Duplicate attendance check
    const alreadyExists = attendance.find(
      (item) =>
        item.id === form.id &&
        item.date === form.date &&
        (!editingRecord ||
          item.id !== editingRecord.id ||
          item.date !== editingRecord.date)
    );

    if (alreadyExists) {
      alert(
        "Attendance already exists for this employee on this date."
      );
      return;
    }

    if (editingRecord) {
      setAttendance((prev) =>
        prev.map((item) =>
          item.id === editingRecord.id &&
          item.date === editingRecord.date
            ? {
                ...item,
                status: form.status,
                date: form.date,
              }
            : item
        )
      );
    } else {
      setAttendance((prev) => [
        ...prev,
        {
          id: form.id,
          date: form.date,
          status: form.status,
        },
      ]);
    }

    clearForm();
    setShowModal(false);
  };

  // const handleEdit = (employee) => {
  //   setEditingRecord(employee);

  //   setForm({
  //     id: employee.id,
  //     date: employee.date,
  //     status:
  //       employee.status === "Not Marked"
  //         ? "Present"
  //         : employee.status,
  //   });

  //   setShowModal(true);
  // };


  const handleEdit = (employee) => {
  setEditingRecord(employee);

  setForm({
    id: employee.id,
    date: employee.date,
    status:
      employee.status === "Pending"
        ? "Present"
        : employee.status,
  });

  setShowModal(true);
};
  const handleDelete = (employee) => {
    if (
      !window.confirm(
        "Delete attendance record?"
      )
    )
      return;

    setAttendance((prev) =>
      prev.filter(
        (item) =>
          !(
            item.id === employee.id &&
            item.date === employee.date
          )
      )
    );
  };
    return (
    <div className="space-y-6">

      {/* Header */}

      <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">

        <div>

          <h1 className="text-3xl font-bold text-slate-800">
            Attendance
          </h1>

          <p className="text-slate-500">
            Manage daily employee attendance
          </p>

        </div>

        <button
          onClick={() => {
            clearForm();
            setShowModal(true);
          }}
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg font-semibold shadow"
        >
          + Mark Attendance
        </button>

      </div>

      {/* Dashboard Cards */}

      <div className="grid grid-cols-1 md:grid-cols-4 gap-5">

        <div className="bg-blue-600 text-white rounded-xl p-5 shadow">

          <p>Total Employees</p>

          <h2 className="text-4xl font-bold mt-2">
            {totalEmployees}
          </h2>

        </div>

        <div className="bg-green-600 text-white rounded-xl p-5 shadow">

          <p>Present</p>

          <h2 className="text-4xl font-bold mt-2">
            {presentCount}
          </h2>

        </div>

        <div className="bg-red-500 text-white rounded-xl p-5 shadow">

          <p>Absent</p>

          <h2 className="text-4xl font-bold mt-2">
            {absentCount}
          </h2>

        </div>

        <div className="bg-orange-500 text-white rounded-xl p-5 shadow">

          <p>Leave</p>

          <h2 className="text-4xl font-bold mt-2">
            {leaveCount}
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
            onChange={(e) => setSearch(e.target.value)}
            className="border rounded-lg px-4 py-3"
          />

          <select
            value={selectedDepartment}
            onChange={(e) =>
              setSelectedDepartment(e.target.value)
            }
            className="border rounded-lg px-4 py-3"
          >

            <option value="All">
              All Departments
            </option>

            {[
              ...new Set(
                employees.map((emp) => emp.department)
              ),
            ].map((dept) => (

              <option key={dept} value={dept}>
                {dept}
              </option>

            ))}

          </select>

          <input
            type="date"
            value={selectedDate}
            onChange={(e) =>
              setSelectedDate(e.target.value)
            }
            className="border rounded-lg px-4 py-3"
          />

        </div>

      </div>

      {/* Attendance Table */}

      <div className="bg-white rounded-xl shadow overflow-hidden">

        <table className="w-full text-sm">

          <thead className="bg-slate-100">

            <tr>

              <th className="p-4 text-left">
                Employee ID
              </th>

              <th className="p-4 text-left">
                Employee Name
              </th>

              <th className="p-4 text-left">
                Department
              </th>

              <th className="p-4 text-left">
                Designation
              </th>

              <th className="p-4 text-left">
                Status
              </th>

              <th className="p-4 text-left">
                Date
              </th>

              <th className="p-4 text-center">
                Actions
              </th>

            </tr>

          </thead>

          <tbody>

            {attendanceList.length > 0 ? (

              attendanceList.map((emp) => (

                <tr
                  key={emp.id}
                  className="border-t hover:bg-slate-50"
                >

                  <td className="p-4">
                    {emp.id}
                  </td>

                  <td className="p-4 font-medium">
                    {emp.name}
                  </td>

                  <td className="p-4">
                    {emp.department}
                  </td>

                  <td className="p-4">
                    {emp.designation}
                  </td>

                  <td className="p-4">

                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        emp.status === "Present"
                          ? "bg-green-100 text-green-700"
                          : emp.status === "Absent"
                          ? "bg-red-100 text-red-700"
                          : emp.status === "Leave"
                          ? "bg-orange-100 text-orange-700"
                          : "bg-gray-100 text-gray-700"
                      }`}
                    >
                      {emp.status}
                    </span>

                  </td>

                  <td className="p-4">
                    {emp.date}
                  </td>

                  <td className="p-4">

                    <div className="flex justify-center gap-3">

                      <button
                        onClick={() => handleEdit(emp)}
                        className="bg-amber-500 hover:bg-amber-600 text-white px-4 py-2 rounded-lg"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() => handleDelete(emp)}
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
                  colSpan="7"
                  className="text-center py-10 text-slate-500"
                >
                  No attendance records found.
                </td>

              </tr>

            )}

          </tbody>

        </table>

      </div>
            {/* Add / Edit Attendance Modal */}

      {showModal && (

        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">

          <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg p-6">

            <div className="flex justify-between items-center mb-6">

              <h2 className="text-2xl font-bold">

                {editingRecord ? "Edit Attendance" : "Mark Attendance"}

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

            <div className="space-y-5">

              {/* Employee */}

              <select
                value={form.id}
                disabled={editingRecord !== null}
                onChange={(e) =>
                  setForm({
                    ...form,
                    id: e.target.value,
                  })
                }
                className="w-full border rounded-lg px-4 py-3"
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

              {/* Date */}

              <input
                type="date"
                value={form.date}
                onChange={(e) =>
                  setForm({
                    ...form,
                    date: e.target.value,
                  })
                }
                className="w-full border rounded-lg px-4 py-3"
              />

              {/* Status */}

              <select
                value={form.status}
                onChange={(e) =>
                  setForm({
                    ...form,
                    status: e.target.value,
                  })
                }
                className="w-full border rounded-lg px-4 py-3"
              >

                <option value="Present">
                  Present
                </option>

                <option value="Absent">
                  Absent
                </option>

                <option value="Leave">
                  Leave
                </option>

              </select>

            </div>

            <div className="flex justify-end gap-3 mt-8">

              <button
                onClick={() => {
                  setShowModal(false);
                  clearForm();
                }}
                className="px-5 py-3 border rounded-lg hover:bg-slate-100"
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
                  ? "Update Attendance"
                  : "Save Attendance"}
              </button>

            </div>

          </div>

        </div>

      )}

    </div>
  );
};

export default Attendance;