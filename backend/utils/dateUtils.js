function addDays(date, days) {
  const d = new Date(date);
  d.setDate(d.getDate() + days);
  return d;
}

function addMonths(date, months) {
  const d = new Date(date);
  const day = d.getDate();
  d.setMonth(d.getMonth() + months);
  // handle month overflow for end-of-month
  if (d.getDate() < day) {
    d.setDate(0); // last day of previous month
  }
  return d;
}

module.exports = { addDays, addMonths };
