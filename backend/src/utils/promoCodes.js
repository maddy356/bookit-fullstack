export function validatePromo(code, price) {
  const p = Number(price ?? 0);
  if (!code) return { ok: false, price: p, message: "Code required" };

  const upper = String(code).trim().toUpperCase();
  if (upper === "SAVE10") {
    return { ok: true, price: Math.max(0, Math.round(p * 0.9)) };
  }
  if (upper === "FLAT100") {
    return { ok: true, price: Math.max(0, p - 100) };
  }
  return { ok: false, price: p, message: "Invalid code" };
}
