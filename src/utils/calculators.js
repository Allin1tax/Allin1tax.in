export function inr(v) {
  const num = Number.isNaN(v) || v === null || v === undefined ? 0 : Number(v);
  return '₹' + num.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function parseDateUTC(v) {
  if (!v) return null;
  const p = v.split('-');
  if (p.length !== 3) return null;
  return Date.UTC(+p[0], +p[1] - 1, +p[2]);
}

export function getDefaultGstDates() {
  const n = new Date();
  const y = n.getFullYear();
  const m = n.getMonth();
  const dueD = new Date(Date.UTC(y, m, 20));
  return {
    due: dueD.toISOString().slice(0, 10),
    filed: n.toISOString().slice(0, 10),
  };
}

export const TDS_DATA = {
  '194C_ind': { sec: 'Sec 194C', name: 'Contractor (Ind/HUF)', rate: 1, thresh: '₹30k single / ₹1L annual', label: '194C - Contractor: Individual / HUF (1%)' },
  '194C_oth': { sec: 'Sec 194C', name: 'Contractor (Co/Firm)', rate: 2, thresh: '₹30k single / ₹1L annual', label: '194C - Contractor: Company / Firm (2%)' },
  '194J_tech': { sec: 'Sec 194J', name: 'Technical Services', rate: 2, thresh: '₹30,000 / FY', label: '194J - Technical Services & Call Center (2%)' },
  '194J_prof': { sec: 'Sec 194J', name: 'Professional & Royalty', rate: 10, thresh: '₹30,000 / FY', label: '194J - Professional Fees & Royalty (10%)' },
  '194I_plant': { sec: 'Sec 194I', name: 'Rent - Plant & Machinery', rate: 2, thresh: '₹2,40,000 / FY', label: '194I - Rent on Plant & Machinery (2%)' },
  '194I_land': { sec: 'Sec 194I', name: 'Rent - Land & Building', rate: 10, thresh: '₹2,40,000 / FY', label: '194I - Rent on Land, Building & Furniture (10%)' },
  '194H': { sec: 'Sec 194H', name: 'Commission & Brokerage', rate: 2, thresh: '₹15,000 / FY', label: '194H - Commission & Brokerage (2%)' },
  '194Q': { sec: 'Sec 194Q', name: 'Purchase of Goods', rate: 0.1, thresh: '> ₹50 Lakhs', label: '194Q - Purchase of Goods > ₹50 Lakhs (0.1%)' },
  '194A': { sec: 'Sec 194A', name: 'Interest non-securities', rate: 10, thresh: '₹40,000 / FY', label: '194A - Interest Other Than Securities (10%)' },
  '194DA': { sec: 'Sec 194DA', name: 'Life Insurance Maturity', rate: 5, thresh: '₹1,00,000 / FY', label: '194DA - Life Insurance Policy Maturity (5%)' },
};

export function computeNewRegimeTax(income, isSalaried) {
  const stdDed = isSalaried ? 75000 : 0;
  const taxable = Math.max(0, income - stdDed);

  if (taxable <= 700000) {
    return { tax: 0, taxable };
  }

  let t = 0;
  if (taxable > 300000) t += Math.min(taxable - 300000, 400000) * 0.05;
  if (taxable > 700000) t += Math.min(taxable - 700000, 300000) * 0.1;
  if (taxable > 1000000) t += Math.min(taxable - 1000000, 200000) * 0.15;
  if (taxable > 1200000) t += Math.min(taxable - 1200000, 300000) * 0.2;
  if (taxable > 1500000) t += (taxable - 1500000) * 0.3;

  return { tax: t * 1.04, taxable };
}

export function computeOldRegimeTax(income, isSalaried, d80c, d80d, dHome) {
  const stdDed = isSalaried ? 50000 : 0;
  const totalDed = stdDed + Math.min(150000, d80c) + Math.min(100000, d80d) + Math.min(200000, dHome);
  const taxable = Math.max(0, income - totalDed);

  if (taxable <= 500000) {
    return { tax: 0, taxable };
  }

  let t = 0;
  if (taxable > 250000) t += Math.min(taxable - 250000, 250000) * 0.05;
  if (taxable > 500000) t += Math.min(taxable - 500000, 500000) * 0.2;
  if (taxable > 1000000) t += (taxable - 1000000) * 0.3;

  return { tax: t * 1.04, taxable };
}
