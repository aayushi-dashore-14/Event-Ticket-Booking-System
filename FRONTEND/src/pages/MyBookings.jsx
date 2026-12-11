
import { useEffect, useState } from "react";
import { bookingAPI } from "../services/api";

// Format booking date for display
const formatDate = (dateValue) => {
  if (!dateValue) return "Date unavailable";

  const date = new Date(dateValue);

  if (Number.isNaN(date.getTime())) return "Date unavailable";

  return date.toLocaleString("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  });
};

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cancellingId, setCancellingId] = useState(null);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  // Fetch bookings belonging to the logged-in user
  const loadBookings = async () => {
    setLoading(true);
    setError("");

    try {
      const data = await bookingAPI.getMyBookings();
      setBookings(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message || "Unable to load your bookings.");
    } finally {
      setLoading(false);
    }
  };

  // Load the user's bookings when the page opens
  useEffect(() => {
    loadBookings();
  }, []);

  // Cancel a booking and refresh the booking list
  const handleCancel = async (bookingId) => {
    const confirmed = window.confirm(
      "Are you sure you want to cancel this booking?"
    );

    if (!confirmed) return;

    setCancellingId(bookingId);
    setError("");
    setMessage("");

    try {
      await bookingAPI.cancel(bookingId);
      setMessage("Your booking has been cancelled successfully.");

      // Refresh the list to show the updated booking status
      await loadBookings();
    } catch (err) {
      setError(err.message || "Unable to cancel this booking.");
    } finally {
      setCancellingId(null);
    }
  };

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-12">
      <div className="mx-auto max-w-6xl">

        {/* Page heading */}
        <div className="mb-9">
          <p className="text-sm font-bold uppercase tracking-widest text-violet-600">
            Your event journey
          </p>

          <h1 className="mt-2 text-3xl font-extrabold text-slate-900 sm:text-4xl">
            My Bookings
          </h1>

          <p className="mt-3 text-slate-500">
            View your tickets and manage your event reservations.
          </p>
        </div>

        {/* Booking status messages */}
        {message && (
          <div
            role="status"
            className="mb-6 rounded-xl border border-green-200 bg-green-50 px-5 py-4 text-sm font-semibold text-green-700"
          >
            ✓ {message}
          </div>
        )}

        {error && (
          <div
            role="alert"
            className="mb-6 rounded-xl border border-red-200 bg-red-50 px-5 py-4 text-sm font-semibold text-red-700"
          >
            {error}
          </div>
        )}

        {/* Loading state */}
        {loading ? (
          <div className="grid gap-5">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="h-48 animate-pulse rounded-2xl bg-slate-200"
              />
            ))}
          </div>
        ) : bookings.length > 0 ? (
          <div className="grid gap-5">
            {bookings.map((booking) => {
              const isCancelled =
                booking.status?.toLowerCase() === "cancelled";

              return (
                <article
                  key={booking.id}
                  className="overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition hover:shadow-md"
                >
                  <div className="flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between">

                    {/* Booking information */}
                    <div className="flex gap-4">
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-violet-100 text-2xl">
                        🎟️
                      </div>

                      <div>
                        <h2 className="text-lg font-extrabold text-slate-900">
                          {booking.event_name ||
                            booking.event?.name ||
                            `Event #${booking.event_id}`}
                        </h2>

                        <p className="mt-1 text-sm text-slate-500">
                          Booking ID: #{booking.id}
                        </p>

                        <p className="mt-2 text-sm text-slate-600">
                          Tickets:{" "}
                          <span className="font-bold text-slate-800">
                            {booking.ticket_count}
                          </span>
                        </p>

                        <p className="mt-1 text-sm text-slate-600">
                          Booked on: {formatDate(booking.booking_date)}
                        </p>
                      </div>
                    </div>

                    {/* Price and booking status */}
                    <div className="flex flex-col gap-3 sm:items-end">
                      <p className="text-xl font-extrabold text-slate-900">
                        ₹{Number(booking.total_price || 0).toFixed(2)}
                      </p>

                      <span
                        className={`w-fit rounded-full px-4 py-1.5 text-xs font-bold uppercase ${
                          isCancelled
                            ? "bg-red-100 text-red-700"
                            : "bg-green-100 text-green-700"
                        }`}
                      >
                        {booking.status || "Confirmed"}
                      </span>

                      {/* Cancel only bookings that are not already cancelled */}
                      {!isCancelled && (
                        <button
                          type="button"
                          disabled={cancellingId === booking.id}
                          onClick={() => handleCancel(booking.id)}
                          className="rounded-full border border-red-200 px-5 py-2 text-sm font-bold text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                          {cancellingId === booking.id
                            ? "Cancelling..."
                            : "Cancel Booking"}
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          // Display an empty state when the user has no bookings
          <div className="rounded-3xl border border-dashed border-violet-200 bg-white px-6 py-16 text-center">
            <div className="text-5xl">🎫</div>

            <h2 className="mt-5 text-xl font-extrabold text-slate-800">
              No bookings yet
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              You haven't booked any event tickets yet.
            </p>
          </div>
        )}
      </div>
    </main>
  );
};

export default MyBookings;
