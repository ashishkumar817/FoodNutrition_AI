function Card({ title, children, className = "" }) {
  return (
    <div
      className={`bg-white border border-slate-200/80 rounded-2xl shadow-sm hover:shadow-md hover:scale-[1.01] hover:border-slate-300 transition-all duration-300 p-6 ${className}`}
    >
      {title && (
        <h2 className="text-xl font-bold text-slate-800 mb-5">
          {title}
        </h2>
      )}

      {children}
    </div>
  );
}

export default Card;