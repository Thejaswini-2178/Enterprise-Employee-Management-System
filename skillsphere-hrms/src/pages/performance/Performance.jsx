import { useState } from "react";

const Performance = () => {
  const [reviews, setReviews] = useState([
    { id: 1, name: "Rahul Sharma", rating: 4 },
    { id: 2, name: "Priya Verma", rating: 5 },
    { id: 3, name: "John Doe", rating: 3 },
  ]);

  const updateRating = (id, value) => {
    setReviews((prev) =>
      prev.map((emp) =>
        emp.id === id ? { ...emp, rating: value } : emp
      )
    );
  };

  return (
    <div className="space-y-6">

      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold">Performance</h1>
        <p className="text-slate-500">Employee performance ratings</p>
      </div>

      {/* Table */}
      <div className="bg-white border rounded-lg overflow-hidden">
        <table className="w-full">
          <thead className="bg-slate-100">
            <tr>
              <th className="p-3 text-left">Employee</th>
              <th className="p-3 text-left">Rating (1-5)</th>
            </tr>
          </thead>

          <tbody>
            {reviews.map((emp) => (
              <tr key={emp.id} className="border-t">
                <td className="p-3">{emp.name}</td>

                <td className="p-3">
                  <select
                    value={emp.rating}
                    onChange={(e) =>
                      updateRating(emp.id, Number(e.target.value))
                    }
                    className="border p-1 rounded"
                  >
                    <option value={1}>1</option>
                    <option value={2}>2</option>
                    <option value={3}>3</option>
                    <option value={4}>4</option>
                    <option value={5}>5</option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>

    </div>
  );
};

export default Performance;