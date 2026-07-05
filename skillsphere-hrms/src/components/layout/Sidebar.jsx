// import { NavLink } from "react-router-dom";
// import { sidebarMenu } from "../../data/sidebarMenu";

// const Sidebar = () => {
//   return (
//     <div className="w-64 min-h-screen bg-white border-r border-slate-200 p-4">
//       {/* Logo */}
//       <div className="text-2xl font-bold text-blue-600 mb-6">
//         SkillSphere
//       </div>

//       {/* Menu */}
//       <nav className="space-y-2">
//         {sidebarMenu.map((item) => {
//           const Icon = item.icon;

//           return (
//             <NavLink
//               key={item.path}
//               to={item.path}
//               className={({ isActive }) =>
//                 `flex items-center gap-3 px-4 py-2 rounded-lg transition-all duration-200 ${
//                   isActive
//                     ? "bg-blue-500 text-white"
//                     : "text-slate-600 hover:bg-slate-100"
//                 }`
//               }
//             >
//               <Icon size={18} />
//               <span className="text-sm font-medium">{item.title}</span>
//             </NavLink>
//           );
//         })}
//       </nav>
//     </div>
//   );
// };

// export default Sidebar;

import { NavLink } from "react-router-dom";
import { sidebarMenu } from "../../data/sidebarMenu";

const Sidebar = () => {
  return (
    <div className="w-64 min-h-screen bg-white border-r border-slate-200 p-4 flex flex-col">

      {/* Logo */}
      <div className="text-2xl font-bold text-blue-600 mb-6">
        SkillSphere HRMS
      </div>

      {/* Menu */}
      <nav className="flex-1 space-y-2 overflow-y-auto">

        {sidebarMenu.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-2 rounded-lg transition-all duration-200 border-l-4 ${
                  isActive
                    ? "bg-blue-50 text-blue-600 border-blue-600"
                    : "text-slate-600 border-transparent hover:bg-slate-100"
                }`
              }
            >

              {Icon && (
                <Icon size={18} className="shrink-0" />
              )}

              <span className="text-sm font-medium">
                {item.title}
              </span>

            </NavLink>
          );
        })}

      </nav>

    </div>
  );
};

export default Sidebar;