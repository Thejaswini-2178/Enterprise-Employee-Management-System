import { useState } from "react";
import { useHRMS } from "../../context/HRMSContext";

const Departments = () => {
  const {
    departments,
    setDepartments,
    employees,
    setEmployees,
    addNotification,
  } = useHRMS();

  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    name: "",
    shortName: "",
  });

  const filteredDepartments = departments.filter(
    (dept) =>
      dept.name.toLowerCase().includes(search.toLowerCase()) ||
      dept.shortName.toLowerCase().includes(search.toLowerCase())
  );

  const clearForm = () => {
    setForm({
      name: "",
      shortName: "",
    });

    setEditingId(null);
  };
  const handleSubmit = () => {
    if (!form.name.trim() || !form.shortName.trim()) {
      alert("Please fill all fields.");
      return;
    }

    const nameExists = departments.some(
      (dept) =>
        dept.name.toLowerCase() === form.name.toLowerCase() &&
        dept.id !== editingId
    );

    if (nameExists) {
      alert("Department name already exists.");
      return;
    }

    const shortExists = departments.some(
      (dept) =>
        dept.shortName.toLowerCase() === form.shortName.toLowerCase() &&
        dept.id !== editingId
    );

    if (shortExists) {
      alert("Department short name already exists.");
      return;
    }

    if (editingId) {
      const oldDepartment = departments.find(
        (dept) => dept.id === editingId
      );

      setDepartments((prev) =>
        prev.map((dept) =>
          dept.id === editingId
            ? {
              ...dept,
              name: form.name,
              shortName: form.shortName,
            }
            : dept
        )
      );

      if (oldDepartment.shortName !== form.shortName) {
        setEmployees((prev) =>
          prev.map((emp) =>
            emp.department === oldDepartment.shortName
              ? {
                ...emp,
                department: form.shortName,
              }
              : emp
          )
        );
      }
      addNotification(
        "Department Updated",
        `${form.name} department updated successfully`
      );
    } else {
      setDepartments((prev) => [
        ...prev,
        {
          id: Date.now(),
          name: form.name,
          shortName: form.shortName,
        },
      ]);
      addNotification(
        "Department Added",
        `${form.name} department created successfully`
      );
    }

    clearForm();
    setShowModal(false);
  };

  const handleEdit = (dept) => {
    setEditingId(dept.id);

    setForm({
      name: dept.name,
      shortName: dept.shortName,
    });

    setShowModal(true);
  };

  const handleDelete = (dept) => {
    const employeeCount = employees.filter(
      (emp) => emp.department === dept.shortName
    ).length;

    if (employeeCount > 0) {
      alert(
        `Cannot delete "${dept.name}". ${employeeCount} employee(s) are assigned to this department.`
      );
      return;
    }

    if (window.confirm("Delete this department?")) {

      setDepartments((prev) =>
        prev.filter((d) => d.id !== dept.id)
      );

      addNotification(
        "Department Deleted",
        `${dept.name} department deleted successfully`
      );
    }
  };
  return (
    <div className="space-y-6">

      {/* Header */}

      <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">

        <div>

          <h1 className="text-3xl font-bold text-slate-800">
            Departments
          </h1>

          <p className="text-slate-500">
            Manage all company departments
          </p>

        </div>

        <button
          onClick={() => {
            clearForm();
            setShowModal(true);
          }}
          className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg shadow font-semibold"
        >
          + Add Department
        </button>

      </div>

      {/* Top Cards */}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">

        <div className="bg-blue-600 text-white rounded-xl p-5 shadow">

          <p>Total Departments</p>

          <h2 className="text-4xl font-bold mt-2">
            {departments.length}
          </h2>

        </div>

        <div className="bg-green-600 text-white rounded-xl p-5 shadow">

          <p>Total Employees</p>

          <h2 className="text-4xl font-bold mt-2">
            {employees.length}
          </h2>

        </div>

        <div className="bg-purple-600 text-white rounded-xl p-5 shadow">

          <p>Active Departments</p>

          <h2 className="text-4xl font-bold mt-2">
            {departments.length}
          </h2>

        </div>

      </div>

      {/* Search */}

      <div className="bg-white rounded-xl shadow p-5">

        <input
          type="text"
          placeholder="Search Department..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
        />

      </div>

      {/* Table */}

      <div className="bg-white rounded-xl shadow overflow-hidden">

        <table className="w-full">

          <thead className="bg-slate-100">

            <tr>

              <th className="p-4 text-left">
                Department
              </th>

              <th className="p-4 text-left">
                Short Name
              </th>

              <th className="p-4 text-left">
                Employees
              </th>

              <th className="p-4 text-left">
                Status
              </th>

              <th className="p-4 text-center">
                Actions
              </th>

            </tr>

          </thead>

          <tbody>

            {filteredDepartments.length > 0 ? (

              filteredDepartments.map((dept) => {

                const employeeCount = employees.filter(
                  (emp) => emp.department === dept.shortName
                ).length;

                return (

                  <tr
                    key={dept.id}
                    className="border-t hover:bg-slate-50"
                  >

                    <td className="p-4 font-medium">
                      {dept.name}
                    </td>

                    <td className="p-4">
                      {dept.shortName}
                    </td>

                    <td className="p-4">
                      {employeeCount}
                    </td>

                    <td className="p-4">

                      <span className="px-3 py-1 rounded-full bg-green-100 text-green-700 text-xs font-semibold">

                        Active

                      </span>

                    </td>

                    <td className="p-4">

                      <div className="flex justify-center gap-3">

                        <button
                          onClick={() => handleEdit(dept)}
                          className="bg-amber-500 hover:bg-amber-600 text-white px-4 py-2 rounded-lg"
                        >
                          Edit
                        </button>

                        <button
                          onClick={() => handleDelete(dept)}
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
                  colSpan="5"
                  className="text-center py-10 text-slate-500"
                >
                  No Departments Found.
                </td>

              </tr>

            )}

          </tbody>

        </table>

      </div>
      {/* Add / Edit Department Modal */}

      {showModal && (

        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">

          <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg p-6">

            <div className="flex justify-between items-center mb-6">

              <h2 className="text-2xl font-bold">

                {editingId ? "Edit Department" : "Add Department"}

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

            <div className="space-y-4">

              <input
                type="text"
                placeholder="Department Name"
                value={form.name}
                onChange={(e) =>
                  setForm({
                    ...form,
                    name: e.target.value,
                  })
                }
                className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
              />

              <input
                type="text"
                placeholder="Short Name (Example: IT)"
                value={form.shortName}
                onChange={(e) =>
                  setForm({
                    ...form,
                    shortName: e.target.value.toUpperCase(),
                  })
                }
                className="w-full border rounded-lg px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none"
              />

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
                className={`px-6 py-3 rounded-lg text-white font-semibold ${editingId
                  ? "bg-orange-500 hover:bg-orange-600"
                  : "bg-blue-600 hover:bg-blue-700"
                  }`}
              >
                {editingId ? "Update Department" : "Add Department"}
              </button>

            </div>

          </div>

        </div>

      )}

    </div>
  );
};

export default Departments;