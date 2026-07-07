import { useHRMS } from "../../context/HRMSContext";

const Reports = () => {
  const { employees = [], reviews = [] } = useHRMS();

  const totalEmployees = employees.length;

  const ratedEmployees = reviews.length;

  const notRatedEmployees = totalEmployees - ratedEmployees;

  return (
    <div className="p-6 space-y-6">

      {/* ================= SUMMARY CARDS ================= */}
      <div className="grid md:grid-cols-3 gap-4">

        <div className="bg-blue-600 text-white p-5 rounded-xl shadow-md">
          <h2 className="text-sm opacity-80">Total Employees</h2>
          <p className="text-3xl font-bold">{totalEmployees}</p>
        </div>

        <div className="bg-green-600 text-white p-5 rounded-xl shadow-md">
          <h2 className="text-sm opacity-80">Rated Employees</h2>
          <p className="text-3xl font-bold">{ratedEmployees}</p>
        </div>

        <div className="bg-red-600 text-white p-5 rounded-xl shadow-md">
          <h2 className="text-sm opacity-80">Not Rated</h2>
          <p className="text-3xl font-bold">{notRatedEmployees}</p>
        </div>

      </div>

      {/* ================= TABLE ================= */}
      <div className="bg-white shadow rounded-xl overflow-hidden">

        <table className="w-full">

          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 text-left">Emp ID</th>
              <th className="p-3 text-left">Name</th>
              <th className="p-3 text-left">Department</th>
              <th className="p-3 text-center">Rating</th>
              <th className="p-3 text-left">Review</th>
            </tr>
          </thead>

          <tbody>
            {employees.map((employee) => {
              const review = reviews.find(
                (r) => r.id === employee.id
              );

              return (
                <tr key={employee.id} className="border-t hover:bg-gray-50">

                  <td className="p-3">{employee.id}</td>
                  <td className="p-3">{employee.name}</td>
                  <td className="p-3">{employee.department}</td>

                  <td className="p-3 text-center">
                    {review ? (
                      <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                        review.rating === "Excellent"
                          ? "bg-green-100 text-green-700"
                          : review.rating === "Good"
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-red-100 text-red-700"
                      }`}>
                        {review.rating}
                      </span>
                    ) : (
                      <span className="text-gray-400 text-sm">
                        Not Rated
                      </span>
                    )}
                  </td>

                  <td className="p-3">
                    {review ? review.review : "-"}
                  </td>

                </tr>
              );
            })}
          </tbody>

        </table>

      </div>
    </div>
  );
};

export default Reports;