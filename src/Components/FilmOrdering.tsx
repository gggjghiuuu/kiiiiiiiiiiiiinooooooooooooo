import { useState } from "react";

interface FilmOrderingProps {
  onEmailChange?: (email: string) => void;
  onPhoneChange?: (phone: string) => void;
}

export default function FilmOrdering({
  onEmailChange,
  onPhoneChange,
}: FilmOrderingProps) {
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [emailError, setEmailError] = useState("");
  const [phoneError, setPhoneError] = useState("");

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePhone = (phone: string) => {
    const phoneRegex = /^[\d\s\+\-\(\)]{10,}$/;
    return phoneRegex.test(phone);
  };

  const handleEmailChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const newEmail = event.target.value;
    setEmail(newEmail);

    if (newEmail && !validateEmail(newEmail)) {
      setEmailError("Введите корректный email");
    } else {
      setEmailError("");
    }

    onEmailChange?.(newEmail);
  };

  const handlePhoneChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const newPhone = event.target.value;
    setPhone(newPhone);

    if (newPhone && !validatePhone(newPhone)) {
      setPhoneError("Введите корректный номер телефона");
    } else {
      setPhoneError("");
    }

    onPhoneChange?.(newPhone);
  };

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
        📞 Контактная информация
      </h2>

      {/* Форма */}
      <div className="space-y-6 mb-6">
        {/* Email поле */}
        <div className="space-y-2">
          <label
            htmlFor="email"
            className="block text-[#b89b7b] font-cinzel text-sm uppercase tracking-wider">
            Email для получения билетов
          </label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#b89b7b] text-lg">
              📧
            </span>
            <input
              id="email"
              type="email"
              value={email}
              onChange={handleEmailChange}
              placeholder="your@email.com"
              className="w-full pl-10 pr-4 py-3 bg-[#4a3429] border-2 border-[#b89b7b] text-[#e4d5c3] placeholder-[#8b7355] focus:outline-none focus:border-[#d4af37] transition-colors duration-300"
              style={{
                boxShadow: "0 2px 5px rgba(0,0,0,0.5), 0 0 0 1px #3a2821 inset",
              }}
            />
          </div>
          {emailError && (
            <p className="text-red-400 text-sm mt-1 flex items-center gap-1">
              <span>⚠️</span> {emailError}
            </p>
          )}
          {!emailError && email && (
            <p className="text-green-400 text-sm mt-1 flex items-center gap-1">
              <span>✓</span> Email корректен
            </p>
          )}
        </div>

        {/* Телефон поле */}
        <div className="space-y-2">
          <label
            htmlFor="phone"
            className="block text-[#b89b7b] font-cinzel text-sm uppercase tracking-wider">
            Номер телефона
          </label>
          <div className="relative">
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-[#b89b7b] text-lg">
              📱
            </span>
            <input
              id="phone"
              type="tel"
              value={phone}
              onChange={handlePhoneChange}
              placeholder="+7 (999) 123-45-67"
              className="w-full pl-10 pr-4 py-3 bg-[#4a3429] border-2 border-[#b89b7b] text-[#e4d5c3] placeholder-[#8b7355] focus:outline-none focus:border-[#d4af37] transition-colors duration-300"
              style={{
                boxShadow: "0 2px 5px rgba(0,0,0,0.5), 0 0 0 1px #3a2821 inset",
              }}
            />
          </div>
          {phoneError && (
            <p className="text-red-400 text-sm mt-1 flex items-center gap-1">
              <span>⚠️</span> {phoneError}
            </p>
          )}
          {!phoneError && phone && (
            <p className="text-green-400 text-sm mt-1 flex items-center gap-1">
              <span>✓</span> Телефон корректен
            </p>
          )}
        </div>

        {/* Информационная панель */}
        <div className="bg-[#4a3429] border border-[#b89b7b] p-4 mt-4">
          <div className="flex items-start gap-3">
            <span className="text-[#d4af37] text-xl">ℹ️</span>
            <div className="text-[#b89b7b] text-sm">
              <p className="mb-2">
                Билеты будут отправлены на указанный email.
              </p>
              <p>Телефон нужен для связи в случае изменений в расписании.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Декоративные элементы */}
      <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-16 h-1 bg-gradient-to-r from-transparent via-[#d4af37] to-transparent"></div>

      {/* Угловые украшения */}
      <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-[#d4af37]"></div>
      <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-[#d4af37]"></div>
      <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-[#d4af37]"></div>
      <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-[#d4af37]"></div>
    </div>
  );
}
