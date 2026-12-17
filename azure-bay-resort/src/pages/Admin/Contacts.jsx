import Sidebar from "../../components/Admin/Sidebar";
import Topbar from "../../components/Admin/Topbar";
import ContactsTable from "../../components/Admin/ContactsTable";

const Contacts = () => {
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

        <ContactsTable />
      </div>
    </>
  );
};

export default Contacts;