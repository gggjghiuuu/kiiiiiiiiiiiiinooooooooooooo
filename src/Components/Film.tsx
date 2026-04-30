// Film.tsx
interface UFilmProps {
  image: string;
  title: string;
  toClick: () => void;
}

export default function Film({ image, title, toClick }: UFilmProps) {
  return (
    <div
      onClick={toClick}
      className="max-w-sm rounded-none overflow-hidden shadow-2xl bg-[#2c1a15] border-2 border-[#b89b7b] hover:border-[#d4af37] cursor-pointer transition-all duration-300 hover:scale-105 m-4 relative before:absolute before:inset-0 before:bg-radial-gradient before:from-[#b48246]/10 before:to-transparent before:pointer-events-none group"
      style={{
        boxShadow:
          "0 10px 25px -5px rgba(0,0,0,0.8), 0 0 0 1px #6b4f3f inset, 0 0 0 2px #3a2821 inset",
      }}>
      <img
        src={image}
        alt={title}
        className="w-full h-64 object-cover border-b-2 border-[#b89b7b] sepia-[0.3] contrast-[1.2] group-hover:border-[#d4af37] transition-colors"
      />
      <div className="px-6 py-4 relative">
        <h3
          className="font-cinzel font-semibold text-xl mb-2 text-[#e4d5c3] tracking-wider"
          style={{ textShadow: "2px 2px 4px rgba(0,0,0,0.5)" }}>
          {title}
        </h3>
        <p className="text-[#b89b7b] italic text-base">
          Нажмите для подробной информации
        </p>
      </div>
    </div>
  );
}
