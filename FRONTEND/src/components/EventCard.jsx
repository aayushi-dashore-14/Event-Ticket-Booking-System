
const categoryStyles = {
  music: {
    icon: "🎵",
    gradient: "from-fuchsia-500 to-violet-700",
    label: "Music & Concerts",
  },
  technology: {
    icon: "💻",
    gradient: "from-blue-500 to-cyan-600",
    label: "Technology",
  },
  sports: {
    icon: "🏆",
    gradient: "from-orange-400 to-rose-600",
    label: "Sports",
  },
  business: {
    icon: "💼",
    gradient: "from-indigo-500 to-blue-700",
    label: "Business",
  },
  education: {
    icon: "🎓",
    gradient: "from-emerald-500 to-teal-700",
    label: "Education",
  },
  entertainment: {
    icon: "🎭",
    gradient: "from-pink-500 to-purple-700",
    label: "Entertainment",
  },
};

const EventCard = ({ event, onBook, booking = false }) => {
  const categoryKey = (event.category || "").toLowerCase();
  const category = categoryStyles[categoryKey] || {
    icon: "🎉",
    gradient: "from-violet-500 to-blue-700",
    label: event.category || "Special Event",
  };

  const eventDate = new Date(event.date_time);
  const validDate = !Number.isNaN(eventDate.getTime());
  const isPast = validDate && eventDate <= new Date();
  const soldOut = event.seats_available <= 0;

  const formattedDate = validDate
    ? eventDate.toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      })
    : "Date not available";

  const formattedTime = validDate
    ? eventDate.toLocaleTimeString("en-IN", {
        hour: "2-digit",
        minute: "2-digit",
      })
    : "";

  const disabled = soldOut || isPast || booking;

  return (
    <article className="group overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-violet-100">
      <div
        className={`relative flex h-48 items-center justify-center overflow-hidden bg-gradient-to-br ${category.gradient}`}
      >
        <div className="absolute -right-8 -top-12 h-40 w-40 rounded-full border-[24px] border-white/10" />
        <div className="absolute -bottom-14 -left-10 h-44 w-44 rounded-full border-[25px] border-white/10" />

        <span className="relative text-7xl drop-shadow-lg transition duration-300 group-hover:scale-110">
          {category.icon}
        </span>

        <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1.5 text-xs font-bold text-slate-800 shadow-sm">
          {category.label}
        </span>

        <span className="absolute bottom-4 right-4 rounded-full bg-black/20 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-sm">
          {soldOut ? "Sold Out" : `${event.seats_available} seats left`}
        </span>
      </div>

      <div className="p-5">
        <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-violet-600">
          <span>📅 {formattedDate}</span>
          {formattedTime && <span>• {formattedTime}</span>}
        </div>

        <h3 className="mb-2 line-clamp-1 text-xl font-extrabold text-slate-900">
          {event.name}
        </h3>

        <p className="mb-4 flex items-center gap-2 text-sm text-slate-500">
          <span>📍</span>
          <span className="line-clamp-1">{event.venue}</span>
        </p>

        <div className="flex items-center justify-between border-t border-slate-100 pt-4">
          <div>
            <p className="text-xs font-medium text-slate-400">Ticket Price</p>
            <p className="text-2xl font-extrabold text-slate-900">
              ₹{Number(event.price).toLocaleString("en-IN")}
            </p>
          </div>

          <button
            type="button"
            disabled={disabled}
            onClick={() => onBook(event.id)}
            className={`rounded-full px-5 py-3 text-sm font-bold text-white shadow-md transition ${
              disabled
                ? "cursor-not-allowed bg-slate-300 shadow-none"
                : "bg-gradient-to-r from-violet-600 to-blue-600 shadow-violet-200 hover:-translate-y-0.5 hover:shadow-lg"
            }`}
          >
            {booking
              ? "Booking..."
              : soldOut
                ? "Sold Out"
                : isPast
                  ? "Event Started"
                  : "Book Tickets"}
          </button>
        </div>
      </div>
    </article>
  );
};

export default EventCard;
