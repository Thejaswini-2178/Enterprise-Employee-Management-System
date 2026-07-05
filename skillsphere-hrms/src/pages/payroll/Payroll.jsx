import { useState } from "react";

const Payroll = () => {
  const [employees, setEmployees] = useState([
    { id: 1, name: "Rahul Sharma", salary: 50000 },
    { id: 2, name: "Priya Verma", salary: 60000 },
    { id: 3, name: "John Doe", salary: 45000 },
  ]);

  const calculateTotal = () => {
    return employees.reduce((sum, emp) => sum + emp.salary, 0);
  };

  return (
    <div className="space-y-6">

      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold">Payroll</h1>
        <p className="text-slate-500">Salary management system</p>
      </div>

      {/* Summary */}
      <div className="bg-white p-4 border rounded-lg">
        <h2 className="text-lg font-semibold">
          Total Payroll: ₹{calculateTotal()}
        </h2>
      </div>

      {/* Table */}
      <div className="bg-white border rounded-lg overflow-hidden">
        <table className="w-full">
          <thead className="bg-slate-100">
            <tr>
              <th className="p-3 text-left">Employee</th>
              <th className="p-3 text-left">Salary</th>
            </tr>
          </thead>

          <tbody>
            {employees.map((emp) => (
              <tr key={emp.id} className="border-t">
                <td className="p-3">{emp.name}</td>
                <td className="p-3">₹{emp.salary}</td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>

    </div>
  );
};

export default Payroll;