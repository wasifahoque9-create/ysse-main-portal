import { CalendarDays, Clock3, MapPin } from "lucide-react";

function EventCard({ event }) {
  const formattedDate = event.date
    ? new Date(`${event.date}T00:00:00`).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : "Date unavailable";

  return (
    <article className="group flex h-full flex-col rounded-2xl border border-emerald-100 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
      <div className="mb-6 flex items-center justify-between gap-3">
        <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
          <CalendarDays size={23} />
        </span>

        <span className="rounded-full bg-emerald-50 px-3 py-1.5 text-[10px] font-bold tracking-wider text-emerald-800">
          {event.category || "EVENT"}
        </span>
      </div>

      <h3 className="text-xl font-bold leading-snug text-[#073f35]">
        {event.title}
      </h3>

      <p className="mt-3 flex-1 text-sm leading-7 text-gray-600">
        {event.description}
      </p>

      <div className="mt-6 space-y-3 border-t border-emerald-50 pt-5 text-sm text-gray-600">
        <div className="flex items-center gap-2">
          <CalendarDays size={16} className="shrink-0 text-emerald-700" />
          <span>{formattedDate}</span>
        </div>

        {event.time && (
          <div className="flex items-center gap-2">
            <Clock3 size={16} className="shrink-0 text-emerald-700" />
            <span>{event.time}</span>
          </div>
        )}

        {event.location && (
          <div className="flex items-center gap-2">
            <MapPin size={16} className="shrink-0 text-emerald-700" />
            <span>{event.location}</span>
          </div>
        )}
      </div>

      {event.isSample && (
        <span className="mt-5 w-fit rounded-full bg-amber-50 px-3 py-1 text-xs font-medium text-amber-700">
          Sample event
        </span>
      )}

      <div className="mt-6 h-1 w-10 rounded-full bg-emerald-600 transition-all duration-300 group-hover:w-20" />
    </article>
  );
}

export default EventCard;