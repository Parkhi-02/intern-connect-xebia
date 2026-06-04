import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { LayoutDashboard, User, FileUp, Sparkles, Bookmark, Briefcase, LogOut } from "lucide-react";
import logo from "../assets/logo.svg";
import "../styles/dashboard.css";

const links = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/dashboard/profile", label: "Profile", icon: User },
  { to: "/dashboard/profile", label: "Resume Upload", icon: FileUp },
  { to: "/dashboard", label: "Recommended", icon: Sparkles },
  { to: "/dashboard/saved", label: "Saved", icon: Bookmark },
  { to: "/dashboard/applied", label: "Applied", icon: Briefcase },
];

export default function DashboardLayout() {
  const nav = useNavigate();
  return (
    <div className="dash-wrap">
      <aside className="sidebar">
        <NavLink to="/" className="brand">
          <img src={logo} alt="" /> InternConnect
        </NavLink>
        {links.map((l, i) => (
          <NavLink key={i} to={l.to} end={l.end} className={({isActive}) => "side-link" + (isActive ? " active" : "")}>
            <l.icon size={18} /> {l.label}
          </NavLink>
        ))}
        <div className="side-foot">
          <button className="side-link" onClick={() => nav("/login")} style={{width:"100%"}}>
            <LogOut size={18} /> Logout
          </button>
        </div>
      </aside>
      <div className="dash-main">
        <Outlet />
      </div>
    </div>
  );
}
