interface FilmOrderInfoProps {
  film: {
    title: string;
    price: number;
  };
  selectedDate: {
    date: string;
    time: string;
  };
  seats: Array<{ row: number; column: number }>;
}

export default function FilmOrderInfo({ film, selectedDate, seats }: FilmOrderInfoProps) {
  const totalPrice = film.price * seats.length;

  return (
    <div
      className="max-w-2xl mx-auto bg-[#2c1a15] border-2 border-[#b89b7b] p-6 m-4 relative before:absolute before:inset-0 before:bg-radial-gradient before:from-[#b48246]/10 before:to-transparent before:pointer-events-none"
      style={{
        boxShadow:
          "0 10px 25px -5px rgba(0,0,0,0.8), 0 0 0 1px #6b4f3f inset, 0 0 0 2px #3a2821 inset",
      }}>
      
      {/* Заголовок */}
      <h2
        className="font-cinzel font-bold text-2xl text-[#e4d5c3] uppercase tracking-wider mb-6 pb-2 border-b border-[#6b4f3f]"
        style={{ textShadow: "2px 2px 4px rgba(0,0,0,0.5)" }}>
        📋 Информация о заказе
      </h2>

      {/* Детали заказа */}
      <div className="space-y-4 mb-6">
        {/* Фильм */}
        <div className="bg-[#4a3429] border border-[#b89b7b] p-4">
          <div className="flex justify-between items-center">
            <span className="text-[#b89b7b] font-cinzel text-sm uppercase tracking-wider">
              Фильм
            </span>
            <span className="text-[#e4d5c3] font-semibold text-lg">
              {film.title}
            </span>
          </div>
        </div>

        {/* Дата и время */}
        <div className="bg-[#4a3429] border border-[#b89b7b] p-4">
          <div className="flex justify-between items-center">
            <span className="text-[#b89b7b] font-cinzel text-sm uppercase tracking-wider">
              Дата и время
            </span>
            <span className="text-[#e4d5c3] font-semibold">
              {selectedDate.date} в {selectedDate.time}
            </span>
          </div>
        </div>

        {/* Места */}
        <div className="bg-[#4a3429] border border-[#b89b7b] p-4">
          <div className="flex justify-between items-start mb-3">
            <span className="text-[#b89b7b] font-cinzel text-sm uppercase tracking-wider">
              Выбранные места
            </span>
            <span className="text-[#e4d5c3] font-semibold">
              {seats.length} {seats.length === 1 ? 'место' : seats.length < 5 ? 'места' : 'мест'}
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {seats.map((seat, index) => (
              <div
                key={index}
                className="bg-[#6b4f3f] border border-[#d4af37] px-3 py-1 text-[#e4d5c3] text-sm font-medium"
                style={{
                  boxShadow: "0 2px 4px rgba(0,0,0,0.3), 0 0 0 1px #3a2821 inset",
                }}>
                Ряд {seat.row + 1}, Место {seat.column + 1}
              </div>
            ))}
          </div>
        </div>

        {/* Цена */}
        <div className="bg-gradient-to-r from-[#4a3429] to-[#6b4f3f] border-2 border-[#d4af37] p-4">
          <div className="flex justify-between items-center">
            <span className="text-[#e4d5c3] font-cinzel text-lg uppercase tracking-wider">
              Итого к оплате
            </span>
            <span className="text-[#d4af37] font-bold text-2xl">
              {totalPrice} ₽
            </span>
          </div>
          <div className="text-[#b89b7b] text-sm mt-2">
            Цена за билет: {film.price} ₽ × {seats.length} = {totalPrice} ₽
          </div>
        </div>
      </div>

      {/* Декоративный элемент */}
      <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-16 h-1 bg-gradient-to-r from-transparent via-[#d4af37] to-transparent"></div>
    </div>
  );
}