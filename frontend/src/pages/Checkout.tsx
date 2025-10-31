import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import api from "../services/api";

type NavState = {
  id: string;
  title: string;
  price: number;
  slot: { date: string; time: string; available: number };
};

export default function Checkout() {
  const { state } = useLocation() as { state: NavState | null };
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", promo: "" });
  const [submitting, setSubmitting] = useState(false);
  const [price, setPrice] = useState<number>(state?.price ?? 0);

  const applyPromo = async () => {
    try {
      const res = await api.post<{ ok: boolean; price: number; message?: string }>("/promo/validate", {
        code: form.promo,
        price,
      });
      if (res.data.ok) setPrice(res.data.price);
      else alert(res.data.message || "Invalid code");
    } catch {
      alert("Promo check failed");
    }
  };

  const submit = async () => {
    if (!form.name || !form.email) return alert("Name and email required");
    setSubmitting(true);
    try {
      const res = await api.post("/bookings", {
        experienceId: state?.id,
        slot: state?.slot,
        customer: { name: form.name, email: form.email },
        price,
      });
      navigate("/result", { state: { ok: true, ref: (res.data as any).ref } });
    } catch (e: any) {
      navigate("/result", { state: { ok: false, error: e?.message || "Booking failed" } });
    } finally {
      setSubmitting(false);
    }
  };

  if (!state) return <div className="p-6">Nothing to checkout.</div>;

  return (
    <main className="mx-auto max-w-3xl p-4 space-y-4">
      <h1 className="text-2xl font-semibold">Checkout</h1>
      <div className="border rounded-xl p-4 bg-white">
        <div className="font-medium">{state.title}</div>
        <div className="text-sm text-gray-600">{state.slot?.date} • {state.slot?.time}</div>
        <div className="mt-2 font-semibold">${price}</div>
      </div>

      <div className="grid gap-3">
        <input className="border rounded-lg px-3 py-2 bg-white" placeholder="Full name"
               value={form.name} onChange={e=>setForm({...form, name:e.target.value})}/>
        <input className="border rounded-lg px-3 py-2 bg-white" placeholder="Email"
               value={form.email} onChange={e=>setForm({...form, email:e.target.value})}/>
        <div className="flex gap-2">
          <input className="border rounded-lg px-3 py-2 flex-1 bg-white" placeholder="Promo code"
                 value={form.promo} onChange={e=>setForm({...form, promo:e.target.value})}/>
          <button type="button" onClick={applyPromo} className="px-3 py-2 rounded-lg border bg-white">Apply</button>
        </div>
      </div>

      <button
        onClick={submit}
        disabled={submitting}
        className="px-4 py-2 rounded-xl bg-black text-white disabled:opacity-50"
      >
        {submitting ? "Processing…" : "Pay & Book"}
      </button>
    </main>
  );
}
