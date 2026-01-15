import React, { useState, useEffect } from "react";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const Contacts = () => {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deleteContactId, setDeleteContactId] = useState(null);

  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchContacts = async () => {
      try {
        const response = await fetch("http://localhost:3000/api/contact", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await response.json();

        if (Array.isArray(data)) {
          setContacts(data);
        } else {
          setError("Invalid response format.");
        }
      } catch (err) {
        setError("Failed to fetch contacts.");
      } finally {
        setLoading(false);
      }
    };

    fetchContacts();
  }, [token]);

  const handleDeleteContact = async () => {
    try {
      const response = await fetch(
        `http://localhost:3000/api/contact/${deleteContactId}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.ok) {
        setContacts((prev) =>
          prev.filter((c) => c._id !== deleteContactId)
        );
        toast.success("Contact deleted successfully");
      } else {
        toast.error("Failed to delete contact");
      }
    } catch (err) {
      toast.error("Something went wrong");
    } finally {
      setDeleteContactId(null);
    }
  };

  if (loading)
    return (
      <div className="py-20 text-center text-light-300">
        Loading...
      </div>
    );

  if (error)
    return (
      <div className="py-20 text-center text-accent">
        {error}
      </div>
    );

  return (
    <div className="glass p-6 rounded-2xl border border-dark-600/50 overflow-x-auto text-light-100">
      <h2 className="text-lg font-semibold mb-4 text-gradient">
        Contact Requests
      </h2>

      <table className="w-full border border-dark-600 min-w-max text-light-200">
        <thead>
          <tr className="bg-dark-800/50 text-left text-light-100">
            <th className="border border-dark-600 px-4 py-2">Name</th>
            <th className="border border-dark-600 px-4 py-2">Email</th>
            <th className="border border-dark-600 px-4 py-2">Phone</th>
            <th className="border border-dark-600 px-4 py-2">Message</th>
            <th className="border border-dark-600 px-4 py-2">Actions</th>
          </tr>
        </thead>

        <tbody>
          {contacts.length > 0 ? (
            contacts.map((contact) => (
              <tr
                key={contact._id}
                className="border border-dark-600 hover:bg-dark-800/30"
              >
                <td className="border border-dark-600 px-4 py-2">
                  {contact.name}
                </td>
                <td className="border border-dark-600 px-4 py-2">
                  {contact.email}
                </td>
                <td className="border border-dark-600 px-4 py-2">
                  {contact.phone}
                </td>
                <td className="border border-dark-600 px-4 py-2 max-w-xs truncate">
                  {contact.message}
                </td>
                <td className="border border-dark-600 px-4 py-2">
                  <button
                    onClick={() => setDeleteContactId(contact._id)}
                    className="border border-accent text-accent hover:bg-accent/10 px-3 py-1 rounded"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan="5"
                className="border border-dark-600 px-4 py-6 text-center text-light-300"
              >
                No contacts found
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {/* Delete Confirmation Modal */}
      {deleteContactId && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="glass p-6 rounded-2xl border border-dark-600/50 w-96 text-light-100">
            <h3 className="text-lg font-semibold mb-4 text-gradient">
              Delete this contact?
            </h3>

            <div className="flex justify-end gap-3">
              <button
                onClick={() => setDeleteContactId(null)}
                className="px-4 py-1 rounded-lg border border-dark-600 text-light-200 hover:bg-dark-700"
              >
                Cancel
              </button>
              <button
                onClick={handleDeleteContact}
                className="px-4 py-1 rounded-lg border border-accent text-accent hover:bg-accent/10"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Contacts;
