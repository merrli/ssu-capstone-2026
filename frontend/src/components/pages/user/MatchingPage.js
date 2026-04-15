import React, { useEffect, useState } from "react";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import getUserInfo from "../../../utilities/decodeJwt";

const API_BASE = process.env.REACT_APP_API_URL || "http://localhost:3000";

export default function MatchingPage() {
  const [users, setUsers] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchUsers() {
      try {
        const response = await fetch(`${API_BASE}/api/users/getAll`);
        if (!response.ok) {
          throw new Error(`Failed to load users: ${response.statusText}`);
        }

        const data = await response.json();
        const currentUser = getUserInfo();
        const filtered = Array.isArray(data)
          ? data.filter((user) => user.id !== currentUser?.id)
          : [];

        setUsers(filtered);
      } catch (fetchError) {
        setError(fetchError.message || "Unable to load users.");
      } finally {
        setLoading(false);
      }
    }

    fetchUsers();
  }, []);

  const currentUser = users[currentIndex];

  const handleNextUser = () => {
    if (users.length === 0) return;
    setCurrentIndex((prevIndex) => (prevIndex + 1) % users.length);
  };

  const handleMessageUser = () => {
    if (!currentUser?.email) return;
    window.location.href = `mailto:${currentUser.email}?subject=Roommeet%20Chat`;
  };

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-8">
      <div className="mx-auto max-w-3xl rounded-3xl bg-white p-6 shadow-xl">
        <h1 className="mb-4 text-3xl font-semibold text-slate-900">Match with other users</h1>
        {loading ? (
          <p className="text-slate-600">Loading users...</p>
        ) : error ? (
          <p className="text-red-600">{error}</p>
        ) : users.length === 0 ? (
          <p className="text-slate-600">No other users found right now.</p>
        ) : (
          <>
            <div className="mb-4 text-sm text-slate-500">
              Showing {currentIndex + 1} of {users.length}
            </div>
            <Card className="border border-slate-200 shadow-sm">
              <Card.Body>
                <Card.Title className="text-2xl font-semibold text-slate-900">
                  {currentUser.first_name} {currentUser.last_name}
                </Card.Title>
                <Card.Subtitle className="mb-3 text-slate-600">
                  @{currentUser.username}
                </Card.Subtitle>
                <div className="mb-4 space-y-2 text-sm text-slate-700">
                  <p>
                    <strong>Gender:</strong> {currentUser.gender || "Not specified"}
                  </p>
                  <p>
                    <strong>Year:</strong> {currentUser.school_year || "Not specified"}
                  </p>
                  <p>
                    <strong>Room ID:</strong> {currentUser.room_id ?? "Not assigned"}
                  </p>
                </div>
                <div className="mb-5 rounded-2xl bg-slate-100 p-4 text-slate-700">
                  <h2 className="mb-2 text-lg font-semibold text-slate-900">About</h2>
                  <p>{currentUser.bio || "No bio provided."}</p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <Button variant="primary" onClick={handleNextUser}>
                    Next user
                  </Button>
                  <Button variant="outline-primary" onClick={handleMessageUser}>
                    Message
                  </Button>
                </div>
              </Card.Body>
            </Card>
          </>
        )}
      </div>
    </div>
  );
}
