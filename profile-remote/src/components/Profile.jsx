import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import Reusable from "host/Reusable"

function Profile() {
 
  const userId = useSelector((state) => state.auth.user?.id);

  const [user, setUser] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
  });

  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(false);
  const [error, setError] = useState("");

  

  useEffect(() => {
    if (!userId) {
      setError("User ID not found. Please login again.");
      setLoading(false);
      return;
    }

    const fetchUser = async () => {
      try {
        const response = await fetch(`http://localhost:4000/users/${userId}`);

        if (!response.ok) {
          throw new Error("Failed to fetch user");
        }

        const data = await response.json();

        setUser(data);

        setFormData({
          name: data.name || "",
          email: data.email || "",
        });
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchUser()
  }, [userId])

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(`http://localhost:4000/users/${userId}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        throw new Error("Failed to update profile");
      }

      const updatedUser = await response.json();

      setUser(updatedUser);
      setFormData({
        name: updatedUser.name || "",
        email: updatedUser.email || "",
      });

      setEditing(false);
      alert("Profile updated successfully!");
    } catch (err) {
      setError(err.message);
    }
  };

  if (loading) {
    return <h2>Loading profile...</h2>;
  }

  if (error) {
    return <p>{error}</p>
  }

  if (!user) {
    return <p>User not found.</p>
  }

  return (
    <div style={styles.container}>
      <h1>My Profile</h1>

      {!editing ? (
        <div style={styles.card}>
          <h2>{user.name}</h2>

          <p>
            <strong>Email:</strong> {user.email}
          </p>

          <button
            style={styles.button}
            onClick={() => setEditing(true)}
          >
            Edit Profile
          </button>
          <Reusable />
        </div>
      ) : (
        <form onSubmit={handleSubmit} style={styles.card}>
          <h2>Edit Profile</h2>

          <label>Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            style={styles.input}
          />

          <label>Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            style={styles.input}
          />

          <button type="submit" style={styles.button}>
            Save Changes
          </button>

          <button
            type="button"
            onClick={() => {
              setFormData({
                name: user.name || "",
                email: user.email || "",
              });
              setEditing(false);
            }}
            style={styles.cancelButton}
          >
            Cancel
          </button>
        </form>
      )}
    </div>
  );
}

const styles = {
  container: {
    padding: "30px",
    maxWidth: "500px",
    margin: "auto",
  },

  card: {
    padding: "25px",
    border: "1px solid #ddd",
    borderRadius: "10px",
    display: "flex",
    flexDirection: "column",
    gap: "12px",
  },

  input: {
    padding: "10px",
    border: "1px solid #ccc",
    borderRadius: "5px",
  },

  button: {
    padding: "10px",
    background: "#2563eb",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },

  cancelButton: {
    padding: "10px",
    background: "#ddd",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
};

export default Profile;