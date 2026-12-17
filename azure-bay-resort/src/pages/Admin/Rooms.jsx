import Sidebar from "../../components/Admin/Sidebar";
import Topbar from "../../components/Admin/Topbar";
import RoomsTable from "../../components/Admin/RoomsTable";

const Rooms = () => {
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

        <RoomsTable />
      </div>
    </>
  );
};

export default Rooms;