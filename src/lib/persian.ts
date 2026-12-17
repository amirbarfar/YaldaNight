const PERSIAN_DIGITS = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];

export function toPersianDigits(value: number | string): string {
  return String(value).replace(/\d/g, (digit) => PERSIAN_DIGITS[Number(digit)]);
}

export function padTwoDigitsPersian(value: number): string {
  const padded = String(value).padStart(2, "0");
  return toPersianDigits(padded);
}
