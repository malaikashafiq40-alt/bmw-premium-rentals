import { useNavigate } from "react-router-dom";

import { useEffect, useState } from "react";

function AdminDashboard({ onLogout }) {
  const navigate = useNavigate();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function updateBookingStatus(bookingId, newStatus) {
    try {
      const response = await fetch(
        `http://localhost:5000/api/admin/bookings/${bookingId}/status`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify({ status: newStatus }),
        },
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to update booking.");
      }

      setBookings((currentBookings) =>
        currentBookings.map((booking) =>
          booking._id === bookingId
            ? { ...booking, status: newStatus }
            : booking,
        ),
      );
    } catch (err) {
      setError(err.message);
    }
  }

  useEffect(() => {
    async function fetchBookings() {
      try {
        const response = await fetch(
          "http://localhost:5000/api/admin/bookings",
          {
            credentials: "include",
          },
        );

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.message || "Unable to load bookings.");
        }

        setBookings(data.bookings);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    fetchBookings();
  }, []);

  const pendingBookings = bookings.filter(
    (booking) => booking.status === "Pending",
  );

  const confirmedBookings = bookings.filter(
    (booking) => booking.status === "Confirmed",
  );

  const cancelledBookings = bookings.filter(
    (booking) => booking.status === "Cancelled",
  );

  async function handleLogout() {
    await fetch("http://localhost:5000/api/admin/logout", {
      method: "POST",
      credentials: "include",
    });

    onLogout();
    navigate("/admin");
  }

  return (
    <section className="admin-dashboard">
      <div className="section-heading">
        <p className="subtitle">ADMIN PANEL</p>
        <h2>
          Booking <span>Dashboard.</span>
        </h2>
        <p>Manage your BMW rental booking requests.</p>
        <button className="admin-logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>

      {loading ? (
        <p>Loading bookings...</p>
      ) : error ? (
        <p>{error}</p>
      ) : (
        <>
          <div className="admin-summary">
            <div className="admin-card">
              <h3>{bookings.length}</h3>
              <p>Total Bookings</p>
            </div>

            <div className="admin-card">
              <h3>{pendingBookings.length}</h3>
              <p>Pending Bookings</p>
            </div>

            <div className="admin-card">
              <h3>{confirmedBookings.length}</h3>
              <p>Confirmed Bookings</p>
            </div>

            <div className="admin-card">
              <h3>{cancelledBookings.length}</h3>
              <p>Cancelled Bookings</p>
            </div>
          </div>

          <div className="admin-bookings">
            <h3>Recent Booking Requests</h3>

            {bookings.length === 0 ? (
              <p>No bookings available yet.</p>
            ) : (
              bookings.map((booking) => (
                <div key={booking._id} className="admin-card">
                  <h4>{booking.name}</h4>
                  <p>Email: {booking.email}</p>
                  <p>Phone: {booking.phone}</p>
                  <p>Car: {booking.car}</p>

                  <p>
                    Status: <strong>{booking.status}</strong>
                  </p>

                  <div className="booking-actions">
                    {booking.status === "Pending" && (
                      <>
                        <button
                          onClick={() =>
                            updateBookingStatus(booking._id, "Confirmed")
                          }
                        >
                          Confirm Booking
                        </button>

                        <button
                          onClick={() =>
                            updateBookingStatus(booking._id, "Cancelled")
                          }
                        >
                          Cancel Booking
                        </button>
                      </>
                    )}
                  </div>

                  <p>
                    Estimated Total: PKR{" "}
                    {booking.estimatedTotal?.toLocaleString()}
                  </p>
                </div>
              ))
            )}
          </div>
        </>
      )}
    </section>
  );
}

export default AdminDashboard;
