import "./ContactsTable.css";
import { useEffect, useState } from "react";
import axios from "axios";

import { formatPhoneNumberIntl } from "react-phone-number-input";

const ContactsTable = () => {

  const [contacts, setContacts] = useState([]);

  const [selectedMessage, setSelectedMessage] =
    useState(null);

  useEffect(() => {
    fetchContacts();
  }, []);

  // ===============================
  // GET ADMIN TOKEN
  // ===============================

  const getToken = () => {
    return localStorage.getItem("adminToken");
  };

  // ===============================
  // FETCH CONTACT MESSAGES
  // ===============================

  const fetchContacts = async () => {

    try {

      const token = getToken();

      const res = await axios.get(
        "http://localhost:5000/api/contact",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setContacts(res.data.contacts || []);

    } catch (error) {

      console.error(
        "Error fetching contact messages:",
        error
      );

    }

  };

  // ===============================
  // DELETE CONTACT
  // ===============================

  const deleteContact = async (id) => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this contact message?"
    );

    if (!confirmDelete) return;

    try {

      const token = getToken();

      await axios.delete(
        `http://localhost:5000/api/contact/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      // Close modal if deleted from modal

      setSelectedMessage(null);

      await fetchContacts();

    } catch (error) {

      console.error(
        "Error deleting contact message:",
        error
      );

      alert("Unable to delete contact message.");

    }

  };

  // ===============================
  // FORMAT INTERNATIONAL PHONE
  // ===============================

  const formatPhone = (phone, fallback = "—") => {

    if (!phone) return fallback;

    const phoneNumber = String(phone).trim();

    if (!phoneNumber) return fallback;

    // Format international phone numbers

    if (phoneNumber.startsWith("+")) {

      try {

        return (
          formatPhoneNumberIntl(phoneNumber) ||
          phoneNumber
        );

      } catch {

        return phoneNumber;

      }

    }

    // Preserve older phone numbers

    return phoneNumber;

  };

  // ===============================
  // FORMAT DATE
  // ===============================

  const formatDate = (date) => {

    if (!date) return "—";

    return new Date(date).toLocaleDateString(
      "en-IN",
      {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }
    );

  };

  return (

    <div className="contacts-table-container">

      {/* ===============================
          HEADER
      =============================== */}

      <div className="contacts-header">

        <div>

          <span className="contacts-label">
            CUSTOMER COMMUNICATION
          </span>

          <h2>Contact Messages</h2>

          <p>
            View and manage messages received from
            your guests.
          </p>

        </div>

        <div className="contacts-count">
          {contacts.length} Messages
        </div>

      </div>

      {/* ===============================
          EMPTY STATE
      =============================== */}

      {contacts.length === 0 ? (

        <div className="no-contacts">

          <h3>No Contact Messages</h3>

          <p>
            There are currently no messages from guests.
          </p>

        </div>

      ) : (

        <div className="contacts-table-wrapper">

          <table className="contacts-table">

            {/* ===============================
                TABLE HEADER
            =============================== */}

            <thead>

              <tr>

                <th>Guest</th>

                <th>Email</th>

                <th>Phone</th>

                <th>Subject</th>

                <th>Date</th>

                <th>Action</th>

              </tr>

            </thead>

            {/* ===============================
                TABLE BODY
            =============================== */}

            <tbody>

              {contacts.map((contact) => (

                <tr key={contact._id}>

                  {/* GUEST */}

                  <td>

                    <div className="contact-guest">

                      <div className="contact-avatar">

                        {contact.name
                          ? contact.name
                              .charAt(0)
                              .toUpperCase()
                          : "G"}

                      </div>

                      <strong>
                        {contact.name}
                      </strong>

                    </div>

                  </td>

                  {/* EMAIL */}

                  <td>

                    <span className="contact-email">
                      {contact.email}
                    </span>

                  </td>

                  {/* INTERNATIONAL PHONE NUMBER */}

                  <td>

                    <span className="contact-phone">

                      {formatPhone(contact.phone)}

                    </span>

                  </td>

                  {/* SUBJECT */}

                  <td>

                    <span className="contact-subject">

                      {contact.subject ||
                        "General Enquiry"}

                    </span>

                  </td>

                  {/* DATE */}

                  <td>

                    {formatDate(
                      contact.createdAt
                    )}

                  </td>

                  {/* ACTIONS */}

                  <td>

                    <div className="contact-actions">

                      <button

                        className="view-btn"

                        onClick={() =>
                          setSelectedMessage(contact)
                        }

                      >

                        View

                      </button>

                      <button

                        className="delete-btn"

                        onClick={() =>
                          deleteContact(
                            contact._id
                          )
                        }

                      >

                        Delete

                      </button>

                    </div>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      )}

      {/* ===============================
          MESSAGE MODAL
      =============================== */}

      {selectedMessage && (

        <div

          className="modal-overlay"

          onClick={() =>
            setSelectedMessage(null)
          }

        >

          <div

            className="message-modal"

            onClick={(e) =>
              e.stopPropagation()
            }

          >

            {/* CLOSE BUTTON */}

            <button

              className="modal-close"

              onClick={() =>
                setSelectedMessage(null)
              }

            >

              ×

            </button>

            <span className="modal-label">
              GUEST MESSAGE
            </span>

            <h3>Message Details</h3>

            {/* ===============================
                GUEST DETAILS
            =============================== */}

            <div className="message-details">

              {/* NAME */}

              <div className="detail-item">

                <span>Name</span>

                <strong>
                  {selectedMessage.name}
                </strong>

              </div>

              {/* EMAIL */}

              <div className="detail-item">

                <span>Email</span>

                <strong>
                  {selectedMessage.email}
                </strong>

              </div>

              {/* INTERNATIONAL PHONE NUMBER */}

              <div className="detail-item">

                <span>Phone</span>

                <strong className="contact-modal-phone">

                  {formatPhone(
                    selectedMessage.phone,
                    "Not provided"
                  )}

                </strong>

              </div>

              {/* SUBJECT */}

              <div className="detail-item">

                <span>Subject</span>

                <strong>

                  {selectedMessage.subject ||
                    "General Enquiry"}

                </strong>

              </div>

              {/* DATE */}

              <div className="detail-item">

                <span>Date</span>

                <strong>

                  {formatDate(
                    selectedMessage.createdAt
                  )}

                </strong>

              </div>

            </div>

            {/* ===============================
                MESSAGE CONTENT
            =============================== */}

            <div className="message-section">

              <span>Message</span>

              <div className="message-box">

                {selectedMessage.message}

              </div>

            </div>

            {/* ===============================
                MODAL FOOTER
            =============================== */}

            <div className="modal-footer">

              <button

                className="modal-delete-btn"

                onClick={() =>
                  deleteContact(
                    selectedMessage._id
                  )
                }

              >

                Delete Message

              </button>

              <button

                className="modal-done-btn"

                onClick={() =>
                  setSelectedMessage(null)
                }

              >

                Done

              </button>

            </div>

          </div>

        </div>

      )}

    </div>

  );

};

export default ContactsTable;