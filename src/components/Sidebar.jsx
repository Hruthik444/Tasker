import {
  LayoutDashboard,
  ListTodo,
  CalendarDays,
  ClipboardCheck,
  Bell,
  User,
  Settings,
  LogOut
} from "lucide-react";

const menuItems = [
  {
    title: "Dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "Tasks",
    icon: ListTodo,
  },
  {
    title: "Calender",
    icon: CalendarDays,
  },
  {
    title: "Completed",
    icon: ClipboardCheck,
  },
  {
    title: "Profile",
    icon: User,
  },
];

function Sidebar() {
  return (
    <div className="w-72 h-screen bg-white flex flex-col justify-between shadow-md rounded-3xl">

      {/* Top */}
      <div>

        {/* Logo */}

        <div className="p-8">
          <h1 className="text-3xl font-bold text-blue-600">
            Task<span className="text-black">er</span>
          </h1>
        </div>

        {/* Menu */}

        <div className="px-5 space-y-3">

          {menuItems.map((item, index) => {
            const Icon = item.icon;

            return (
              <button
                key={index}
                className= "w-full flex items-center gap-4 px-5 py-4 rounded-xl transition-all duration-200 text-gray-600 hover:bg-blue-500 hover:text-white"
              >
                <Icon size={22} />
                <span className="font-medium">{item.title}</span>
              </button>
            );
          })}

        </div>

      </div>

      {/* Bottom */}

      <div className="p-5 space-y-3">

        <button className="w-full flex items-center gap-4 px-5 py-4 rounded-xl text-gray-600 hover:bg-gray-100">
          <Settings size={22}/>
          Settings
        </button>

        <button className="w-full flex items-center gap-4 px-5 py-4 rounded-xl text-red-500 hover:bg-red-50">
          <LogOut size={22}/>
          Logout
        </button>

      </div>

    </div>
  );
}

export default Sidebar;