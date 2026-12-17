import "./Topbar.css";

const Topbar = () => {
  const admin = JSON.parse(localStorage.getItem("adminInfo"));

  return (
    <div className="topbar">

      <div>
        <h2>Dashboard</h2>
        <p>Welcome back, {admin?.name} 👋</p>
      </div>

      <div className="admin-profile">
        <div className="profile-circle">
          {admin?.name?.charAt(0).toUpperCase()}
        </div>
      </div>

    </div>
  );
};

export default Topbar;