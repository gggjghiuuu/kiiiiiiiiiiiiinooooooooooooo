import type { Kino } from "../Types/data";

interface FilmSuccessProps {
  film: Kino;
  selectedDate: { day: string; time: string };
  selectedSeats: Array<{ row: number; seat: number }>; // массив, а не кортеж с одним элементом
  contacts: { email: string; phone: string };
}

export default function FilmSuccess({
  film,
  selectedDate,
  selectedSeats,
  contacts,
}: FilmSuccessProps) {
  return (
    <div>
      <p>Билеты забронированы</p>
      <p>Таймер на 10 минут</p>
      <span>через 10 минут бронь аннулируется</span>
      <p>Фильм: {film.title}</p>
      <p>
        Дата и время: {selectedDate.day} {selectedDate.time}
      </p>

      {selectedSeats.map((seat, index) => (
        <p key={index}>
          {seat.row + 1} {seat.seat + 1}
        </p>
      ))}

      <p>Email для получения билетов: {contacts.email}</p>
      <p>Телефон: {contacts.phone}</p>
      <p>Билеты отправлены на Вашу почту. Приятного просмотра</p>
    </div>
  );
}
