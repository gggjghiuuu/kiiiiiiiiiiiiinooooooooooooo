// App.tsx
import FilmDescription from "./Components/FilmDescription";
import Film from "./Components/Film";
import "./App.css";
import { useEffect, useState } from "react";
import { supabase } from "../supabase";
import type { Kino } from "./Types/data";
import Popup from "./Components/Popup";

function App() {
  const [films, setFilms] = useState<Kino[]>([]);
  const [selectedFilm, setSelectedFilm] = useState<Kino>();
  const [isPopupOpen, setIsPopupOpen] = useState<boolean>(false);
  const [buyFilm, setBuyFilm] = useState<Kino | null>(null);

  useEffect(() => {
    async function loadFilms() {
      const { data } = await supabase.from("KINO-film").select("*");
      if (data) setFilms(data);
    }
    loadFilms();
  }, []);

  function handleClick(film: Kino): void {
    console.log("было нажатие");
    setSelectedFilm(film);
  }

  function handlePopup(film: Kino): void {
    setBuyFilm(film);
    setIsPopupOpen(true);
  }

  return (
    <div
      className="min-h-screen bg-[#1a0f0a] relative overflow-x-hidden"
      style={{
        backgroundImage: `
             radial-gradient(circle at 10% 20%, rgba(180, 70, 50, 0.2) 0%, transparent 40%),
             radial-gradient(circle at 90% 80%, rgba(212, 175, 55, 0.15) 0%, transparent 40%),
             repeating-linear-gradient(45deg, rgba(80, 30, 20, 0.15) 0px, rgba(80, 30, 20, 0.15) 2px, transparent 2px, transparent 10px),
             linear-gradient(135deg, #2c1a15 0%, #1a0f0a 100%)
           `,
      }}>
      {/* Декоративный фон с узором */}
      <div
        className="fixed inset-0 pointer-events-none z-0 opacity-5"
        style={{
          backgroundImage: `url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><path d="M20,20 L30,15 L40,20 L45,30 L40,40 L30,45 L20,40 L15,30 Z" fill="%23d4af37"/><circle cx="70" cy="70" r="10" fill="%23b89b7b"/><path d="M80,10 L85,15 L83,22 L75,25 L68,22 L65,15 L68,8 L75,5 Z" fill="%236b4f3f"/></svg>')`,
          backgroundSize: "200px 200px",
        }}></div>

      {/* Попап */}
      {isPopupOpen && (
        <Popup onClose={() => setIsPopupOpen(false)} film={buyFilm} />
      )}

      {/* Основной контент */}
      <div className="relative z-10 max-w-7xl mx-auto p-6">
        {/* Заголовок в стиле Lies of P */}
        <div className="text-center mb-12">
          <h1
            className="font-['Cinzel'] font-extrabold text-5xl md:text-6xl text-[#e4d5c3] uppercase tracking-[0.2em] mb-4 pb-6 relative inline-block"
            style={{
              textShadow:
                "4px 4px 0 #3a2821, 6px 6px 20px rgba(0,0,0,0.8), 0 0 15px rgba(212,175,55,0.3)",
            }}>
            КиноТеатр
            <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-transparent via-[#d4af37] to-transparent shadow-[0_0_10px_#d4af37]"></span>
          </h1>
        </div>

        {/* Блок с выбранным фильмом */}
        <div className="mb-16">
          {selectedFilm ? (
            <FilmDescription film={selectedFilm} popupClick={handlePopup} />
          ) : (
            <div
              className="max-w-2xl mx-auto bg-[#2c1a15] border-2 border-[#b89b7b] p-10 text-center relative"
              style={{
                boxShadow:
                  "0 10px 25px -5px rgba(0,0,0,0.8), 0 0 0 1px #6b4f3f inset, 0 0 0 2px #3a2821 inset",
              }}>
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#1a0f0a] px-5 text-3xl">
                🎭
              </div>
              <p className="font-['Cinzel'] text-xl text-[#e4d5c3]">
                👆 Выберите фильм из списка ниже
              </p>
            </div>
          )}
        </div>

        {/* Список фильмов */}
        <div className="relative">
          {/* Декоративные боковые линии */}
          <div className="absolute top-0 left-0 w-px h-full bg-gradient-to-b from-transparent via-[#b89b7b] to-transparent"></div>
          <div className="absolute top-0 right-0 w-px h-full bg-gradient-to-b from-transparent via-[#b89b7b] to-transparent"></div>

          <h2
            className="font-['Cinzel'] font-bold text-3xl text-[#e4d5c3] uppercase tracking-wider mb-8 pl-4 relative inline-block"
            style={{
              textShadow: "2px 2px 0 #3a2821, 4px 4px 10px rgba(0,0,0,0.6)",
            }}>
            Сейчас в прокате
            <span className="absolute -bottom-2 left-4 right-4 h-0.5 bg-gradient-to-r from-[#b89b7b] to-[#d4af37]"></span>
          </h2>

          {films.length > 0 ? (
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {films.map((film, index) => {
                return (
                  <li
                    key={film.id}
                    className="flex justify-center animate-[fadeInUp_0.6s_ease_forwards]"
                    style={{ animationDelay: `${index * 0.1}s`, opacity: 0 }}>
                    <Film
                      image={film.image}
                      title={film.title}
                      toClick={() => {
                        handleClick(film);
                      }}
                    />
                  </li>
                );
              })}
            </ul>
          ) : (
            <div className="flex justify-center items-center py-20">
              <div className="w-16 h-16 border-4 border-[#3a2821] border-t-4 border-t-[#d4af37] border-r-4 border-r-[#b89b7b] border-b-4 border-b-[#6b4f3f] rounded-full animate-spin shadow-[0_0_20px_rgba(212,175,55,0.3)]"></div>
            </div>
          )}
        </div>

        {/* Подвал */}
        {films.length > 0 && (
          <footer className="mt-16 text-center relative">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-px bg-gradient-to-r from-transparent via-[#d4af37] to-transparent"></div>
            <p className="font-['Cinzel'] text-[#b89b7b] text-sm pt-6">
              Всего фильмов в прокате:{" "}
              <span className="text-[#d4af37] font-bold">{films.length}</span>
            </p>
          </footer>
        )}
      </div>

      {/* Кастомный скроллбар */}
      <style>{`
        ::-webkit-scrollbar {
          width: 14px;
          background: #2c1a15;
        }
        ::-webkit-scrollbar-track {
          background: #3a2821;
          border: 1px solid #6b4f3f;
          box-shadow: inset 0 0 5px rgba(0, 0, 0, 0.5);
        }
        ::-webkit-scrollbar-thumb {
          background: #b89b7b;
          border: 2px solid #6b4f3f;
          background-image: linear-gradient(45deg, #d4af37 25%, transparent 25%,
                                          transparent 50%, #d4af37 50%,
                                          #d4af37 75%, transparent 75%);
          background-size: 10px 10px;
        }
        ::-webkit-scrollbar-thumb:hover {
          background: #d4af37;
          border-color: #b89b7b;
        }
        ::-webkit-scrollbar-corner {
          background: #1a0f0a;
        }
        
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}

export default App;
