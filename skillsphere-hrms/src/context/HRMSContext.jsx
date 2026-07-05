import { createContext, useContext, useState } from "react";

import { employees as employeeData } from "../data/employees";
import { departments as departmentData } from "../data/departments";
import { attendance as attendanceData } from "../data/attendance";
import { leaves as leaveData } from "../data/leaves";

const HRMSContext = createContext();

export const HRMSProvider = ({ children }) => {
  const [employees, setEmployees] = useState(employeeData);
  const [departments, setDepartments] = useState(departmentData);
  const [attendance, setAttendance] = useState(attendanceData);
  const [leaves, setLeaves] = useState(leaveData);

  return (
    <HRMSContext.Provider
      value={{
        employees,
        setEmployees,
        departments,
        setDepartments,
        attendance,
        setAttendance,
        leaves,
        setLeaves,
      }}
    >
      {children}
    </HRMSContext.Provider>
  );
};

export const useHRMS = () => useContext(HRMSContext);