import { useState } from "react";

const Settings = () => {
  const [profile, setProfile] = useState({
    name: "Admin",
    email: "admin@hrms.com",
  });

  return (
    <div className="space-y-6">

      <div>
        <h1 className="text-2xl font-bold">Settings</h1>
        <p className="text-slate-500">System configuration</p>
      </div>

      <div className="bg-white p-4 border rounded-lg space-y-3">

        <input
          className="w-full p-2 border rounded"
          value={profile.name}
          onChange={(e) =>
            setProfile({ ...profile, name: e.target.value })
          }
        />

        <input
          className="w-full p-2 border rounded"
          value={profile.email}
          onChange={(e) =>
            setProfile({ ...profile, email: e.target.value })
          }
        />

        <button className="bg-blue-500 text-white px-4 py-2 rounded">
          Save Changes
        </button>

      </div>

    </div>
  );
};

export default Settings;