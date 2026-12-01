const dateFormatter = new Intl.DateTimeFormat('en-GB', {
  day: '2-digit',
  month: 'short',
  year: 'numeric',
  timeZone: 'Asia/Kolkata',
});

const inr = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});

/** "12 Mar 2026", as on the template's date badges. */
export const formatDate = (date: Date) => dateFormatter.format(date);

export const isoDate = (date: Date) => date.toISOString().slice(0, 10);

/** "₹18,000" */
export const formatInr = (amount: number) => inr.format(amount);

/** Sort helper for collections with an `order` field. */
export const byOrder = <T extends { data: { order: number } }>(a: T, b: T) =>
  a.data.order - b.data.order;
