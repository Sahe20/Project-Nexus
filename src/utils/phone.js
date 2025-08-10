// simple phone formatting + validation
export function formatPhone(raw = '') {
  // strip non-digits and plus
  const s = raw.replace(/[^\d+]/g, '');
  // if starts with +, keep it
  if (s.startsWith('+')) {
    // show + and split rest in 3-3-4 groups
    const rest = s.slice(1);
    if (rest.length <= 3) return `+${rest}`;
    if (rest.length <= 6) return `+${rest.slice(0,3)} ${rest.slice(3)}`;
    return `+${rest.slice(0,3)} ${rest.slice(3,6)} ${rest.slice(6)}`;
  } else {
    // no +, just group by 3/4 from left
    if (s.length <= 3) return s;
    if (s.length <= 6) return `${s.slice(0,3)} ${s.slice(3)}`;
    return `${s.slice(0,3)} ${s.slice(3,6)} ${s.slice(6)}`;
  }
}

export function isValidPhone(raw = '') {
  const digits = raw.replace(/\D/g, '');
  // accept between 6 and 15 digits (covers local & intl)
  return digits.length >= 6 && digits.length <= 15;
}
