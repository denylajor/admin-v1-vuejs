export function formatRupiah(value, withPrefix = true, fractionDigits = 0) {
  if (value === null || value === undefined || value === "") {
    return withPrefix ? "Rp 0" : "0";
  }

  const number = Number(value);

  if (Number.isNaN(number)) {
    return withPrefix ? "Rp 0" : "0";
  }

  const formatted = new Intl.NumberFormat("id-ID", {
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
  }).format(number);

  return withPrefix ? `Rp ${formatted}` : formatted;
}

// formatRupiah(1234567.89, true, 2);
