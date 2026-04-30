import { useState } from "react";
import type { Kino } from "../Types/data";

interface FilmSeatsProp {
  film: Kino | null;
  onSeatsSelect?: (seats: Array<{ row: number; seat: number }>) => void;
}

interface Seat {
  row: number;
  seat: number;
}

export default function FilmSeats({ film, onSeatsSelect }: FilmSeatsProp) {
  const seatPlan = [
    [false, false, false, false, false],
    [false, false, false, false, false],
    [false, false, false, false, false],
    [false, false, false, false, false],
    [false, false, false, false, false],
  ];

  const [selectedSeats, setSelectedSeats] = useState<Seat[]>([]);

  function toggleSeat(row: number, seat: number, isTaken: boolean) {
    if (isTaken) return;
    
    setSelectedSeats((prev) => {
      const foundSeat = prev.find((s) => s.row === row && s.seat === seat);
      let newSeats: Seat[];
      
      if (foundSeat) {
        newSeats = prev.filter((s) => !(s.row === row && s.seat === seat));
      } else {
        newSeats = [...prev, { row, seat }];
      }
      
      onSeatsSelect?.(newSeats);
      return newSeats;
    });
  }

  return (
    <div
      className="max-w-2xl mx-auto bg-[#2c1a15] border-2 border-[#b89b7b] p-6 m-4 relative before:absolute before:inset-0 before:bg-radial-gradient before:from-[#b48246]/10 before:to-transparent before:pointer-events-none"
      style={{
        boxShadow:
          "0 10px 25px -5px rgba(0,0,0,0.8), 0 0 0 1px #6b4f3f inset, 0 0 0 2px #3a2821 inset",
      }}>
      <div className="mb-8 text-center">
        <div className="w-3/4 h-2 bg-gradient-to-r from-transparent via-[#b89b7b] to-transparent mx-auto mb-2"></div>
        <p className="text-[#b89b7b] text-sm uppercase tracking-wider font-cinzel">
          Экран
        </p>
      </div>

      <h2
        className="font-cinzel font-bold text-2xl text-[#e4d5c3] uppercase tracking-wider mb-6 pb-2 border-b border-[#6b4f3f]"
        style={{ textShadow: "2px 2px 4px rgba(0,0,0,0.5)" }}>
        🎫 Выберите места
      </h2>

      <div className="space-y-2 mb-6">
        {seatPlan.map((row, rowIndex) => (
          <div key={rowIndex} className="flex justify-center gap-2">
            {row.map((seat, seatIndex) => {
              const isSelected = selectedSeats.some(
                (s) => s.row === rowIndex && s.seat === seatIndex
              );
              
              return (
                <button
                  onClick={() => toggleSeat(rowIndex, seatIndex, seat)}
                  key={`${rowIndex}-${seatIndex}`}
                  className={`w-10 h-10 border text-[#e4d5c3] 
                           hover:border-[#d4af37] hover:text-white 
                           hover:scale-110 hover:shadow-lg hover:shadow-[#d4af37]/20
                           transition-all duration-300 cursor-pointer
                           flex items-center justify-center text-sm font-medium
                           relative before:absolute before:inset-0 before:bg-radial-gradient before:from-[#b48246]/10 before:to-transparent before:pointer-events-none
                           ${isSelected 
                             ? 'bg-[#6b4f3f] border-[#d4af37]' 
                             : 'bg-[#4a3429] border-[#b89b7b] hover:bg-[#6b4f3f]'}`}
                  style={{
                    boxShadow:
                      "0 2px 5px rgba(0,0,0,0.5), 0 0 0 1px #3a2821 inset",
                  }}>
                  {seatIndex + 1}
                </button>
              );
            })}
          </div>
        ))}
      </div>

      <div className="flex justify-center gap-6 pt-4 border-t border-[#6b4f3f]">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-[#4a3429] border border-[#b89b7b]"></div>
          <span className="text-[#b89b7b] text-sm">Свободно</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-[#6b4f3f] border border-[#d4af37]"></div>
          <span className="text-[#b89b7b] text-sm">Выбрано</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 bg-[#2c1a15] border border-[#6b4f3f] opacity-50"></div>
          <span className="text-[#b89b7b] text-sm">Занято</span>
        </div>
      </div>

      <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-16 h-1 bg-gradient-to-r from-transparent via-[#d4af37] to-transparent"></div>
    </div>
  );
}