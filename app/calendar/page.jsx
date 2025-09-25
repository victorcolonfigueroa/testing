"use client";

import React, { useMemo, useState } from "react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";

// ====== CONFIGURE ======
const ANCHOR_SATURDAY = new Date("2025-09-27");
const CLASS_LABEL = "Club Alfa Esgrima Histórica — Práctica";
const LOCATION_LABEL = "Aibonito, PR";
const extraClassDates = [].map((d) => new Date(d + "T00:00:00"));
const canceledDates   = [].map((d) => new Date(d + "T00:00:00"));

// ====== helpers (same as before) ======
const S = (d) => { const x = new Date(d); x.setHours(0,0,0,0); return x; };
const sameDay = (a,b) => S(a).getTime() === S(b).getTime();
const isSaturday = d => d.getDay() === 6;
const inList = (date, list) => list.some(d => sameDay(d, date));
const weeksBetween = (a,b) => Math.floor((S(a) - S(b)) / (1000*60*60*24*7));
const isAlternateClassSaturday = d => isSaturday(d) && weeksBetween(d, ANCHOR_SATURDAY) % 2 === 0;
const isClassDay = d => inList(d, canceledDates) ? false : (inList(d, extraClassDates) ? true : isAlternateClassSaturday(d));

export default function CalendarPage() {
  const [value, setValue] = useState(new Date());
  const [onlyClasses, setOnlyClasses] = useState(false);

  const upcoming = useMemo(() => {
    const out = [];
    const today = S(new Date());
    for (let i = 0; i < 220 && out.length < 8; i++) {
      const d = new Date(today);
      d.setDate(today.getDate() + i);
      if (isClassDay(d)) out.push(d);
    }
    return out;
  }, [value, onlyClasses]);

  const tileDisabled = ({ date, view }) =>
    view === "month" && onlyClasses ? !isClassDay(date) : false;

  const tileContent = ({ date, view }) => {
    if (view !== "month") return null;
    const d = S(date);
    const isC = isClassDay(d);
    const isX = inList(d, canceledDates);
    const isE = inList(d, extraClassDates);
    const isOffSat = !isC && isSaturday(d);
    return (
      <div className="mt-1 h-3 flex items-center justify-center gap-1">
        {isC && <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-600" title="Clase" />}
        {isE && <span className="text-[10px] leading-none text-emerald-700">extra</span>}
        {isX && <span className="inline-block w-1.5 h-1.5 rounded-full bg-red-600" title="Cancelada" />}
        {isOffSat && <span className="inline-block w-1.5 h-1.5 rounded-full bg-gray-400" title="Sábado sin clase" />}
      </div>
    );
  };

  const selected = S(value instanceof Date ? value : new Date());
  const isSelClass = isClassDay(selected);
  const isSelSat   = isSaturday(selected);
  const isSelX     = inList(selected, canceledDates);
  const isSelE     = inList(selected, extraClassDates);

  return (
    <div className="min-h-screen bg-[#0B1220] text-gray-100">
      <main className="mx-auto max-w-6xl px-4 py-10">
        <h1 className="text-3xl font-bold text-center mb-6">Calendario de Prácticas</h1>

        {/* Wider calendar column: 7/5 split */}
        <div className="grid gap-6 grid-cols-1 lg:[grid-template-columns:minmax(0,7fr)_minmax(0,5fr)]">
          {/* Calendar card */}
          <section className="rounded-2xl bg-white text-black shadow-lg ring-1 ring-gray-200 overflow-hidden">
            {/* Controls */}
            <div className="flex items-center justify-between p-3 border-b border-gray-200">
              <div className="flex items-center gap-2">
                <button
                  className="px-3 py-1 rounded-md bg-white text-black border border-gray-300 hover:bg-gray-50"
                  onClick={() => {
                    const d = new Date(value);
                    d.setMonth(d.getMonth() - 1);
                    setValue(d);
                  }}
                >
                  ‹ Prev
                </button>
                <button
                  className="px-3 py-1 rounded-md bg-white text-black border border-gray-300 hover:bg-gray-50"
                  onClick={() => {
                    const d = new Date(value);
                    d.setMonth(d.getMonth() + 1);
                    setValue(d);
                  }}
                >
                  Next ›
                </button>
              </div>

              <div className="flex items-center gap-3">
                <label className="inline-flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    className="accent-emerald-600"
                    checked={onlyClasses}
                    onChange={(e) => setOnlyClasses(e.target.checked)}
                  />
                  Ver solo clases
                </label>
                <button
                  className="px-3 py-1 rounded-md bg-emerald-600 text-white hover:bg-emerald-700"
                  onClick={() => setValue(new Date())}
                >
                  Hoy
                </button>
              </div>
            </div>

            <div className="p-4">
              <Calendar
                value={value}
                onChange={setValue}
                tileContent={tileContent}
                tileDisabled={tileDisabled}
                // Tailwind-only theming via arbitrary selectors 👇
                className={[
                  "w-full rounded-xl p-1",
                  // month header & nav
                  "[&_.react-calendar__navigation]:border-b [&_.react-calendar__navigation]:pb-2",
                  "[&_.react-calendar__navigation button]:text-black",
                  "[&_.react-calendar__navigation button:hover]:bg-gray-100",
                  "[&_.react-calendar__navigation button]:rounded-md",
                  // weekday headers
                  "[&_.react-calendar__month-view__weekdays]:text-gray-700",
                  "[&_.react-calendar__month-view__weekdays]:uppercase",
                  "[&_.react-calendar__month-view__weekdays]:text-[11px]",
                  "[&_.react-calendar__month-view__weekdays]:font-semibold",
                  // ALL day numbers solid black
                  "[&_.react-calendar__tile]:text-black",
                  "[&_.react-calendar__tile]:py-3",
                  "[&_.react-calendar__tile]:rounded-md",
                  "[&_.react-calendar__tile:hover]:bg-gray-100",
                  "[&_.react-calendar__tile--now]:bg-indigo-50",
                  "[&_.react-calendar__tile--active]:bg-blue-600",
                  "[&_.react-calendar__tile--active]:text-white",
                  // neighboring-month days NOT faded
                  "[&_.react-calendar__month-view__days__day--neighboringMonth]:text-black",
                  "[&_.react-calendar__month-view__days__day--neighboringMonth]:opacity-100",
                ].join(" ")}
              />
            </div>

            {/* Legend */}
            <div className="px-4 pb-4">
              <ul className="flex items-center gap-4 text-sm">
                <li className="flex items-center gap-2">
                  <span className="inline-block w-2.5 h-2.5 rounded-full bg-emerald-600" /> Clase
                </li>
                <li className="flex items-center gap-2">
                  <span className="inline-block w-2.5 h-2.5 rounded-full bg-red-600" /> Cancelada
                </li>
                <li className="flex items-center gap-2">
                  <span className="inline-block w-2.5 h-2.5 rounded-full bg-gray-400" /> Sábado sin clase
                </li>
              </ul>
            </div>
          </section>

          {/* Agenda */}
          <aside className="rounded-2xl bg-[#0e1629] p-4 ring-1 ring-white/10">
            <h2 className="text-lg font-semibold mb-2">Próximas clases</h2>
            <ul className="space-y-2">
              {upcoming.map((d) => (
                <li key={d.toISOString()} className="p-3 rounded-xl bg-emerald-900/40 border border-emerald-700/30">
                  <div className="font-medium">
                    {d.toLocaleDateString(undefined, { weekday: "long", year: "numeric", month: "short", day: "numeric" })}
                  </div>
                  <div className="text-sm opacity-90">{CLASS_LABEL}</div>
                  <div className="text-xs opacity-70">{LOCATION_LABEL}</div>
                </li>
              ))}
            </ul>

            <div className="mt-4 border-t border-white/10 pt-3 text-sm">
              <div className="font-semibold">
                {selected.toLocaleDateString(undefined, { weekday: "long", year: "numeric", month: "short", day: "numeric" })}
              </div>
              {isSelClass ? (
                <p className="text-emerald-300 mt-1">
                  ✅ Hay práctica {isSelE && "(extra)"} {isSelX && "(pero cancelada)"}.
                </p>
              ) : isSelSat ? (
                <p className="text-gray-300 mt-1">No hay práctica este sábado.</p>
              ) : (
                <p className="text-gray-300 mt-1">No hay práctica.</p>
              )}
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
