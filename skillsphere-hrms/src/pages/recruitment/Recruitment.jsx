import { useState } from "react";
import { useHRMS } from "../../context/HRMSContext";

const Recruitment = () => {
  const { addNotification } = useHRMS();

  // ---------------- JOBS ----------------

  const [jobs, setJobs] = useState([
    {
      id: "JOB001",
      title: "Frontend Developer",
      department: "IT",
      status: "Open",
    },
    {
      id: "JOB002",
      title: "HR Executive",
      department: "HR",
      status: "Closed",
    },
    {
      id: "JOB003",
      title: "Accountant",
      department: "Finance",
      status: "Open",
    },
  ]);

  // ---------------- CANDIDATES ----------------

  const [candidates, setCandidates] = useState([
    {
      id: "CAN001",
      name: "Rahul Sharma",
      email: "rahul@gmail.com",
      position: "Frontend Developer",
      department: "IT",
      status: "Applied",
    },
    {
      id: "CAN002",
      name: "Priya Reddy",
      email: "priya@gmail.com",
      position: "HR Executive",
      department: "HR",
      status: "Interview",
    },
    {
      id: "CAN003",
      name: "Arjun Kumar",
      email: "arjun@gmail.com",
      position: "Accountant",
      department: "Finance",
      status: "Selected",
    },
  ]);

  // ---------------- SEARCH ----------------

  const [search, setSearch] = useState("");

  // ---------------- MODALS ----------------

  const [showJobModal, setShowJobModal] = useState(false);
  const [showCandidateModal, setShowCandidateModal] = useState(false);

  // ---------------- EDITING ----------------

  const [editingJobId, setEditingJobId] = useState(null);
  const [editingCandidateId, setEditingCandidateId] = useState(null);

  // ---------------- JOB FORM ----------------

  const [jobForm, setJobForm] = useState({
    id: "",
    title: "",
    department: "",
    status: "Open",
  });

  // ---------------- CANDIDATE FORM ----------------

  const [candidateForm, setCandidateForm] = useState({
    id: "",
    name: "",
    email: "",
    position: "",
    department: "",
    status: "Applied",
  });

  // ---------------- FILTER ----------------

  const filteredJobs = jobs.filter(
    (job) =>
      job.id.toLowerCase().includes(search.toLowerCase()) ||
      job.title.toLowerCase().includes(search.toLowerCase()) ||
      job.department.toLowerCase().includes(search.toLowerCase())
  );

  const filteredCandidates = candidates.filter(
    (candidate) =>
      candidate.id.toLowerCase().includes(search.toLowerCase()) ||
      candidate.name.toLowerCase().includes(search.toLowerCase()) ||
      candidate.position.toLowerCase().includes(search.toLowerCase()) ||
      candidate.department.toLowerCase().includes(search.toLowerCase())
  );

  // ---------------- CARDS ----------------

  const totalJobs = jobs.length;

  const openJobs = jobs.filter(
    (job) => job.status === "Open"
  ).length;

  const totalCandidates = candidates.length;

  const selectedCandidates = candidates.filter(
    (candidate) => candidate.status === "Selected"
  ).length;

  // ---------------- CLEAR ----------------

  const clearJobForm = () => {
    setJobForm({
      id: "",
      title: "",
      department: "",
      status: "Open",
    });

    setEditingJobId(null);
  };

  const clearCandidateForm = () => {
    setCandidateForm({
      id: "",
      name: "",
      email: "",
      position: "",
      department: "",
      status: "Applied",
    });

    setEditingCandidateId(null);
  };
  // ---------------- JOB CRUD ----------------

  const handleJobSubmit = () => {
    if (
      !jobForm.id ||
      !jobForm.title ||
      !jobForm.department
    ) {
      alert("Please fill all job fields.");
      return;
    }

    if (editingJobId) {
      setJobs((prev) =>
        prev.map((job) =>
          job.id === editingJobId ? jobForm : job
        )
      );
      addNotification({
        type: "Recruitment",
        message: `Job updated: ${jobForm.title}`,
      });
    } else {
      const exists = jobs.some(
        (job) =>
          job.id.toLowerCase() ===
          jobForm.id.toLowerCase()
      );

      if (exists) {
        alert("Job ID already exists.");
        return;
      }

      setJobs((prev) => [...prev, jobForm]);
      addNotification({
        type: "Recruitment",
        message: `New job opening created: ${jobForm.title}`,
      });
    }

    clearJobForm();
    setShowJobModal(false);
  };

  const handleJobEdit = (job) => {
    setEditingJobId(job.id);
    setJobForm(job);
    setShowJobModal(true);
  };

  const handleJobDelete = (id) => {
    if (!window.confirm("Delete this job?")) return;

    setJobs((prev) =>
      prev.filter((job) => job.id !== id)
    );
  };

  // ---------------- CANDIDATE CRUD ----------------

  const handleCandidateSubmit = () => {
    if (
      !candidateForm.id ||
      !candidateForm.name ||
      !candidateForm.email ||
      !candidateForm.position ||
      !candidateForm.department
    ) {
      alert("Please fill all candidate fields.");
      return;
    }

    if (editingCandidateId) {
      setCandidates((prev) =>
        prev.map((candidate) =>
          candidate.id === editingCandidateId
            ? candidateForm
            : candidate
        )
      );
      if (candidateForm.status === "Selected") {

        addNotification({
          type: "Recruitment",
          message: `${candidateForm.name} selected for ${candidateForm.position}`,
        });

      }

      if (candidateForm.status === "Interview") {

        addNotification({
          type: "Recruitment",
          message: `Interview scheduled for ${candidateForm.name}`,
        });

      }
    } else {
      const exists = candidates.some(
        (candidate) =>
          candidate.id.toLowerCase() ===
          candidateForm.id.toLowerCase()
      );

      if (exists) {
        alert("Candidate ID already exists.");
        return;
      }

      setCandidates((prev) => [
        ...prev,
        candidateForm,
      ]);
      addNotification({
        type: "Recruitment",
        message: `New candidate applied: ${candidateForm.name} for ${candidateForm.position}`,
      });
    }

    clearCandidateForm();
    setShowCandidateModal(false);
  };

  const handleCandidateEdit = (candidate) => {
    setEditingCandidateId(candidate.id);
    setCandidateForm(candidate);
    setShowCandidateModal(true);
  };

  const handleCandidateDelete = (id) => {
    if (!window.confirm("Delete this candidate?"))
      return;

    setCandidates((prev) =>
      prev.filter(
        (candidate) => candidate.id !== id
      )
    );
  };

  return (
    <div className="space-y-6">

      {/* Header */}

      <div className="flex justify-between items-center">

        <div>

          <h1 className="text-3xl font-bold">
            Recruitment
          </h1>

          <p className="text-slate-500">
            Manage Jobs & Candidates
          </p>

        </div>

        <div className="flex gap-3">

          <button
            onClick={() => {
              clearJobForm();
              setShowJobModal(true);
            }}
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl"
          >
            + Add Job
          </button>

          <button
            onClick={() => {
              clearCandidateForm();
              setShowCandidateModal(true);
            }}
            className="bg-green-600 hover:bg-green-700 text-white px-5 py-3 rounded-xl"
          >
            + Add Candidate
          </button>

        </div>

      </div>

      {/* Cards */}

      <div className="grid md:grid-cols-4 gap-5">

        <div className="bg-blue-600 text-white rounded-xl p-6">

          <p>Total Jobs</p>

          <h2 className="text-4xl font-bold mt-2">
            {totalJobs}
          </h2>

        </div>

        <div className="bg-yellow-500 text-white rounded-xl p-6">

          <p>Open Jobs</p>

          <h2 className="text-4xl font-bold mt-2">
            {openJobs}
          </h2>

        </div>

        <div className="bg-purple-600 text-white rounded-xl p-6">

          <p>Total Candidates</p>

          <h2 className="text-4xl font-bold mt-2">
            {totalCandidates}
          </h2>

        </div>

        <div className="bg-green-600 text-white rounded-xl p-6">

          <p>Selected</p>

          <h2 className="text-4xl font-bold mt-2">
            {selectedCandidates}
          </h2>

        </div>

      </div>

      {/* Search */}

      <div className="bg-white rounded-xl shadow p-5">

        <input
          type="text"
          placeholder="Search Jobs / Candidates..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
          className="w-full border rounded-lg px-4 py-3"
        />

      </div>

      {/* Jobs Table */}

      <div className="bg-white rounded-xl shadow overflow-hidden">

        <div className="p-4 border-b">

          <h2 className="text-xl font-semibold">
            Job Openings
          </h2>

        </div>

        <table className="w-full">

          <thead className="bg-slate-100">

            <tr>

              <th className="p-3 text-left">Job ID</th>

              <th className="p-3 text-left">Title</th>

              <th className="p-3 text-left">
                Department
              </th>

              <th className="p-3 text-center">
                Status
              </th>

              <th className="p-3 text-center">
                Actions
              </th>

            </tr>

          </thead>

          <tbody>
            {filteredJobs.length > 0 ? (
              filteredJobs.map((job) => (
                <tr key={job.id} className="border-t hover:bg-slate-50">

                  <td className="p-3 font-medium">
                    {job.id}
                  </td>

                  <td className="p-3">
                    {job.title}
                  </td>

                  <td className="p-3">
                    {job.department}
                  </td>

                  <td className="p-3 text-center">

                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${job.status === "Open"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                        }`}
                    >
                      {job.status}
                    </span>

                  </td>

                  <td className="p-3">

                    <div className="flex justify-center gap-2">

                      <button
                        onClick={() => handleJobEdit(job)}
                        className="bg-amber-500 hover:bg-amber-600 text-white px-4 py-2 rounded-lg"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() => handleJobDelete(job.id)}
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
                  colSpan="5"
                  className="text-center py-8 text-slate-500"
                >
                  No Jobs Found
                </td>
              </tr>
            )}

          </tbody>

        </table>

      </div>

      {/* ================= Candidates ================= */}

      <div className="bg-white rounded-xl shadow overflow-hidden">

        <div className="p-4 border-b">

          <h2 className="text-xl font-semibold">
            Candidates
          </h2>

        </div>

        <table className="w-full">

          <thead className="bg-slate-100">

            <tr>

              <th className="p-3 text-left">
                Candidate ID
              </th>

              <th className="p-3 text-left">
                Name
              </th>

              <th className="p-3 text-left">
                Position
              </th>

              <th className="p-3 text-left">
                Department
              </th>

              <th className="p-3 text-center">
                Status
              </th>

              <th className="p-3 text-center">
                Actions
              </th>

            </tr>

          </thead>

          <tbody>

            {filteredCandidates.length > 0 ? (

              filteredCandidates.map((candidate) => (

                <tr
                  key={candidate.id}
                  className="border-t hover:bg-slate-50"
                >

                  <td className="p-3 font-medium">
                    {candidate.id}
                  </td>

                  <td className="p-3">
                    {candidate.name}
                  </td>

                  <td className="p-3">
                    {candidate.position}
                  </td>

                  <td className="p-3">
                    {candidate.department}
                  </td>

                  <td className="p-3 text-center">

                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold
                ${candidate.status === "Applied"
                          ? "bg-blue-100 text-blue-700"
                          : candidate.status === "Interview"
                            ? "bg-yellow-100 text-yellow-700"
                            : candidate.status === "Selected"
                              ? "bg-green-100 text-green-700"
                              : "bg-red-100 text-red-700"
                        }`}
                    >
                      {candidate.status}
                    </span>

                  </td>

                  <td className="p-3">

                    <div className="flex justify-center gap-2">

                      <button
                        onClick={() =>
                          handleCandidateEdit(candidate)
                        }
                        className="bg-amber-500 hover:bg-amber-600 text-white px-4 py-2 rounded-lg"
                      >
                        Edit
                      </button>

                      <button
                        onClick={() =>
                          handleCandidateDelete(candidate.id)
                        }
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
                  className="text-center py-8 text-slate-500"
                >
                  No Candidates Found
                </td>

              </tr>

            )}

          </tbody>

        </table>

      </div>
      {/* ---------------- JOB MODAL ---------------- */}

      {showJobModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg p-6">

            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">
                {editingJobId ? "Edit Job" : "Add Job"}
              </h2>

              <button
                onClick={() => {
                  clearJobForm();
                  setShowJobModal(false);
                }}
                className="text-3xl"
              >
                ×
              </button>
            </div>

            <div className="space-y-4">

              <input
                type="text"
                placeholder="Job ID"
                disabled={editingJobId !== null}
                value={jobForm.id}
                onChange={(e) =>
                  setJobForm({
                    ...jobForm,
                    id: e.target.value.toUpperCase(),
                  })
                }
                className="w-full border rounded-lg px-4 py-3"
              />

              <input
                type="text"
                placeholder="Job Title"
                value={jobForm.title}
                onChange={(e) =>
                  setJobForm({
                    ...jobForm,
                    title: e.target.value,
                  })
                }
                className="w-full border rounded-lg px-4 py-3"
              />

              <input
                type="text"
                placeholder="Department"
                value={jobForm.department}
                onChange={(e) =>
                  setJobForm({
                    ...jobForm,
                    department: e.target.value,
                  })
                }
                className="w-full border rounded-lg px-4 py-3"
              />

              <select
                value={jobForm.status}
                onChange={(e) =>
                  setJobForm({
                    ...jobForm,
                    status: e.target.value,
                  })
                }
                className="w-full border rounded-lg px-4 py-3"
              >
                <option>Open</option>
                <option>Closed</option>
              </select>

            </div>

            <div className="flex justify-end gap-3 mt-6">

              <button
                onClick={() => {
                  clearJobForm();
                  setShowJobModal(false);
                }}
                className="px-5 py-2 border rounded-lg"
              >
                Cancel
              </button>

              <button
                onClick={handleJobSubmit}
                className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg"
              >
                {editingJobId ? "Update Job" : "Add Job"}
              </button>

            </div>

          </div>
        </div>
      )}

      {/* ---------------- CANDIDATE MODAL ---------------- */}

      {showCandidateModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-xl p-6">

            <div className="flex justify-between items-center mb-6">

              <h2 className="text-2xl font-bold">
                {editingCandidateId
                  ? "Edit Candidate"
                  : "Add Candidate"}
              </h2>

              <button
                onClick={() => {
                  clearCandidateForm();
                  setShowCandidateModal(false);
                }}
                className="text-3xl"
              >
                ×
              </button>

            </div>

            <div className="grid md:grid-cols-2 gap-4">

              <input
                type="text"
                placeholder="Candidate ID"
                disabled={editingCandidateId !== null}
                value={candidateForm.id}
                onChange={(e) =>
                  setCandidateForm({
                    ...candidateForm,
                    id: e.target.value.toUpperCase(),
                  })
                }
                className="border rounded-lg px-4 py-3"
              />

              <input
                type="text"
                placeholder="Candidate Name"
                value={candidateForm.name}
                onChange={(e) =>
                  setCandidateForm({
                    ...candidateForm,
                    name: e.target.value,
                  })
                }
                className="border rounded-lg px-4 py-3"
              />

              <input
                type="email"
                placeholder="Email"
                value={candidateForm.email}
                onChange={(e) =>
                  setCandidateForm({
                    ...candidateForm,
                    email: e.target.value,
                  })
                }
                className="border rounded-lg px-4 py-3"
              />

              <input
                type="text"
                placeholder="Position"
                value={candidateForm.position}
                onChange={(e) =>
                  setCandidateForm({
                    ...candidateForm,
                    position: e.target.value,
                  })
                }
                className="border rounded-lg px-4 py-3"
              />

              <input
                type="text"
                placeholder="Department"
                value={candidateForm.department}
                onChange={(e) =>
                  setCandidateForm({
                    ...candidateForm,
                    department: e.target.value,
                  })
                }
                className="border rounded-lg px-4 py-3"
              />

              <select
                value={candidateForm.status}
                onChange={(e) =>
                  setCandidateForm({
                    ...candidateForm,
                    status: e.target.value,
                  })
                }
                className="border rounded-lg px-4 py-3"
              >
                <option>Applied</option>
                <option>Interview</option>
                <option>Selected</option>
                <option>Rejected</option>
              </select>

            </div>

            <div className="flex justify-end gap-3 mt-6">

              <button
                onClick={() => {
                  clearCandidateForm();
                  setShowCandidateModal(false);
                }}
                className="px-5 py-2 border rounded-lg"
              >
                Cancel
              </button>

              <button
                onClick={handleCandidateSubmit}
                className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-lg"
              >
                {editingCandidateId
                  ? "Update Candidate"
                  : "Add Candidate"}
              </button>

            </div>

          </div>
        </div>
      )}

    </div>
  );
};

export default Recruitment;

