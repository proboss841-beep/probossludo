function escapeRegex(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export function userSearchConditions(value) {
  const query = String(value || "").trim();
  if (!query) return null;

  const conditions = [{ name: new RegExp(escapeRegex(query), "i") }];
  let phoneQuery = query;

  if (/^[+()\d\s-]+$/.test(query)) {
    const digits = query.replace(/\D/g, "");
    const hasCountryCode = /^\s*\+91/.test(query) || (digits.length === 12 && digits.startsWith("91"));
    phoneQuery = hasCountryCode ? digits.slice(2) : digits;
  }

  if (phoneQuery) conditions.push({ phone: new RegExp(escapeRegex(phoneQuery), "i") });
  return conditions;
}
