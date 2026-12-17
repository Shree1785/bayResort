import Sidebar from "../../components/Admin/Sidebar";
import Topbar from "../../components/Admin/Topbar";
import BookingsTable from "../../components/Admin/BookingsTable";

const Bookings = () => {
  return (
    <>
      <Sidebar />

      <div
        style={{
          marginLeft: "260px",
          padding: "40px",
          background: "#f5f7fb",
          minHeight: "100vh",
        }}
      >
        <Topbar />

        <BookingsTable />
      </div>
    </>
  );
};

export default Bookings;