import type { Kino } from "../Types/data";

interface FilmDescriptionProps {
  film: Kino;
  popupClick: (film: Kino) => void;
}

export default function FilmDescription({
  film,
  popupClick,
}: FilmDescriptionProps) {
  return (
    <div
      className="max-w-2xl mx-auto bg-[#2c1a15] border-2 border-[#b89b7b] p-6 m-4 relative before:absolute before:inset-0 before:bg-radial-gradient before:from-[#b48246]/10 before:to-transparent before:pointer-events-none group"
      style={{
        boxShadow:
          "0 10px 25px -5px rgba(0,0,0,0.8), 0 0 0 1px #6b4f3f inset, 0 0 0 2px #3a2821 inset",
      }}>
      {/* Информационные теги */}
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

      {/* Контент */}
      <div className="mb-6">
        <h1
          className="font-cinzel font-bold text-3xl text-[#e4d5c3] mb-3 tracking-wider"
          style={{ textShadow: "2px 2px 4px rgba(0,0,0,0.5)" }}>
          {film.title}
        </h1>
        <p className="text-[#b89b7b] leading-relaxed">{film.description}</p>
      </div>

      {/* Кнопка */}
      <button
        onClick={() => {
          popupClick(film);
        }}
        className="bg-[#b89b7b] hover:bg-[#d4af37] border-2 border-[#d4af37] hover:border-[#e4d5c3] text-[#1a0f0a] font-cinzel font-bold py-3 px-8 uppercase tracking-wider transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 w-full sm:w-auto"
        style={{ boxShadow: "0 4px 6px rgba(0,0,0,0.3)" }}>
        Купить билет
      </button>
    </div>
  );
}
