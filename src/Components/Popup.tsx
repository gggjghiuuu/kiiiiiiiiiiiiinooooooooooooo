import { supabase } from "../../supabase";
import type { Kino } from "../Types/data";
import { useState } from "react";
import FilmOrderInfo from "./FilmOrderInfo";
import FilmOrdering from "./FilmOrdering";
import FilmSeats from "./FilmSeats";
import FilmSuccess from "./FilmSuccess";
import FilmShedule from "./FilmShedule";
import type { ScheduleItem } from "./FilmShedule";

interface PopupProps {
  film: Kino | null;
  onClose: () => void;
}

interface SelectedDate {
  date: string;
  time: string;
}

interface Seat {
  row: number;
  seat: number;
}

export default function Popup({ film, onClose }: PopupProps) {
  const [step, setStep] = useState(1);
  const [selectedSchedule, setSelectedSchedule] = useState<ScheduleItem | null>(null);
  const [selectedSeats, setSelectedSeats] = useState<Seat[]>([]);
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  function nextStep() {
    setStep((prev) => prev + 1);
  }

  function prevStep() {
    setStep((prev) => prev - 1);
  }

  function handleScheduleSelect(schedule: ScheduleItem) {
    setSelectedSchedule(schedule);
    nextStep();
  }

  function handleSeatsSelect(seats: Seat[]) {
    setSelectedSeats(seats);
  }

  function handleEmailChange(newEmail: string) {
    setEmail(newEmail);
  }

  function handlePhoneChange(newPhone: string) {
    setPhone(newPhone);
  }

  function showPopupContent() {
    if (!film) return null;

    switch (step) {
      case 1:
        return <FilmShedule film={film} handleClick={handleScheduleSelect} />;
      case 2:
        return <FilmSeats film={film} onSeatsSelect={handleSeatsSelect} />;
      case 3:
        if (!selectedSchedule) return null;
        return (
          <FilmOrderInfo
            film={film}
            selectedDate={{
              date: selectedSchedule.day,
              time: selectedSchedule.time,
            }}
            seats={selectedSeats.map(s => ({ row: s.row, column: s.seat }))}
          />
        );
      case 4:
        return (
          <FilmOrdering
            onEmailChange={handleEmailChange}
            onPhoneChange={handlePhoneChange}
          />
        );
      case 5:
        if (!selectedSchedule) return null;
        return (
          <FilmSuccess
            film={film}
            selectedDate={{
              day: selectedSchedule.day,
              time: selectedSchedule.time,
            }}
            selectedSeats={selectedSeats}
            contacts={{ email, phone }}
          />
        );
      default:
        return <FilmShedule film={film} handleClick={handleScheduleSelect} />;
    }
  }

  async function sendOrder() {
    if (!film || !selectedSchedule) return;

    const orderData = {
      filmName: film.title,
      filmRow: selectedSeats.map(s => s.row),
      filmColumn: selectedSeats.map(s => s.seat),
      date: selectedSchedule.day,
      time: selectedSchedule.time,
      phone: phone,
      email: email,
      filmPrice: film.price,
    };

    const { error } = await supabase.from("KINO-order").insert(orderData);
    
    if (!error) {
      onClose();
    } else {
      console.error("Error sending order:", error);
    }
  }

  if (!film) return null;

  return (
    <div className="fixed inset-0 bg-[#1a0f0a]/95 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div
        className="bg-[#2c1a15] border-3 border-[#b89b7b] shadow-2xl w-full max-w-2xl relative max-h-[90vh] overflow-y-auto"
        style={{
          boxShadow:
            "0 0 0 2px #4a3429, 0 20px 40px -10px rgba(0,0,0,0.9), inset 0 0 30px rgba(0,0,0,0.7)",
        }}>
        <div className="absolute -top-4 left-5 text-4xl opacity-30 rotate-12 select-none">
          ⚙️
        </div>
        <div className="absolute -bottom-4 right-5 text-4xl opacity-30 -rotate-12 select-none">
          🎭
        </div>

        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-9 h-9 flex items-center justify-center bg-[#4a3429] border-2 border-[#b89b7b] text-[#e4d5c3] hover:bg-[#6b4f3f] hover:border-[#d4af37] hover:text-white transition-all duration-300 hover:rotate-90 z-10 text-xl font-bold">
          ✕
        </button>

        <div className="p-6 flex flex-col items-center justify-center text-center">
          {showPopupContent()}
        </div>

        <div className="border-t-2 border-[#6b4f3f] p-6 relative">
          {step === 5 ? (
            <button
              onClick={sendOrder}
              className="w-full bg-[#2c5a2c] hover:bg-[#3d6b3d] border-2 border-[#6b8f6b] hover:border-[#b89b7b] text-[#e4d5c3] font-cinzel font-bold py-3 px-8 uppercase tracking-wider transition-all duration-300 hover:shadow-lg"
              style={{ boxShadow: "0 4px 6px rgba(0,0,0,0.3)" }}>
              Заказать
            </button>
          ) : (
            <div className="flex gap-3">
              {step > 1 && (
                <button
                  onClick={prevStep}
                  className="flex-1 bg-[#4a3429] hover:bg-[#6b4f3f] border-2 border-[#6b4f3f] hover:border-[#b89b7b] text-[#e4d5c3] hover:text-white font-cinzel font-bold py-3 px-8 uppercase tracking-wider transition-all duration-300">
                  ← Назад
                </button>
              )}
              <button
                onClick={nextStep}
                disabled={step === 2 && selectedSeats.length === 0}
                className={`flex-1 bg-[#b89b7b] hover:bg-[#d4af37] border-2 border-[#d4af37] hover:border-[#e4d5c3] text-[#1a0f0a] font-cinzel font-bold py-3 px-8 uppercase tracking-wider transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 ${
                  step === 2 && selectedSeats.length === 0 ? 'opacity-50 cursor-not-allowed' : ''
                }`}
                style={{ boxShadow: "0 4px 6px rgba(0,0,0,0.3)" }}>
                Далее →
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}