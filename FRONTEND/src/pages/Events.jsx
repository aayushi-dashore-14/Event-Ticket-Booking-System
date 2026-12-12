
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import EventCard from "../components/EventCard";
import { eventAPI } from "../services/api";
import { useAuth } from "../context/AuthContext";

// Available event categories
const categories = [
  "All",
  "Music",
  "Technology",
  "Sports",
  "Business",
  "Education",
  "Entertainment",
];

const Events = () => {
  const [events, setEvents] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  // Date and price filter states
  const [dateFrom, setDateFrom] = useState("");
  const [dateTo, setDateTo] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  const [loading, setLoading] = useState(true);
  const [bookingId, setBookingId] = useState(null);
  const [ticketCounts, setTicketCounts] = useState({});
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  // Fetch all events from backend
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

  useEffect(() => {
    loadEvents();
  }, []);

  // Filter upcoming events
  const filteredEvents = useMemo(() => {
    const now = new Date();

    return events.filter((event) => {
      const eventDate = new Date(event.date_time);

      if (Number.isNaN(eventDate.getTime()) || eventDate <= now) {
        return false;
      }

      const searchTerm = search.trim().toLowerCase();

      const matchesSearch = [
        event.name,
        event.venue,
        event.category,
        event.event_code,
      ]
        .filter(Boolean)
        .some((value) =>
          value.toLowerCase().includes(searchTerm)
        );

      const matchesCategory =
        category === "All" ||
        event.category?.toLowerCase() === category.toLowerCase();

      const matchesDateFrom =
        !dateFrom ||
        eventDate >= new Date(`${dateFrom}T00:00:00`);

      const matchesDateTo =
        !dateTo ||
        eventDate < new Date(
          new Date(`${dateTo}T00:00:00`).getTime() +
          24 * 60 * 60 * 1000
        );

      const price = Number(event.price);

      const matchesMinPrice =
        minPrice === "" || price >= Number(minPrice);

      const matchesMaxPrice =
        maxPrice === "" || price <= Number(maxPrice);

      return (
        matchesSearch &&
        matchesCategory &&
        matchesDateFrom &&
        matchesDateTo &&
        matchesMinPrice &&
        matchesMaxPrice
      );
    });
  }, [
    events,
    search,
    category,
    dateFrom,
    dateTo,
    minPrice,
    maxPrice,
  ]);

  // Clear all filters
  const clearFilters = () => {
    setSearch("");
    setCategory("All");
    setDateFrom("");
    setDateTo("");
    setMinPrice("");
    setMaxPrice("");
    setError("");
  };

  // Validate ticket quantity and create booking
  const handleBook = async (eventId) => {
    if (!isAuthenticated) {
      navigate("/login");
      return;
    }

    const tickets = Number(ticketCounts[eventId] || 1);

    if (!Number.isInteger(tickets) || tickets < 1) {
      setError("Please select at least one ticket.");
      return;
    }

    setBookingId(eventId);
    setError("");
    setMessage("");

    try {
      await eventAPI.book(eventId, tickets);

      setMessage("Your tickets have been booked successfully!");

      await loadEvents();

      setTicketCounts((previous) => ({
        ...previous,
        [eventId]: 1,
      }));
    } catch (err) {
      setError(err.message || "Booking failed. Please try again.");
    } finally {
      setBookingId(null);
    }
  };

  return (
    <main className="min-h-screen bg-slate-50">

      {/* Hero section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-violet-800 via-purple-700 to-blue-700">
        <div className="absolute -right-24 -top-32 h-96 w-96 rounded-full border-[55px] border-white/10" />
        <div className="absolute -bottom-48 left-1/3 h-96 w-96 rounded-full border-[55px] border-white/10" />

        <div className="relative mx-auto max-w-7xl px-6 py-20 text-white lg:px-8 lg:py-28">
          <div className="max-w-3xl">
            <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-widest text-violet-100 backdrop-blur-sm">
              ✨ Discover • Book • Experience
            </span>

            <h1 className="mt-7 text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
              Find your next
              <br />
              <span className="text-violet-200">unforgettable</span>{" "}
              experience.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-8 text-violet-100 sm:text-lg">
              From live concerts to exciting tech events, discover experiences
              that bring people together. Your next great memory starts here.
            </p>

            <div className="mt-9 flex flex-wrap gap-4 text-sm font-semibold text-violet-100">
              <span>🎵 Live Music</span>
              <span>💻 Tech Events</span>
              <span>🏆 Sports</span>
              <span>🎭 Entertainment</span>
            </div>
          </div>

          {/* Dashboard highlights */}
          <div className="mt-12 grid max-w-2xl grid-cols-2 gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-sm">
              <p className="text-3xl font-extrabold">{events.length}+</p>
              <p className="mt-1 text-sm text-violet-100">Listed Events</p>
            </div>

            <div className="rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-sm">
              <p className="text-3xl font-extrabold">Easy</p>
              <p className="mt-1 text-sm text-violet-100">Ticket Booking</p>
            </div>

            <div className="col-span-2 rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-sm sm:col-span-1">
              <p className="text-3xl font-extrabold">24/7</p>
              <p className="mt-1 text-sm text-violet-100">Explore Anytime</p>
            </div>
          </div>
        </div>
      </section>

      {/* Event listing section */}
      <section className="mx-auto max-w-7xl px-6 py-14 lg:px-8">

        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="text-sm font-bold uppercase tracking-widest text-violet-600">
              Explore what's happening
            </span>

            <h2 className="mt-2 text-3xl font-extrabold text-slate-900 sm:text-4xl">
              Upcoming Events
            </h2>

            <p className="mt-3 text-slate-500">
              Find the perfect event and reserve your tickets.
            </p>
          </div>

          <div className="rounded-full bg-violet-100 px-5 py-2 text-sm font-bold text-violet-700">
            {filteredEvents.length} events found
          </div>
        </div>

        {/* Search and filters */}
        <div className="mb-7 rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">

          {/* Search input */}
          <div className="flex items-center gap-3 border-b border-slate-100 px-2 pb-4">
            <span className="text-xl">🔍</span>

            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by event name, venue or category..."
              className="w-full bg-transparent py-2 text-sm text-slate-700 outline-none placeholder:text-slate-400"
            />
          </div>

          {/* Date and price filters */}
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-600">
                From Date
              </label>
              <input
                type="date"
                value={dateFrom}
                max={dateTo || undefined}
                onChange={(e) => setDateFrom(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm outline-none focus:border-violet-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-600">
                To Date
              </label>
              <input
                type="date"
                value={dateTo}
                min={dateFrom || undefined}
                onChange={(e) => setDateTo(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm outline-none focus:border-violet-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-600">
                Minimum Price
              </label>
              <input
                type="number"
                min="0"
                value={minPrice}
                onChange={(e) => setMinPrice(e.target.value)}
                placeholder="Min price"
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm outline-none focus:border-violet-500"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-600">
                Maximum Price
              </label>
              <input
                type="number"
                min="0"
                value={maxPrice}
                onChange={(e) => setMaxPrice(e.target.value)}
                placeholder="Max price"
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm outline-none focus:border-violet-500"
              />
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs text-slate-400">
              Filter events by date and ticket price.
            </p>

            <button
              type="button"
              onClick={clearFilters}
              className="rounded-full border border-violet-200 px-5 py-2 text-sm font-bold text-violet-600 transition hover:bg-violet-50"
            >
              Clear Filters
            </button>
          </div>
        </div>

        {/* Category filter buttons */}
        <div className="mb-9 flex flex-wrap gap-3">
          {categories.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setCategory(item)}
              className={`rounded-full px-5 py-2.5 text-sm font-bold transition ${
                category === item
                  ? "bg-gradient-to-r from-violet-600 to-blue-600 text-white shadow-md shadow-violet-200"
                  : "border border-slate-200 bg-white text-slate-600 hover:border-violet-300 hover:text-violet-700"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        {/* Success message */}
        {message && (
          <div
            role="status"
            className="mb-6 rounded-xl border border-green-200 bg-green-50 px-5 py-4 text-sm font-semibold text-green-700"
          >
            ✓ {message}
          </div>
        )}

        {/* Error message */}
        {error && (
          <div
            role="alert"
            className="mb-6 rounded-xl border border-red-200 bg-red-50 px-5 py-4 text-sm font-semibold text-red-700"
          >
            {error}
          </div>
        )}

        {/* Event cards */}
        {loading ? (
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="h-80 animate-pulse rounded-3xl bg-slate-200"
              />
            ))}
          </div>
        ) : filteredEvents.length > 0 ? (
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {filteredEvents.map((event) => (
              <div key={event.id}>

                {/* Ticket quantity selection */}
                <div className="mb-3 flex items-center justify-end gap-2">
                  <label
                    htmlFor={`tickets-${event.id}`}
                    className="text-xs font-semibold text-slate-500"
                  >
                    Tickets:
                  </label>

                  <select
                    id={`tickets-${event.id}`}
                    value={ticketCounts[event.id] || 1}
                    disabled={event.seats_available <= 0}
                    onChange={(e) =>
                      setTicketCounts((previous) => ({
                        ...previous,
                        [event.id]: Number(e.target.value),
                      }))
                    }
                    className="rounded-lg border border-slate-200 bg-white px-2 py-1.5 text-sm font-semibold text-slate-700 outline-none focus:border-violet-500"
                  >
                    {Array.from(
                      {
                        length: Math.min(
                          10,
                          Math.max(1, event.seats_available)
                        ),
                      },
                      (_, index) => index + 1
                    ).map((number) => (
                      <option key={number} value={number}>
                        {number}
                      </option>
                    ))}
                  </select>
                </div>

                <EventCard
                  event={event}
                  onBook={handleBook}
                  booking={bookingId === event.id}
                />
              </div>
            ))}
          </div>
        ) : (
          <div className="rounded-3xl border border-dashed border-violet-200 bg-white px-6 py-16 text-center">
            <div className="text-5xl">🎟️</div>

            <h3 className="mt-5 text-xl font-extrabold text-slate-800">
              No events found
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              Try another search or select different filters.
            </p>

            <button
              type="button"
              onClick={clearFilters}
              className="mt-6 rounded-full bg-violet-600 px-6 py-3 text-sm font-bold text-white hover:bg-violet-700"
            >
              Show All Events
            </button>
          </div>
        )}
      </section>

      {/* Final call-to-action section */}
      <section className="mx-auto mb-16 max-w-7xl px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl bg-gradient-to-r from-violet-700 to-blue-700 px-8 py-12 text-center text-white sm:px-12">
          <h2 className="text-3xl font-extrabold">
            Ready for your next adventure?
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-violet-100">
            Explore upcoming events and find experiences worth remembering.
          </p>

          <button
            type="button"
            onClick={() =>
              window.scrollTo({ top: 0, behavior: "smooth" })
            }
            className="mt-7 rounded-full bg-white px-7 py-3 font-bold text-violet-700 shadow-lg transition hover:-translate-y-1"
          >
            Explore Events ↑
          </button>
        </div>
      </section>
    </main>
  );
};

export default Events;
