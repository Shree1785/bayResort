import Sidebar from "../../components/Admin/Sidebar";
import Topbar from "../../components/Admin/Topbar";
import DashboardCards from "../../components/Admin/DashboardCards";
import RecentBookings from "../../components/Admin/RecentBookings";

const AdminDashboard = () => {
  return (
    <>
      <div
        style={{
          marginLeft: "260px",
          padding: "40px",
          background: "#f5f7fb",
          minHeight: "100vh",
        }}
      >
        <Topbar />

        <DashboardCards />

        <RecentBookings />

      </div>
    </>
  );
};

export default AdminDashboard;