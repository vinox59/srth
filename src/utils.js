// Local-date helpers (avoid the UTC off-by-one that toISOString() causes in IST mornings)
export const toISODate = (d = new Date()) => {
  const offset = d.getTimezoneOffset();
  return new Date(d.getTime() - offset * 60000).toISOString().slice(0, 10);
};

export const nightsBetween = (checkIn, checkOut) => {
  if (!checkIn || !checkOut) return 0;
  const n = Math.round((new Date(checkOut) - new Date(checkIn)) / 86400000);
  return n > 0 ? n : 0;
};

export const formatINR = (n) => new Intl.NumberFormat('en-IN').format(n);

export const formatDate = (iso) =>
  iso
    ? new Date(iso + 'T00:00:00').toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
    : '';
