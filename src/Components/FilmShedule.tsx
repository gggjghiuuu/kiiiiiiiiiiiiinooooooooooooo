import { useEffect, useState } from "react";
import type { Kino } from "../Types/data";
import { supabase } from "../../supabase";

export interface ScheduleItem {
  id: number;
  filmid: number;
  day: string;
  time: string;
  time1?: string;
}

interface FilmScheduleProps {
  film: Kino | null;
  handleClick: (schedule: ScheduleItem) => void;
}

export default function FilmSchedule({ film, handleClick }: FilmScheduleProps) {
  const [filmSchedule, setFilmSchedule] = useState<ScheduleItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadFilmSchedule() {
      if (!film?.id) {
        setLoading(false);
        return;
      }

      try {
        setLoading(true);
        const { data, error } = await supabase
          .from("KINO-Shedule")
          .select("*")
          .eq("filmid", film.id);

        if (error) throw error;

        setFilmSchedule(data || []);
        setError(null);
      } catch (err) {
        console.error("Error loading schedule:", err);
        setError("Failed to load schedule");
      } finally {
        setLoading(false);
      }
    }

    loadFilmSchedule();
  }, [film?.id]);

  if (loading) {
    return (
      <div className="max-w-2xl mx-auto bg-[#2c1a15] border-2 border-[#b89b7b] p-6 m-4">
        <p className="text-[#e4d5c3]">Loading schedule...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="max-w-2xl mx-auto bg-[#2c1a15] border-2 border-[#b89b7b] p-6 m-4">
        <p className="text-red-400">{error}</p>
      </div>
    );
  }

  if (!film) {
    return (
      <div className="max-w-2xl mx-auto bg-[#2c1a15] border-2 border-[#b89b7b] p-6 m-4">
        <p className="text-[#e4d5c3]">No film selected</p>
      </div>
    );
  }

  return (
    <div
      className="max-w-2xl mx-auto bg-[#2c1a15] border-2 border-[#b89b7b] p-6 m-4 relative before:absolute before:inset-0 before:bg-radial-gradient before:from-[#b48246]/10 before:to-transparent before:pointer-events-none group"
      style={{
        boxShadow:
          "0 10px 25px -5px rgba(0,0,0,0.8), 0 0 0 1px #6b4f3f inset, 0 0 0 2px #3a2821 inset",
      }}>
      <ul className="flex gap-4 mb-6 text-sm border-b border-[#6b4f3f] pb-4">
        <li className="bg-[#4a3429] text-[#e4d5c3] px-3 py-1 rounded-sm border border-[#b89b7b] font-semibold">
          ⭐ {film.rating}
        </li>
        <li className="flex items-center text-[#b89b7b]">
          <span className="font-medium mr-1 text-[#e4d5c3]">Режиссер:</span>{" "}
          {film.author}
        </li>
        <li className="flex items-center text-[#b89b7b]">
          <span className="font-medium mr-1 text-[#e4d5c3]">Жанр:</span>{" "}
          {film.genre}
        </li>
      </ul>

      <div className="mb-6">
        <h1
          className="font-cinzel font-bold text-3xl text-[#e4d5c3] mb-3 tracking-wider"
          style={{ textShadow: "2px 2px 4px rgba(0,0,0,0.5)" }}>
          {film.title}
        </h1>
        <p className="text-[#b89b7b] leading-relaxed">{film.description}</p>
      </div>

      {filmSchedule.length > 0 && (
        <div
          className="bg-[#2c1a15] border-2 border-[#b89b7b] p-6 relative before:absolute before:inset-0 before:bg-radial-gradient before:from-[#b48246]/10 before:to-transparent before:pointer-events-none"
          style={{
            boxShadow:
              "0 10px 25px -5px rgba(0,0,0,0.8), 0 0 0 1px #6b4f3f inset, 0 0 0 2px #3a2821 inset",
          }}>
          <h2
            className="font-cinzel font-bold text-2xl text-[#e4d5c3] uppercase tracking-wider mb-6 pb-2 border-b border-[#6b4f3f]"
            style={{ textShadow: "2px 2px 4px rgba(0,0,0,0.5)" }}>
            🎬 Сеансы
          </h2>

          <div className="space-y-6">
            {filmSchedule.map((schedule) => (
              <div key={schedule.id}>
                <h3
                  className="font-cinzel text-xl text-[#e4d5c3] mb-3 tracking-wider"
                  style={{ textShadow: "2px 2px 4px rgba(0,0,0,0.5)" }}>
                  {schedule.day}
                </h3>
                <div className="flex flex-wrap gap-3">
                  <button
                    onClick={() => handleClick(schedule)}
                    className="bg-[#4a3429] border border-[#b89b7b] text-[#e4d5c3] px-4 py-2 hover:bg-[#6b4f3f] hover:border-[#d4af37] hover:text-white cursor-pointer transition-all duration-300">
                    {schedule.time}
                  </button>
                  {schedule.time1 && (
                    <button
                      onClick={() => handleClick({ ...schedule, time: schedule.time1 })}
                      className="bg-[#4a3429] border border-[#b89b7b] text-[#e4d5c3] px-4 py-2 hover:bg-[#6b4f3f] hover:border-[#d4af37] hover:text-white cursor-pointer transition-all duration-300">
                      {schedule.time1}
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-16 h-1 bg-gradient-to-r from-transparent via-[#d4af37] to-transparent"></div>
        </div>
      )}

      {filmSchedule.length === 0 && (
        <div className="bg-[#2c1a15] border-2 border-[#b89b7b] p-6 text-center">
          <p className="text-[#b89b7b]">No screenings scheduled at this time</p>
        </div>
      )}
    </div>
  );
}