import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import api from "../services/api";

type Slot = { date: string; time: string; available: number };
type Experience = {
  _id: string;
  title: string;
  description?: string;
  imageUrl?: string;
  price: number;
  slots?: Slot[];
};

// fallback data for demo use
const fallback: Experience = {
  _id: "demo1",
  title: "Desert Safari",
  description: "Experience dunes, sunsets, and traditional camps.",
  imageUrl:
    "https://images.unsplash.com/photo-1544989164-31dc3c645987?q=80&w=1600&auto=format&fit=crop",
  price: 120,
  slots: [
    { date: "2025-11-05", time: "10:00", available: 5 },
    { date: "2025-11-05", time: "16:00", available: 0 },
    { date: "2025-11-06", time: "09:00", available: 2 },
  ],
};

export default function Details() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [exp, setExp] = useState<Experience | null>(null);
  const [loading, setLoading] = useState(true);
  const [selected, setSelected] = useState<Slot | null>(null);

  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const res = await api.get<Experience>(`/experiences/${id}`);
        if (active) setExp(res.data);
      } catch {
        if (active) setExp(fallback);
      } finally {
        if (active) setLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, [id]);

  if (loading) return <div className="p-6">Loading…</div>;
  if (!exp)
    return (
      <div className="p-6">
        Not found.{" "}
        <Link to="/" className="underline">
          Go home
        </Link>
      </div>
    );

  // ✅ Safe access using optional chaining
  const slots = exp.slots ?? [];

  return (
    <main className="mx-auto max-w-5xl p-4 grid lg:grid-cols-2 gap-6">
      <img
        src={exp.imageUrl}
        alt={exp.title}
        className="w-full h-80 object-cover rounded-2xl bg-gray-200"
      />

      <div>
        <h1 className="text-2xl font-semibold mb-2">{exp.title}</h1>
        <p className="text-gray-700 mb-4">
          {exp.description || "No description available."}
        </p>

        <div className="space-y-2 mb-4">
          <div className="font-medium">Available slots</div>

          {slots.length === 0 ? (
            <div className="text-sm text-gray-600">No slots available.</div>
          ) : (
            <div className="grid gap-2">
              {slots.map((s, i) => (
                <button
                  key={i}
                  onClick={() => setSelected(s)}
                  className={`border rounded-lg px-3 py-2 text-left bg-white ${
                    selected === s ? "ring-2 ring-black" : ""
                  }`}
                  disabled={s.available <= 0}
                  title={s.available <= 0 ? "Sold out" : ""}
                >
                  {s.date} • {s.time}{" "}
                  {s.available <= 0 && <span>(Sold out)</span>}
                </button>
              ))}
            </div>
          )}
        </div>

        <button
          className="w-full lg:w-auto px-4 py-2 rounded-xl bg-black text-white disabled:opacity-50"
          disabled={!selected}
          onClick={() =>
            navigate("/checkout", {
              state: {
                id: exp._id,
                slot: selected,
                price: exp.price,
                title: exp.title,
              },
            })
          }
        >
          Continue • ${exp.price}
        </button>

        <div className="mt-3">
          <Link to="/" className="text-sm underline text-gray-600">
            Back to Home
          </Link>
        </div>
      </div>
    </main>
  );
}
