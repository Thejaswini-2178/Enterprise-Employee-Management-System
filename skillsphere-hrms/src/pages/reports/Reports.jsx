import { useState } from "react";

const Reports = () => {
  const [reports] = useState([
    { id: 1, name: "Monthly Attendance Report", status: "Generated" },
    { id: 2, name: "Payroll Summary", status: "Pending" },
    { id: 3, name: "Performance Report", status: "Generated" },
  ]);

  return (
    <div className="space-y-6">

      <div>
        <h1 className="text-2xl font-bold">Reports</h1>
        <p className="text-slate-500">HRMS system reports</p>
      </div>

      <div className="bg-white border rounded-lg overflow-hidden">
        <table className="w-full">
          <thead className="bg-slate-100">
            <tr>
              <th className="p-3 text-left">Report Name</th>
              <th className="p-3 text-left">Status</th>
            </tr>
          </thead>

          <tbody>
            {reports.map((rep) => (
              <tr key={rep.id} className="border-t">
                <td className="p-3">{rep.name}</td>
                <td className="p-3">{rep.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </div>
  );
};

export default Reports;