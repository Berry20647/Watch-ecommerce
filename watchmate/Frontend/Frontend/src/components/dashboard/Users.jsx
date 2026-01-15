import { useEffect, useState } from "react";

const Users = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [newUser, setNewUser] = useState({
    username: "",
    email: "",
    phone: "",
    password: "",
    role: "user",
  });
  const [formError, setFormError] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [deleteUserId, setDeleteUserId] = useState(null);

  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await fetch("http://localhost:3000/api/users", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await response.json();

        if (Array.isArray(data)) {
          setUsers(data);
        } else {
          setError("Invalid response format.");
        }
      } catch (err) {
        setError("Failed to fetch users.");
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, [token]);

  const validateForm = () => {
    setFormError("");

    if (!newUser.username.trim()) {
      setFormError("Username is required.");
      return false;
    }
    if (!/^\S+@\S+\.\S+$/.test(newUser.email)) {
      setFormError("Invalid email format.");
      return false;
    }
    if (newUser.password.length < 6) {
      setFormError("Password must be at least 6 characters long.");
      return false;
    }
    return true;
  };

  const handleCreateUser = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    try {
      const response = await fetch("http://localhost:3000/api/users", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(newUser),
      });

      const data = await response.json();

      if (!response.ok) {
        setFormError(data.error || "Failed to create user");
        return;
      }

      setUsers((prev) => [...prev, data.user]);
      setNewUser({
        username: "",
        email: "",
        phone: "",
        password: "",
        role: "user",
      });
      setIsModalOpen(false);
    } catch (err) {
      setFormError("Something went wrong.");
    }
  };

  const handleDeleteUser = async () => {
    if (!deleteUserId) return;

    try {
      const response = await fetch(
        `http://localhost:3000/api/users/${deleteUserId}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (response.ok) {
        setUsers((prev) =>
          prev.filter((user) => user._id !== deleteUserId)
        );
      } else {
        setFormError("Failed to delete user");
      }
    } catch (err) {
      setFormError("Something went wrong.");
    } finally {
      setDeleteUserId(null);
    }
  };

  if (loading)
    return (
      <div className="text-center py-20 text-light-300">
        Loading...
      </div>
    );

  if (error)
    return (
      <div className="text-center py-20 text-accent">
        {error}
      </div>
    );

  return (
    <div className="glass p-6 rounded-2xl border border-dark-600/50 overflow-x-auto text-light-100">
      <h2 className="text-lg font-semibold mb-4 text-gradient">
        Manage Users
      </h2>

      <button
        className="bg-gold hover:bg-gold-dark text-dark-900 px-4 py-2 rounded-lg mb-4 font-semibold"
        onClick={() => setIsModalOpen(true)}
      >
        + Add User
      </button>

      {/* Add User Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/70 backdrop-blur-sm z-50">
          <div className="glass p-6 rounded-2xl border border-dark-600/50 w-96 text-light-100">
            <h3 className="text-lg font-semibold mb-4 text-gradient">
              Add New User
            </h3>

            {formError && (
              <p className="text-accent text-sm mb-2 text-center bg-accent/10 border border-accent/30 rounded-lg py-2 px-3">
                {formError}
              </p>
            )}

            <form onSubmit={handleCreateUser}>
              <input
                type="text"
                placeholder="Username"
                value={newUser.username}
                onChange={(e) =>
                  setNewUser({ ...newUser, username: e.target.value })
                }
                className="input-modern w-full mb-2"
              />

              <input
                type="email"
                placeholder="Email"
                value={newUser.email}
                onChange={(e) =>
                  setNewUser({ ...newUser, email: e.target.value })
                }
                className="input-modern w-full mb-2"
              />

              <input
                type="password"
                placeholder="Password"
                value={newUser.password}
                onChange={(e) =>
                  setNewUser({ ...newUser, password: e.target.value })
                }
                className="input-modern w-full mb-2"
              />

              <select
                value={newUser.role}
                onChange={(e) =>
                  setNewUser({ ...newUser, role: e.target.value })
                }
                className="input-modern w-full mb-4"
              >
                <option value="user">User</option>
                <option value="admin">Admin</option>
              </select>

              <div className="flex justify-between">
                <button
                  type="submit"
                  className="bg-gold hover:bg-gold-dark text-dark-900 px-4 py-2 rounded-lg font-semibold"
                >
                  Create
                </button>
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="border border-dark-600 text-light-200 hover:bg-dark-700 px-4 py-2 rounded-lg"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteUserId && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/70 backdrop-blur-sm z-50">
          <div className="glass p-6 rounded-2xl border border-dark-600/50 w-80 text-center text-light-100">
            <h3 className="text-lg font-semibold mb-4 text-gradient">
              Delete User?
            </h3>
            <p className="text-light-300 mb-4">
              This action cannot be undone.
            </p>

            <div className="flex justify-center gap-4">
              <button
                onClick={handleDeleteUser}
                className="border border-accent text-accent hover:bg-accent/10 px-4 py-2 rounded-lg"
              >
                Delete
              </button>
              <button
                onClick={() => setDeleteUserId(null)}
                className="border border-dark-600 text-light-200 hover:bg-dark-700 px-4 py-2 rounded-lg"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Users Table */}
      <table className="w-full border border-dark-600 min-w-max text-light-200">
        <thead>
          <tr className="bg-dark-800/50 text-left text-light-100">
            <th className="border border-dark-600 px-4 py-2">Username</th>
            <th className="border border-dark-600 px-4 py-2">Email</th>
            <th className="border border-dark-600 px-4 py-2">Role</th>
            <th className="border border-dark-600 px-4 py-2">Actions</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user) => (
            <tr
              key={user._id}
              className="border border-dark-600 hover:bg-dark-800/30"
            >
              <td className="border border-dark-600 px-4 py-2">
                {user.username}
              </td>
              <td className="border border-dark-600 px-4 py-2">
                {user.email}
              </td>
              <td className="border border-dark-600 px-4 py-2 capitalize">
                {user.role}
              </td>
              <td className="border border-dark-600 px-4 py-2">
                <button
                  onClick={() => setDeleteUserId(user._id)}
                  className="border border-accent text-accent hover:bg-accent/10 px-3 py-1 rounded"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Users;
