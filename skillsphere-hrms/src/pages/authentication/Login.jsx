// // import { useState } from "react";
// // import { useNavigate } from "react-router-dom";

// // const Login = () => {
// //   const [email, setEmail] = useState("");
// //   const [password, setPassword] = useState("");

// //   const navigate = useNavigate();

// //   const handleLogin = () => {
// //     if (email === "admin@hrms.com" && password === "admin") {
// //       localStorage.setItem("auth", "true");
// //       navigate("/");
// //     } else {
// //       alert("Invalid credentials");
// //     }
// //   };

// //   return (
// //     <div className="flex min-h-screen items-center justify-center bg-slate-100">

// //       <div className="bg-white p-8 rounded-xl shadow-lg w-96 space-y-4">

// //         <h1 className="text-2xl font-bold text-center text-blue-600">
// //           SkillSphere Login
// //         </h1>

// //         <input
// //           className="w-full p-2 border rounded"
// //           placeholder="Email"
// //           value={email}
// //           onChange={(e) => setEmail(e.target.value)}
// //         />

// //         <input
// //           type="password"
// //           className="w-full p-2 border rounded"
// //           placeholder="Password"
// //           value={password}
// //           onChange={(e) => setPassword(e.target.value)}
// //         />

// //         <button
// //           onClick={handleLogin}
// //           className="w-full bg-blue-500 text-white py-2 rounded"
// //         >
// //           Login
// //         </button>

// //       </div>
// //     </div>
// //   );
// // };
// // export default Login;


// import { useState } from "react";
// import "./login.css"; // Import the CSS file for styling

// export default function Login() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   const handleLogin = (e) => {
//     e.preventDefault();

//     // temporary login logic (mock)
//     if (email && password) {
//       alert("Login Successful (Mock)");
//     } else {
//       alert("Please enter email and password");
//     }
//   };

//   return (
//     <div className="login-container">
//       <div className="login-card">
//         <h1 className="title">SkillSphere</h1>
//         <p className="subtitle">Enterprise Employee Management System</p>

//         <form onSubmit={handleLogin} className="login-form">
//           <label>Email</label>
//           <input
//             type="email"
//             placeholder="Enter your email"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//           />

//           <label>Password</label>
//           <input
//             type="password"
//             placeholder="Enter your password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//           />

//           <button type="submit">Login</button>
//         </form>

//         <div className="footer-text">
//           © 2026 SkillSphere HRMS
//         </div>
//       </div>
//     </div>
//   );
// }
// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import "./login.css";

// export default function Login() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");

//   const navigate = useNavigate();

//   const handleLogin = (e) => {
//     e.preventDefault();

//     if (email === "admin@hrms.com" && password === "admin") {
//       localStorage.setItem("auth", "true");
//       navigate("/dashboard");
//     } else {
//       alert("Invalid credentials");
//     }
//   };

//   return (
//     <div className="login-container">
//       <div className="login-card">
//         <h1 className="title">SkillSphere</h1>
//         <p className="subtitle">Enterprise HRMS</p>

//         <form onSubmit={handleLogin} className="login-form">
//           <input
//             placeholder="Email"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//           />

//           <input
//             type="password"
//             placeholder="Password"
//             value={password}
//             onChange={(e) => setPassword(e.target.value)}
//           />

//           <button type="submit">Login</button>
//         </form>
//       </div>
//     </div>
//   );
// }


import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./login.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    if (email === "admin@hrms.com" && password === "admin") {
      // localStorage.setItem("auth", "true");
      sessionStorage.setItem("auth", "true");

      // IMPORTANT: go to MAIN route, not /dashboard
      // navigate("/");
      navigate("/dashboard", { replace: true });
    } else {
      alert("Invalid credentials");
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h1 className="title">SkillSphere</h1>
        <p className="subtitle">Enterprise Employee Management System</p>

        <form onSubmit={handleLogin} className="login-form">
          <label>Email</label>
          <input
            type="email"
            placeholder="Enter email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <label>Password</label>
          <input
            type="password"
            placeholder="Enter password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button type="submit">Login</button>
        </form>

        <div className="footer-text">
          © 2026 SkillSphere HRMS
        </div>
      </div>
    </div>
  );
}