import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

type Experience = {
  _id: string;
  title: string;
  city: string;
  price: number;
  imageUrl: string;
};

// fallback demo data so the page looks fine even if backend is not ready
const fallback: Experience[] = [
  {
    _id: "demo1",
    title: "Desert Safari",
    city: "Dubai",
    price: 120,
    imageUrl: "https://images.unsplash.com/photo-1544989164-31dc3c645987?q=80&w=1600&auto=format&fit=crop",
  },
  {
    _id: "demo2",
    title: "Scuba Diving",
    city: "Maldives",
    price: 199,
    imageUrl: "https://images.unsplash.com/photo-1520439182211-7db5fc3c0f9b?q=80&w=1600&auto=format&fit=crop",
  },
  {
    _id: "demo3",
    title: "Northern Lights Tour",
    city: "Reykjavík",
    price: 350,
    imageUrl: "https://images.unsplash.com/photo-1444090542259-0af8fa96557e?q=80&w=1600&auto=format&fit=crop",
  },
];

export default function Home() {
  const [items, setItems] = useState<Experience[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const res = await api.get<Experience[]>("/experiences");
        setItems(res.data);
      } catch {
        setItems(fallback);
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  if (loading) return <div className="p-6">Loading experiences…</div>;

  return (
    <main className="mx-auto max-w-6xl p-4">
      <h1 className="text-2xl font-semibold mb-4">Explore experiences</h1>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((x) => (
          <Link
            key={x._id}
            to={`/details/${x._id}`}
            className="border rounded-xl overflow-hidden hover:shadow bg-white"
          >
            <img src={x.imageUrl} alt={x.title} className="h-48 w-full object-cover" />
            <div className="p-3">
              <div className="font-medium">{x.title}</div>
              <div className="text-sm text-gray-600">{x.city}</div>
              <div className="mt-2 font-semibold">${x.price}</div>
            </div>
          </Link>
        ))}
      </div>
    </main>
  );
}
