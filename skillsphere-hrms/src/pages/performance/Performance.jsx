import { useState } from "react";
import { useHRMS } from "../../context/HRMSContext";

const Performance = () => {
  // const { employees, reviews, setReviews } = useHRMS();
  const { employees, reviews = [], setReviews } = useHRMS();

  // const [reviews, setReviews] = useState([]);
  const [showModal, setShowModal] = useState(false);

  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    id: "",
    name: "",
    department: "",
    rating: "Good",
    review: "",
  });

  // ================= FILTERED DATA =================
  const ratedEmployees = reviews;

  const excellent = reviews.filter((e) => e.rating === "Excellent").length;
  const good = reviews.filter((e) => e.rating === "Good").length;
  const poor = reviews.filter((e) => e.rating === "Needs Improvement").length;

  // ================= HANDLE SELECT EMPLOYEE =================
  const handleSelectEmployee = (empId) => {
    const emp = employees.find((e) => e.id === empId);

    if (emp) {
      setForm({
        ...form,
        id: emp.id,
        name: emp.name,
        department: emp.department,
      });
    }
  };

  // ================= SUBMIT =================
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.id || !form.name || !form.department || !form.review) {
      alert("Fill all fields");
      return;
    }

    if (editingId) {
      setReviews((prev) =>
        prev.map((emp) => (emp.id === editingId ? form : emp))
      );
    } else {
      const exists = reviews.some((r) => r.id === form.id);

      if (exists) {
        alert("Already rated this employee");
        return;
      }

      setReviews((prev) => [...prev, form]);
    }

    setForm({
      id: "",
      name: "",
      department: "",
      rating: "Good",
      review: "",
    });

    setEditingId(null);
    setShowModal(false);
  };

  // ================= EDIT =================
  const handleEdit = (emp) => {
    setEditingId(emp.id);
    setForm(emp);
    setShowModal(true);
  };

  // ================= DELETE =================
  const handleDelete = (id) => {
    if (!window.confirm("Delete rating?")) return;
    setReviews((prev) => prev.filter((e) => e.id !== id));
  };

  return (
    <div className="space-y-6">

      {/* ================= CARDS ================= */}
      <div className="grid md:grid-cols-3 gap-4">

        <div className="bg-green-600 text-white p-5 rounded-xl">
          <h2 className="text-xl">Excellent</h2>
          <p className="text-3xl font-bold">{excellent}</p>
        </div>

        <div className="bg-yellow-500 text-white p-5 rounded-xl">
          <h2 className="text-xl">Good</h2>
          <p className="text-3xl font-bold">{good}</p>
        </div>

        <div className="bg-red-600 text-white p-5 rounded-xl">
          <h2 className="text-xl">Needs Improvement</h2>
          <p className="text-3xl font-bold">{poor}</p>
        </div>

      </div>

      {/* ================= BUTTON ================= */}
      <button
        onClick={() => {
          setShowModal(true);
          setEditingId(null);
        }}
        className="bg-blue-600 text-white px-5 py-2 rounded-lg"
      >
        + Rate Employee
      </button>

      {/* ================= ALL RATED EMPLOYEES ================= */}
      <div className="bg-white shadow rounded-xl overflow-hidden">

        <table className="w-full">

          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 text-left">ID</th>
              <th className="p-3 text-left">Name</th>
              <th className="p-3 text-left">Department</th>
              <th className="p-3 text-center">Rating</th>
              <th className="p-3 text-left">Review</th>
              <th className="p-3 text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            {ratedEmployees.length > 0 ? (
              ratedEmployees.map((emp) => (
                <tr key={emp.id} className="border-t hover:bg-gray-50">

                  <td className="p-3">{emp.id}</td>
                  <td className="p-3">{emp.name}</td>
                  <td className="p-3">{emp.department}</td>

                  <td className="p-3 text-center">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-bold ${
                        emp.rating === "Excellent"
                          ? "bg-green-100 text-green-700"
                          : emp.rating === "Good"
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {emp.rating}
                    </span>
                  </td>

                  <td className="p-3">{emp.review}</td>

                  <td className="p-3 flex gap-2 justify-center">

                    <button
                      onClick={() => handleEdit(emp)}
                      className="px-3 py-1 bg-yellow-500 text-white rounded"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => handleDelete(emp.id)}
                      className="px-3 py-1 bg-red-600 text-white rounded"
                    >
                      Delete
                    </button>

                  </td>

                </tr>
              ))
            ) : (
              <tr>
                <td className="p-4 text-center text-gray-500" colSpan="6">
                  No employees rated yet
                </td>
              </tr>
            )}
          </tbody>

        </table>

      </div>

      {/* ================= MODAL ================= */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">

          <form
            onSubmit={handleSubmit}
            className="bg-white p-6 rounded-xl w-[400px] space-y-3"
          >

            <h2 className="text-xl font-bold">
              {editingId ? "Edit Rating" : "Rate Employee"}
            </h2>

            {/* SELECT EMPLOYEE */}
            <select
              className="w-full border p-2 rounded"
              value={form.id}
              onChange={(e) => handleSelectEmployee(e.target.value)}
            >
              <option value="">Select Employee</option>

              {employees.map((emp) => (
                <option key={emp.id} value={emp.id}>
                  {emp.id} - {emp.name}
                </option>
              ))}
            </select>

            <input
              className="w-full border p-2 rounded"
              placeholder="Name"
              value={form.name}
              onChange={(e) =>
                setForm({ ...form, name: e.target.value })
              }
            />

            <input
              className="w-full border p-2 rounded"
              placeholder="Department"
              value={form.department}
              onChange={(e) =>
                setForm({ ...form, department: e.target.value })
              }
            />

            <select
              className="w-full border p-2 rounded"
              value={form.rating}
              onChange={(e) =>
                setForm({ ...form, rating: e.target.value })
              }
            >
              <option>Excellent</option>
              <option>Good</option>
              <option>Needs Improvement</option>
            </select>

            <textarea
              className="w-full border p-2 rounded"
              placeholder="Review"
              value={form.review}
              onChange={(e) =>
                setForm({ ...form, review: e.target.value })
              }
            />

            <div className="flex justify-end gap-2">

              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="px-4 py-2 bg-gray-400 text-white rounded"
              >
                Cancel
              </button>

              <button
                type="submit"
                className="px-4 py-2 bg-blue-600 text-white rounded"
              >
                Save
              </button>

            </div>

          </form>

        </div>
      )}

    </div>
  );
};

export default Performance;