export default function Header() {

  const user =
    JSON.parse(localStorage.getItem("user")) || {};

  return (
    <div className="flex justify-between items-center mb-8">

      <div>

        <h1 className="text-4xl font-bold text-slate-800">
          Welcome, {user.name || "User"} 👋
        </h1>

        <p className="text-slate-500 mt-2 font-medium">
          AI Powered Food Recognition & Nutrition
        </p>

      </div>

      <div className="flex items-center gap-4">

        <div className="bg-white px-5 py-3 rounded-xl border border-slate-200 shadow-sm">
          <p className="text-slate-700 font-semibold">
            {new Date().toLocaleDateString()}
          </p>
        </div>

      </div>

    </div>
  );
}