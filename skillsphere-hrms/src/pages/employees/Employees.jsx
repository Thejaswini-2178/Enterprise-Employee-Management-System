import { useState } from "react";
import { useHRMS } from "../../context/HRMSContext";

const Employees = () => {
  const {
    employees,
    setEmployees,
    departments,
    attendance,
    setAttendance,
    leaves,
    setLeaves,
    addNotification,
  } = useHRMS();

  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    id: "",
    name: "",
    email: "",
    department: "",
    designation: "",
    status: "Active",
  });

  const filteredEmployees = employees.filter(
    (emp) =>
      emp.id.toLowerCase().includes(search.toLowerCase()) ||
      emp.name.toLowerCase().includes(search.toLowerCase()) ||
      emp.department.toLowerCase().includes(search.toLowerCase()) ||
      emp.designation.toLowerCase().includes(search.toLowerCase())
  );

  const clearForm = () => {
    setForm({
      id: "",
      name: "",
      email: "",
      department: "",
      designation: "",
      status: "Active",
    });

    setEditingId(null);
  };
  const handleSubmit = () => {
    if (
      !form.id.trim() ||
      !form.name.trim() ||
      !form.email.trim() ||
      !form.department ||
      !form.designation.trim()
    ) {
      alert("Please fill all fields.");
      return;
    }

    if (editingId) {
      setEmployees((prev) =>
        prev.map((emp) =>
          emp.id === editingId
            ? {
              ...emp,
              ...form,
            }
            : emp
        )
      );

      addNotification(
        "Employee Updated",
        `${form.name} details updated successfully`
      );
    } else {
      const exists = employees.some(
        (emp) => emp.id.toLowerCase() === form.id.toLowerCase()
      );

      if (exists) {
        alert("Employee ID already exists.");
        return;
      }

      setEmployees((prev) => [...prev, form]);
      addNotification(
        "Employee Added",
        `${form.name} has been added successfully`
      );
    }

    clearForm();
    setShowModal(false);
  };

  const handleEdit = (employee) => {
    setEditingId(employee.id);

    setForm({
      id: employee.id,
      name: employee.name,
      email: employee.email,
      department: employee.department,
      designation: employee.designation,
      status: employee.status,
    });

    setShowModal(true);
  };

  const handleDelete = (id) => {
    if (!window.confirm("Delete this employee?")) return;

    const deletedEmployee = employees.find(
      (emp) => emp.id === id
    );

    setEmployees((prev) =>
      prev.filter((emp) => emp.id !== id)
    );

    setAttendance((prev) =>
      prev.filter((att) => att.id !== id)
    );

    setLeaves((prev) =>
      prev.filter((leave) => leave.id !== id)
    );

    addNotification(
      "Employee Deleted",
      `${deletedEmployee?.name || "Employee"} record deleted`
    );
  };
  return (
    <div className="space-y-6">

      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">

        <div>
          <h1 className="text-3xl font-bold text-slate-800">
            Employees
          </h1>

          <p className="text-slate-500">
            Manage all employee records
          </p>
        </div>

        <button
          onClick={() => {
            clearForm();
            setShowModal(true);
          }}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold shadow"
        >
          + Add Employee
        </button>

      </div>

      {/* Cards */}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

        <div className="bg-blue-600 text-white rounded-xl p-6 shadow">

          <p>Total Employees</p>

          <h2 className="text-4xl font-bold mt-2">
            {employees.length}
          </h2>

        </div>

        <div className="bg-green-600 text-white rounded-xl p-6 shadow">

          <p>Active Employees</p>

          <h2 className="text-4xl font-bold mt-2">
            {employees.filter(emp => emp.status === "Active").length}
          </h2>

        </div>

        <div className="bg-purple-600 text-white rounded-xl p-6 shadow">

          <p>Departments</p>

          <h2 className="text-4xl font-bold mt-2">
            {departments.length}
          </h2>

        </div>

      </div>

      {/* Search */}

      <div className="bg-white rounded-xl shadow p-5">

        <input
          type="text"
          placeholder="Search by ID, Name, Department or Role..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

      </div>

      {/* Table */}

      <div className="bg-white rounded-xl shadow overflow-hidden">

        <table className="w-full text-sm">

          <thead className="bg-slate-100">

            <tr>

              <th className="p-4 text-left">Employee ID</th>

              <th className="p-4 text-left">Employee Name</th>

              <th className="p-4 text-left">Department</th>

              <th className="p-4 text-left">Role</th>

              <th className="p-4 text-left">Status</th>

              <th className="p-4 text-center">Actions</th>

            </tr>

          </thead>

          <tbody>

            {filteredEmployees.length > 0 ? (

              filteredEmployees.map((emp) => (

                <tr
                  key={emp.id}
                  className="border-t hover:bg-slate-50 transition"
                >

                  <td className="p-4 font-medium">
                    {emp.id}
                  </td>

                  <td className="p-4">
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
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${emp.status === "Active"
                        ? "bg-green-100 text-green-700"
                        : emp.status === "On Leave"
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-red-100 text-red-700"
                        }`}
                    >
                      {emp.status}
                    </span>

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
                        onClick={() => handleDelete(emp.id)}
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
                  colSpan="6"
                  className="text-center py-10 text-slate-500"
                >
                  No employees found.
                </td>

              </tr>

            )}

          </tbody>

        </table>

      </div>
      {/* Add / Edit Employee Modal */}

      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">

          <div className="bg-white w-full max-w-2xl rounded-2xl shadow-xl p-6">

            <div className="flex justify-between items-center mb-6">

              <h2 className="text-2xl font-bold">
                {editingId ? "Edit Employee" : "Add Employee"}
              </h2>

              <button
                onClick={() => {
                  clearForm();
                  setShowModal(false);
                }}
                className="text-3xl font-bold text-slate-500 hover:text-red-500"
              >
                ×
              </button>

            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

              <input
                type="text"
                placeholder="Employee ID"
                disabled={editingId !== null}
                value={form.id}
                onChange={(e) =>
                  setForm({ ...form, id: e.target.value.toUpperCase() })
                }
                className="border rounded-lg px-4 py-3"
              />

              <input
                type="text"
                placeholder="Employee Name"
                value={form.name}
                onChange={(e) =>
                  setForm({ ...form, name: e.target.value })
                }
                className="border rounded-lg px-4 py-3"
              />

              <input
                type="email"
                placeholder="Email Address"
                value={form.email}
                onChange={(e) =>
                  setForm({ ...form, email: e.target.value })
                }
                className="border rounded-lg px-4 py-3"
              />

              <select
                value={form.department}
                onChange={(e) =>
                  setForm({
                    ...form,
                    department: e.target.value,
                  })
                }
                className="border rounded-lg px-4 py-3"
              >
                <option value="">Select Department</option>

                {departments.map((dept) => (
                  <option
                    key={dept.id}
                    value={dept.shortName}
                  >
                    {dept.name}
                  </option>
                ))}
              </select>

              <input
                type="text"
                placeholder="Designation / Role"
                value={form.designation}
                onChange={(e) =>
                  setForm({
                    ...form,
                    designation: e.target.value,
                  })
                }
                className="border rounded-lg px-4 py-3"
              />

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
                <option value="Active">Active</option>
                <option value="On Leave">On Leave</option>
                <option value="Inactive">Inactive</option>
              </select>

            </div>

            <div className="flex justify-end gap-4 mt-8">

              <button
                onClick={() => {
                  clearForm();
                  setShowModal(false);
                }}
                className="px-6 py-3 border rounded-lg hover:bg-slate-100"
              >
                Cancel
              </button>

              <button
                onClick={handleSubmit}
                className={`px-6 py-3 rounded-lg text-white font-semibold ${editingId
                  ? "bg-orange-500 hover:bg-orange-600"
                  : "bg-blue-600 hover:bg-blue-700"
                  }`}
              >
                {editingId ? "Update Employee" : "Add Employee"}
              </button>

            </div>

          </div>

        </div>
      )}

    </div>
  );
};

export default Employees;