import { useState } from "react";

const Recruitment = () => {
  const [jobs, setJobs] = useState([
    { id: 1, title: "Frontend Developer", department: "IT", status: "Open" },
    { id: 2, title: "HR Executive", department: "HR", status: "Closed" },
  ]);

  const [form, setForm] = useState({
    title: "",
    department: "",
  });

  const addJob = () => {
    if (!form.title || !form.department) return;

    const newJob = {
      id: Date.now(),
      title: form.title,
      department: form.department,
      status: "Open",
    };

    setJobs((prev) => [...prev, newJob]);
    setForm({ title: "", department: "" });
  };

  const toggleStatus = (id) => {
    setJobs((prev) =>
      prev.map((job) =>
        job.id === id
          ? {
              ...job,
              status: job.status === "Open" ? "Closed" : "Open",
            }
          : job
      )
    );
  };

  return (
    <div className="space-y-6">

      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold">Recruitment</h1>
        <p className="text-slate-500">Job postings management</p>
      </div>

      {/* Form */}
      <div className="bg-white p-4 border rounded-lg space-y-3">
        <input
          className="w-full p-2 border rounded"
          placeholder="Job Title"
          value={form.title}
          onChange={(e) =>
            setForm({ ...form, title: e.target.value })
          }
        />

        <input
          className="w-full p-2 border rounded"
          placeholder="Department"
          value={form.department}
          onChange={(e) =>
            setForm({ ...form, department: e.target.value })
          }
        />

        <button
          onClick={addJob}
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          Add Job
        </button>
      </div>

      {/* Table */}
      <div className="bg-white border rounded-lg overflow-hidden">
        <table className="w-full">
          <thead className="bg-slate-100">
            <tr>
              <th className="p-3 text-left">Job Title</th>
              <th className="p-3 text-left">Department</th>
              <th className="p-3 text-left">Status</th>
              <th className="p-3 text-left">Action</th>
            </tr>
          </thead>

          <tbody>
            {jobs.map((job) => (
              <tr key={job.id} className="border-t">
                <td className="p-3">{job.title}</td>
                <td className="p-3">{job.department}</td>
                <td className="p-3">{job.status}</td>

                <td className="p-3">
                  <button
                    onClick={() => toggleStatus(job.id)}
                    className="text-blue-500"
                  >
                    Toggle
                  </button>
                </td>
              </tr>
            ))}
          </tbody>

        </table>
      </div>

    </div>
  );
};

export default Recruitment;