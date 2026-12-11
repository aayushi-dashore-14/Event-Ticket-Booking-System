
import { useEffect, useState } from "react";
import { eventAPI } from "../services/api";

// Default values for the event form
const initialForm = {
  event_code: "",
  name: "",
  venue: "",
  category: "",
  date_time: "",
  price: "",
  seats_available: "",
};

// Convert a date into the format required by datetime-local
const formatDateForInput = (dateValue) => {
  if (!dateValue) return "";

  const date = new Date(dateValue);

  if (Number.isNaN(date.getTime())) return "";

  const offset = date.getTimezoneOffset() * 60000;

  return new Date(date.getTime() - offset)
    .toISOString()
    .slice(0, 16);
};

const AdminDashboard = () => {
  const [events, setEvents] = useState([]);
  const [form, setForm] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [seatInputs, setSeatInputs] = useState({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  // Fetch all events for the admin dashboard
  const loadEvents = async () => {
    setLoading(true);
    setError("");

    try {
      const data = await eventAPI.getAll();
      setEvents(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message || "Unable to load events.");
    } finally {
      setLoading(false);
    }
  };

  // Load events when the admin page opens
  useEffect(() => {
    loadEvents();
  }, []);

  // Update form fields when the admin enters information
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  // Clear the form and exit edit mode
  const resetForm = () => {
    setForm(initialForm);
    setEditingId(null);
  };

  // Create a new event or update an existing event
  const handleSubmit = async (e) => {
    e.preventDefault();

    setSaving(true);
    setError("");
    setMessage("");

    const eventData = {
      event_code: form.event_code.trim(),
      name: form.name.trim(),
      venue: form.venue.trim(),
      category: form.category.trim(),
      date_time: new Date(form.date_time).toISOString(),
      price: Number(form.price),
      seats_available: Number(form.seats_available),
    };

    try {
      if (editingId) {
        await eventAPI.update(editingId, eventData);
        setMessage("Event updated successfully.");
      } else {
        await eventAPI.create(eventData);
        setMessage("New event created successfully.");
      }

      resetForm();
      await loadEvents();
    } catch (err) {
      setError(err.message || "Unable to save event.");
    } finally {
      setSaving(false);
    }
  };

  // Load an event's details into the form for editing
  const handleEdit = (event) => {
    setEditingId(event.id);

    setForm({
      event_code: event.event_code || "",
      name: event.name || "",
      venue: event.venue || "",
      category: event.category || "",
      date_time: formatDateForInput(event.date_time),
      price: String(event.price ?? ""),
      seats_available: String(event.seats_available ?? ""),
    });

    setError("");
    setMessage("");

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Delete an event after confirmation
  const handleDelete = async (eventId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this event?"
    );

    if (!confirmed) return;

    setError("");
    setMessage("");

    try {
      await eventAPI.delete(eventId);
      setMessage("Event deleted successfully.");

      if (editingId === eventId) {
        resetForm();
      }

      await loadEvents();
    } catch (err) {
      setError(err.message || "Unable to delete event.");
    }
  };

  // Add extra seats to an existing event
  const handleAddSeats = async (eventId) => {
    const seats = Number(seatInputs[eventId]);

    if (!Number.isInteger(seats) || seats < 1) {
      setError("Please enter a valid number of seats.");
      return;
    }

    setError("");
    setMessage("");

    try {
      await eventAPI.addSeats(eventId, seats);

      setMessage("Additional seats added successfully.");

      setSeatInputs((previous) => ({
        ...previous,
        [eventId]: "",
      }));

      await loadEvents();
    } catch (err) {
      setError(err.message || "Unable to add seats.");
    }
  };

  return (
    <main className="min-h-screen bg-slate-50 px-6 py-12">
      <div className="mx-auto max-w-7xl">

        {/* Admin dashboard heading */}
        <div className="mb-9">
          <span className="text-sm font-bold uppercase tracking-widest text-violet-600">
            Management Panel
          </span>

          <h1 className="mt-2 text-3xl font-extrabold text-slate-900 sm:text-4xl">
            Admin Dashboard
          </h1>

          <p className="mt-3 text-slate-500">
            Create events, manage existing events and update ticket availability.
          </p>
        </div>

        {/* Dashboard summary cards */}
        <div className="mb-9 grid gap-5 sm:grid-cols-2">
          <div className="rounded-2xl bg-gradient-to-br from-violet-600 to-purple-700 p-6 text-white shadow-lg shadow-violet-200">
            <p className="text-sm font-semibold text-violet-100">
              Total Events
            </p>

            <p className="mt-3 text-4xl font-extrabold">
              {events.length}
            </p>
          </div>

          <div className="rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-700 p-6 text-white shadow-lg shadow-blue-200">
            <p className="text-sm font-semibold text-blue-100">
              Available Seats
            </p>

            <p className="mt-3 text-4xl font-extrabold">
              {events.reduce(
                (total, event) =>
                  total + Number(event.seats_available || 0),
                0
              )}
            </p>
          </div>
        </div>

        {/* Display success and error messages */}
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

        {/* Create and update event form */}
        <section className="mb-12 rounded-3xl border border-slate-100 bg-white p-6 shadow-sm sm:p-8">
          <div className="mb-7 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-2xl font-extrabold text-slate-900">
                {editingId ? "Update Event" : "Add New Event"}
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                Enter the event details below.
              </p>
            </div>

            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                className="w-fit rounded-full border border-slate-200 px-5 py-2 text-sm font-bold text-slate-600 hover:bg-slate-50"
              >
                Cancel Editing
              </button>
            )}
          </div>

          <form onSubmit={handleSubmit}>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

              <div>
                <label className="mb-2 block text-sm font-bold text-slate-700">
                  Event Code
                </label>

                <input
                  type="text"
                  name="event_code"
                  value={form.event_code}
                  onChange={handleChange}
                  placeholder="EVT001"
                  required
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-violet-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-bold text-slate-700">
                  Event Name
                </label>

                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter event name"
                  required
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-violet-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-bold text-slate-700">
                  Venue
                </label>

                <input
                  type="text"
                  name="venue"
                  value={form.venue}
                  onChange={handleChange}
                  placeholder="Enter venue"
                  required
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-violet-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-bold text-slate-700">
                  Category
                </label>

                <input
                  type="text"
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                  placeholder="Music, Technology, Sports..."
                  required
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-violet-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-bold text-slate-700">
                  Event Date and Time
                </label>

                <input
                  type="datetime-local"
                  name="date_time"
                  value={form.date_time}
                  onChange={handleChange}
                  required
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-violet-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-bold text-slate-700">
                  Ticket Price (₹)
                </label>

                <input
                  type="number"
                  name="price"
                  value={form.price}
                  onChange={handleChange}
                  min="0"
                  step="0.01"
                  placeholder="500"
                  required
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-violet-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-bold text-slate-700">
                  Available Seats
                </label>

                <input
                  type="number"
                  name="seats_available"
                  value={form.seats_available}
                  onChange={handleChange}
                  min="0"
                  step="1"
                  placeholder="100"
                  required
                  className="w-full rounded-xl border border-slate-200 px-4 py-3 outline-none focus:border-violet-500"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={saving}
              className="mt-7 rounded-full bg-gradient-to-r from-violet-600 to-blue-600 px-8 py-3 font-bold text-white shadow-md shadow-violet-200 transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {saving
                ? "Saving..."
                : editingId
                  ? "Update Event"
                  : "Create Event"}
            </button>
          </form>
        </section>

        {/* Display all events with admin management actions */}
        <section>
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-extrabold text-slate-900">
                Manage Events
              </h2>

              <p className="mt-2 text-sm text-slate-500">
                Update event details, add seats or delete events.
              </p>
            </div>

            <button
              type="button"
              onClick={loadEvents}
              className="rounded-full border border-violet-200 bg-white px-4 py-2 text-sm font-bold text-violet-700 hover:bg-violet-50"
            >
              Refresh
            </button>
          </div>

          {loading ? (
            <div className="rounded-2xl bg-white p-10 text-center text-slate-500 shadow-sm">
              Loading events...
            </div>
          ) : events.length > 0 ? (
            <div className="grid gap-5 lg:grid-cols-2">
              {events.map((event) => (
                <article
                  key={event.id}
                  className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm"
                >
                  <div className="flex flex-col justify-between gap-4 sm:flex-row">
                    <div>
                      <span className="rounded-full bg-violet-100 px-3 py-1 text-xs font-bold text-violet-700">
                        {event.category}
                      </span>

                      <h3 className="mt-3 text-xl font-extrabold text-slate-900">
                        {event.name}
                      </h3>

                      <p className="mt-2 text-sm text-slate-500">
                        Event Code: {event.event_code}
                      </p>

                      <p className="mt-1 text-sm text-slate-500">
                        📍 {event.venue}
                      </p>

                      <p className="mt-1 text-sm text-slate-500">
                        📅 {new Date(event.date_time).toLocaleString("en-IN")}
                      </p>
                    </div>

                    <div className="sm:text-right">
                      <p className="text-xl font-extrabold text-violet-700">
                        ₹{Number(event.price).toFixed(2)}
                      </p>

                      <p className="mt-2 text-sm font-semibold text-slate-600">
                        {event.seats_available} seats available
                      </p>
                    </div>
                  </div>

                  {/* Add additional seats to this event */}
                  <div className="mt-6 flex flex-wrap items-center gap-3 rounded-xl bg-slate-50 p-4">
                    <input
                      type="number"
                      min="1"
                      step="1"
                      placeholder="Number of seats"
                      value={seatInputs[event.id] || ""}
                      onChange={(e) =>
                        setSeatInputs((previous) => ({
                          ...previous,
                          [event.id]: e.target.value,
                        }))
                      }
                      className="min-w-0 flex-1 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-violet-500"
                    />

                    <button
                      type="button"
                      onClick={() => handleAddSeats(event.id)}
                      className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-bold text-white hover:bg-blue-700"
                    >
                      Add Seats
                    </button>
                  </div>

                  {/* Event editing and deletion actions */}
                  <div className="mt-4 flex gap-3">
                    <button
                      type="button"
                      onClick={() => handleEdit(event)}
                      className="flex-1 rounded-xl border border-violet-200 py-2.5 text-sm font-bold text-violet-700 transition hover:bg-violet-50"
                    >
                      Edit Event
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDelete(event.id)}
                      className="flex-1 rounded-xl border border-red-200 py-2.5 text-sm font-bold text-red-600 transition hover:bg-red-50"
                    >
                      Delete Event
                    </button>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-violet-200 bg-white p-12 text-center">
              <p className="text-4xl">📅</p>

              <h3 className="mt-4 text-lg font-extrabold text-slate-800">
                No events available
              </h3>

              <p className="mt-2 text-sm text-slate-500">
                Create your first event using the form above.
              </p>
            </div>
          )}
        </section>
      </div>
    </main>
  );
};

export default AdminDashboard;
