import { useState } from "react";
import payrollData from "../../data/payrollData";
import { useHRMS } from "../../context/HRMSContext";

const Payroll = () => {
  const { addNotification } = useHRMS();
  const [payroll, setPayroll] = useState(payrollData);

  const [search, setSearch] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const emptyForm = {
    id: "",
    name: "",
    department: "",
    basic: "",
    hra: "",
    allowance: "",
    bonus: "",
    pf: "",
    tax: "",
    deduction: "",
    status: "Pending",
  };

  const [form, setForm] = useState(emptyForm);

  const clearForm = () => {
    setForm(emptyForm);
    setEditingId(null);
  };

  const grossSalary =
    Number(form.basic || 0) +
    Number(form.hra || 0) +
    Number(form.allowance || 0) +
    Number(form.bonus || 0);

  const netSalary =
    grossSalary -
    Number(form.pf || 0) -
    Number(form.tax || 0) -
    Number(form.deduction || 0);

  const handleSubmit = () => {
    if (
      !form.id ||
      !form.name ||
      !form.department ||
      !form.basic
    ) {
      alert("Please fill all required fields.");
      return;
    }

    if (editingId) {
      setPayroll((prev) =>
        prev.map((emp) =>
          emp.id === editingId ? form : emp
        )
      );
    } else {
      const exists = payroll.some(
        (emp) => emp.id.toLowerCase() === form.id.toLowerCase()
      );

      if (exists) {
        alert("Employee ID already exists.");
        return;
      }

      setPayroll((prev) => [...prev, form]);
      addNotification({
        type: "Payroll",
        message: `${form.name} payroll record created`,
      });
    }
    if (form.status === "Paid") {
      addNotification({
        type: "Payroll",
        message: `Salary paid to ${form.name}`,
      });
    }

    clearForm();
    setShowModal(false);
  };

  const handleEdit = (record) => {
    setEditingId(record.id);
    setForm(record);
    setShowModal(true);
  };

  const handleDelete = (id) => {
    if (!window.confirm("Delete this payroll record?")) return;

    setPayroll((prev) =>
      prev.filter((emp) => emp.id !== id)
    );
  };

  const filteredPayroll = payroll.filter((emp) => {
    const searchMatch =
      emp.id.toLowerCase().includes(search.toLowerCase()) ||
      emp.name.toLowerCase().includes(search.toLowerCase());

    const deptMatch =
      departmentFilter === "All" ||
      emp.department === departmentFilter;

    const statusMatch =
      statusFilter === "All" ||
      emp.status === statusFilter;

    return searchMatch && deptMatch && statusMatch;
  });

  const totalPayroll = payroll.reduce((sum, emp) => {
    const gross =
      emp.basic +
      emp.hra +
      emp.allowance +
      emp.bonus;

    const net =
      gross -
      emp.pf -
      emp.tax -
      emp.deduction;

    return sum + net;
  }, 0);

  const totalPaid = payroll.filter(
    (emp) => emp.status === "Paid"
  ).length;

  const totalPending = payroll.filter(
    (emp) => emp.status === "Pending"
  ).length;

  const avgSalary =
    payroll.length > 0
      ? Math.round(totalPayroll / payroll.length)
      : 0;

  return (
    <div className="space-y-6">

      {/* Header */}

      <div className="flex justify-between items-center">

        <div>

          <h1 className="text-3xl font-bold text-slate-800">
            Payroll Management
          </h1>

          <p className="text-slate-500">
            Manage employee payroll records
          </p>

        </div>

        <button
          onClick={() => {
            clearForm();
            setShowModal(true);
          }}
          className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-xl font-semibold"
        >
          + Add Payroll
        </button>

      </div>

      {/* Statistics Cards */}

      <div className="grid grid-cols-1 md:grid-cols-4 gap-5">

        <div className="bg-purple-600 text-white rounded-xl p-6">
          <p>Total Payroll</p>
          <h2 className="text-3xl font-bold mt-2">
            ₹{totalPayroll.toLocaleString()}
          </h2>
        </div>

        <div className="bg-green-600 text-white rounded-xl p-6">
          <p>Paid Employees</p>
          <h2 className="text-3xl font-bold mt-2">
            {totalPaid}
          </h2>
        </div>

        <div className="bg-red-500 text-white rounded-xl p-6">
          <p>Pending</p>
          <h2 className="text-3xl font-bold mt-2">
            {totalPending}
          </h2>
        </div>

        <div className="bg-blue-600 text-white rounded-xl p-6">
          <p>Average Salary</p>
          <h2 className="text-3xl font-bold mt-2">
            ₹{avgSalary.toLocaleString()}
          </h2>
        </div>

      </div>

      {/* Search & Filters */}

      <div className="bg-white rounded-xl shadow p-5 grid md:grid-cols-3 gap-4">

        <input
          type="text"
          placeholder="Search Employee..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border rounded-lg px-4 py-3"
        />

        <select
          value={departmentFilter}
          onChange={(e) => setDepartmentFilter(e.target.value)}
          className="border rounded-lg px-4 py-3"
        >
          <option>All</option>
          <option>IT</option>
          <option>HR</option>
          <option>Finance</option>
          <option>Marketing</option>
          <option>Sales</option>
          <option>Admin</option>
          <option>Support</option>
          <option>Operations</option>
        </select>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          className="border rounded-lg px-4 py-3"
        >
          <option>All</option>
          <option>Paid</option>
          <option>Pending</option>
        </select>

      </div>
      {/* Payroll Table */}

      <div className="bg-white rounded-xl shadow overflow-hidden">

        <table className="w-full text-sm">

          <thead className="bg-slate-100">

            <tr>

              <th className="p-4 text-left">Employee ID</th>
              <th className="p-4 text-left">Employee</th>
              <th className="p-4 text-left">Department</th>
              <th className="p-4 text-right">Gross Salary</th>
              <th className="p-4 text-right">Net Salary</th>
              <th className="p-4 text-center">Status</th>
              <th className="p-4 text-center">Actions</th>

            </tr>

          </thead>

          <tbody>

            {filteredPayroll.length > 0 ? (

              filteredPayroll.map((emp) => {

                const gross =
                  emp.basic +
                  emp.hra +
                  emp.allowance +
                  emp.bonus;

                const net =
                  gross -
                  emp.pf -
                  emp.tax -
                  emp.deduction;

                return (

                  <tr
                    key={emp.id}
                    className="border-t hover:bg-slate-50 transition"
                  >

                    <td className="p-4 font-semibold">
                      {emp.id}
                    </td>

                    <td className="p-4">
                      {emp.name}
                    </td>

                    <td className="p-4">
                      {emp.department}
                    </td>

                    <td className="p-4 text-right font-semibold text-blue-700">
                      ₹{gross.toLocaleString()}
                    </td>

                    <td className="p-4 text-right font-bold text-green-700">
                      ₹{net.toLocaleString()}
                    </td>

                    <td className="p-4 text-center">

                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${emp.status === "Paid"
                            ? "bg-green-100 text-green-700"
                            : "bg-yellow-100 text-yellow-700"
                          }`}
                      >
                        {emp.status}
                      </span>

                    </td>

                    <td className="p-4">

                      <div className="flex justify-center gap-2">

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

                );

              })

            ) : (

              <tr>

                <td
                  colSpan="7"
                  className="text-center py-12 text-slate-500"
                >
                  No payroll records found.
                </td>

              </tr>

            )}

          </tbody>

        </table>

      </div>
      {/* Add / Edit Payroll Modal */}

      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">

          <div className="bg-white w-full max-w-3xl rounded-2xl shadow-xl p-6">

            <div className="flex justify-between items-center mb-6">

              <h2 className="text-2xl font-bold">
                {editingId ? "Edit Payroll" : "Add Payroll"}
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
                  setForm({
                    ...form,
                    id: e.target.value.toUpperCase(),
                  })
                }
                className="border rounded-lg px-4 py-3"
              />

              <input
                type="text"
                placeholder="Employee Name"
                value={form.name}
                onChange={(e) =>
                  setForm({
                    ...form,
                    name: e.target.value,
                  })
                }
                className="border rounded-lg px-4 py-3"
              />

              <input
                type="text"
                placeholder="Department"
                value={form.department}
                onChange={(e) =>
                  setForm({
                    ...form,
                    department: e.target.value,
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
                <option>Paid</option>
                <option>Pending</option>
              </select>

              <input
                type="number"
                placeholder="Basic Salary"
                value={form.basic}
                onChange={(e) =>
                  setForm({
                    ...form,
                    basic: Number(e.target.value),
                  })
                }
                className="border rounded-lg px-4 py-3"
              />

              <input
                type="number"
                placeholder="HRA"
                value={form.hra}
                onChange={(e) =>
                  setForm({
                    ...form,
                    hra: Number(e.target.value),
                  })
                }
                className="border rounded-lg px-4 py-3"
              />

              <input
                type="number"
                placeholder="Allowance"
                value={form.allowance}
                onChange={(e) =>
                  setForm({
                    ...form,
                    allowance: Number(e.target.value),
                  })
                }
                className="border rounded-lg px-4 py-3"
              />

              <input
                type="number"
                placeholder="Bonus"
                value={form.bonus}
                onChange={(e) =>
                  setForm({
                    ...form,
                    bonus: Number(e.target.value),
                  })
                }
                className="border rounded-lg px-4 py-3"
              />

              <input
                type="number"
                placeholder="PF"
                value={form.pf}
                onChange={(e) =>
                  setForm({
                    ...form,
                    pf: Number(e.target.value),
                  })
                }
                className="border rounded-lg px-4 py-3"
              />

              <input
                type="number"
                placeholder="Tax"
                value={form.tax}
                onChange={(e) =>
                  setForm({
                    ...form,
                    tax: Number(e.target.value),
                  })
                }
                className="border rounded-lg px-4 py-3"
              />

              <input
                type="number"
                placeholder="Other Deductions"
                value={form.deduction}
                onChange={(e) =>
                  setForm({
                    ...form,
                    deduction: Number(e.target.value),
                  })
                }
                className="border rounded-lg px-4 py-3"
              />

            </div>

            {/* Salary Summary */}

            <div className="grid md:grid-cols-2 gap-4 mt-6">

              <div className="bg-blue-100 rounded-xl p-5">

                <p className="text-slate-600">
                  Gross Salary
                </p>

                <h2 className="text-3xl font-bold text-blue-700 mt-2">
                  ₹{grossSalary.toLocaleString()}
                </h2>

              </div>

              <div className="bg-green-100 rounded-xl p-5">

                <p className="text-slate-600">
                  Net Salary
                </p>

                <h2 className="text-3xl font-bold text-green-700 mt-2">
                  ₹{netSalary.toLocaleString()}
                </h2>

              </div>

            </div>

            {/* Buttons */}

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
                    : "bg-purple-600 hover:bg-purple-700"
                  }`}
              >
                {editingId ? "Update Payroll" : "Add Payroll"}
              </button>

            </div>

          </div>

        </div>
      )}

    </div>
  );
};

export default Payroll;