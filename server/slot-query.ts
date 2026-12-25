export function parseSlotQuery(date: unknown, specialistId: unknown) {
  if (typeof date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(date))
    return null;
  const parsed = new Date(date + "T00:00:00Z");
  if (
    Number.isNaN(parsed.getTime()) ||
    parsed.toISOString().slice(0, 10) !== date
  )
    return null;
  if (typeof specialistId !== "string" || !/^[1-9]\d*$/.test(specialistId))
    return null;
  const id = Number(specialistId);
  return Number.isSafeInteger(id) ? { date, specialistId: id } : null;
}
