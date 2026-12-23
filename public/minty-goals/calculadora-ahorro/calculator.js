// El cálculo se realiza en centavos para evitar errores de redondeo.
export function monthlyContribution(target, saved, months) {
  if (!Number.isFinite(target) || !Number.isFinite(saved) || target <= 0 || target > 1e9 || saved < 0 || saved > 1e9 || !Number.isInteger(months) || months < 1 || months > 600) {
    throw new RangeError('Introduce una meta, ahorro inicial y plazo válidos.');
  }
  const remaining = Math.max(0, Math.round(target * 100) - Math.round(saved * 100));
  return { remaining: remaining / 100, monthly: Math.ceil(remaining / months) / 100 };
}

if (typeof document !== 'undefined') {
  const form = document.getElementById('saving-form');
  const currency = new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN' });
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const target = document.getElementById('target').valueAsNumber;
    const saved = document.getElementById('saved').valueAsNumber;
    const months = document.getElementById('months').valueAsNumber;
    const { remaining, monthly } = monthlyContribution(target, saved, months);
    document.getElementById('monthly').textContent = currency.format(monthly);
    document.getElementById('remaining').textContent = remaining === 0
      ? 'Ya alcanzaste tu meta.'
      : 'Te faltan ' + currency.format(remaining) + ' MXN para alcanzar tu meta en ' + months + (months === 1 ? ' mes.' : ' meses.');
  });
}
