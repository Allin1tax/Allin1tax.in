import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import PageHeader from '../components/PageHeader';
import {
  inr,
  parseDateUTC,
  getDefaultGstDates,
  TDS_DATA,
  computeNewRegimeTax,
  computeOldRegimeTax,
} from '../utils/calculators';
import { CONTACT_PHONE, CONTACT_TEL } from '../data/siteData';

const TOOL_TABS = [
  {
    id: 'gst',
    label: 'GST Calculator',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <circle cx="12" cy="12" r="10" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
  {
    id: 'latefee',
    label: 'Late Fee & Interest (Sec 47/50)',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <rect x="3" y="4" width="18" height="18" rx="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
      </svg>
    ),
  },
  {
    id: 'tds',
    label: 'TDS Rate & Deduction',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
      </svg>
    ),
  },
  {
    id: 'regime',
    label: 'New vs Old Tax Regime',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <line x1="12" y1="1" x2="12" y2="23" />
        <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
      </svg>
    ),
  },
  {
    id: 'hra',
    label: 'HRA Exemption (10(13A))',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
  },
  {
    id: 'emi',
    label: 'Business Loan & EMI',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
        <rect x="2" y="5" width="20" height="14" rx="2" />
        <line x1="2" y1="10" x2="22" y2="10" />
      </svg>
    ),
  },
];

const GST_SLABS = [0, 3, 5, 12, 18, 28];

const CopyIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
    <rect x="9" y="9" width="13" height="13" rx="2" />
    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
  </svg>
);

const PrintIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
    <polyline points="6 9 6 2 18 2 18 9" />
    <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
    <rect x="6" y="14" width="12" height="8" />
  </svg>
);

export default function ToolsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialTab = searchParams.get('tab');
  const validTab = TOOL_TABS.some((t) => t.id === initialTab) ? initialTab : 'gst';
  const [activeTab, setActiveTab] = useState(validTab);

  // Toast state
  const [toastMsg, setToastMsg] = useState('');
  const [toastOpen, setToastOpen] = useState(false);
  const toastTimerRef = useRef(null);

  useEffect(() => {
    document.title = 'Free Accounting & Tax Calculators | All in 1 Accounting Solutions';
  }, []);

  useEffect(() => {
    if (initialTab && TOOL_TABS.some((t) => t.id === initialTab)) {
      setActiveTab(initialTab);
    }
  }, [initialTab]);

  const showToast = (msg) => {
    setToastMsg(msg);
    setToastOpen(true);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToastOpen(false), 2300);
  };

  const copyText = (text, successMsg) => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast(successMsg));
    } else {
      showToast(successMsg);
    }
  };

  const handleSelectTab = (id) => {
    setActiveTab(id);
    setSearchParams({ tab: id }, { replace: true });
  };

  // --- Tool 1: GST State ---
  const [gstMode, setGstMode] = useState('add');
  const [gstAmount, setGstAmount] = useState('10000');
  const [gstSlab, setGstSlab] = useState(18);
  const [gstCustomRate, setGstCustomRate] = useState('');
  const [gstSupplyType, setGstSupplyType] = useState('intra');

  const gstCalc = useMemo(() => {
    const amt = parseFloat(gstAmount) || 0;
    const rate =
      gstCustomRate !== '' && !Number.isNaN(parseFloat(gstCustomRate))
        ? parseFloat(gstCustomRate)
        : gstSlab;
    const isIntra = gstSupplyType === 'intra';

    let base = 0;
    let tax = 0;
    let total = 0;

    if (gstMode === 'add') {
      base = amt;
      tax = base * (rate / 100);
      total = base + tax;
    } else {
      total = amt;
      base = total / (1 + rate / 100);
      tax = total - base;
    }

    return {
      rate,
      isIntra,
      base,
      tax,
      total,
      cgst: isIntra ? tax / 2 : 0,
      sgst: isIntra ? tax / 2 : 0,
      igst: !isIntra ? tax : 0,
      headlineVal: gstMode === 'add' ? total : base,
    };
  }, [gstMode, gstAmount, gstSlab, gstCustomRate, gstSupplyType]);

  // --- Tool 2: Late Fee State ---
  const defaultDates = useMemo(() => getDefaultGstDates(), []);
  const [retType, setRetType] = useState('3b');
  const [retKind, setRetKind] = useState('normal');
  const [turnoverCap, setTurnoverCap] = useState('2000');
  const [dueDate, setDueDate] = useState(defaultDates.due);
  const [filedDate, setFiledDate] = useState(defaultDates.filed);
  const [cashTax, setCashTax] = useState('');
  const [paidDate, setPaidDate] = useState('');

  const lateFeeCalc = useMemo(() => {
    const is3b = retType === '3b';
    const isNil = retKind === 'nil';
    const tDue = parseDateUTC(dueDate);
    const tFiled = parseDateUTC(filedDate);

    if (!tDue || !tFiled) {
      return { is3b, days: 0, cgstFee: 0, sgstFee: 0, totalFee: 0, interest: 0, total: 0 };
    }

    const days = Math.max(0, Math.round((tFiled - tDue) / 86400000));
    const cap = isNil ? 500 : +turnoverCap;
    const perDay = isNil ? 20 : 50;
    const totalFee = Math.min(days * perDay, cap);
    const cgstFee = totalFee / 2;
    const sgstFee = totalFee / 2;

    let interest = 0;
    const tax = Math.max(0, parseFloat(cashTax) || 0);
    if (is3b && tax > 0) {
      const tPaid = parseDateUTC(paidDate) || tFiled;
      const intDays = Math.max(0, Math.round((tPaid - tDue) / 86400000));
      interest = (tax * 0.18 * intDays) / 365;
    }

    return { is3b, days, cgstFee, sgstFee, totalFee, interest, total: totalFee + interest };
  }, [retType, retKind, turnoverCap, dueDate, filedDate, cashTax, paidDate]);

  const handleResetLate = () => {
    const fresh = getDefaultGstDates();
    setRetType('3b');
    setRetKind('normal');
    setTurnoverCap('2000');
    setDueDate(fresh.due);
    setFiledDate(fresh.filed);
    setCashTax('');
    setPaidDate('');
    showToast('Calculator parameters reset');
  };

  // --- Tool 3: TDS State ---
  const [tdsSecKey, setTdsSecKey] = useState('194C_ind');
  const [tdsAmount, setTdsAmount] = useState('50000');
  const [tdsPanStatus, setTdsPanStatus] = useState('pan_valid');
  const [tdsInvoiceDate, setTdsInvoiceDate] = useState(defaultDates.filed);

  const tdsCalc = useMemo(() => {
    const item = TDS_DATA[tdsSecKey] || TDS_DATA['194J_prof'];
    const gross = parseFloat(tdsAmount) || 0;
    const rate = tdsPanStatus === 'pan_valid' ? item.rate : 20.0;
    const tax = gross * (rate / 100);
    const net = Math.max(0, gross - tax);

    let depositDue = '7th of Next Month';
    if (tdsInvoiceDate) {
      const parts = tdsInvoiceDate.split('-');
      if (parts.length === 3 && parseInt(parts[1], 10) === 3) {
        depositDue = '30 April (March Deduction)';
      }
    }

    return { item, gross, rate, tax, net, depositDue };
  }, [tdsSecKey, tdsAmount, tdsPanStatus, tdsInvoiceDate]);

  // --- Tool 4: Tax Regime State ---
  const [taxIncome, setTaxIncome] = useState('950000');
  const [taxCategory, setTaxCategory] = useState('salaried');
  const [tax80c, setTax80c] = useState('150000');
  const [tax80d, setTax80d] = useState('25000');
  const [taxHomeLoan, setTaxHomeLoan] = useState('0');

  const regimeCalc = useMemo(() => {
    const inc = parseFloat(taxIncome) || 0;
    const isSalaried = taxCategory === 'salaried';
    const d80c = parseFloat(tax80c) || 0;
    const d80d = parseFloat(tax80d) || 0;
    const dHome = parseFloat(taxHomeLoan) || 0;

    const newRes = computeNewRegimeTax(inc, isSalaried);
    const oldRes = computeOldRegimeTax(inc, isSalaried, d80c, d80d, dHome);
    const diff = Math.abs(newRes.tax - oldRes.tax);

    let winner = 'equal';
    let winLabel = 'Both Regimes Equal';
    let savingsText = 'Tax is identical';
    let adviseText =
      'Both regimes result in the exact same tax liability. You may choose either.';

    if (newRes.tax < oldRes.tax) {
      winner = 'new';
      winLabel = 'Recommended: New Tax Regime';
      savingsText = `Save ${inr(diff)}`;
      adviseText =
        'The New Tax Regime saves you more tax due to lower tax slabs & ₹75,000 standard deduction.';
    } else if (oldRes.tax < newRes.tax) {
      winner = 'old';
      winLabel = 'Recommended: Old Tax Regime';
      savingsText = `Save ${inr(diff)}`;
      adviseText =
        'The Old Tax Regime is better due to your deductions (80C, 80D, Home loan interest / HRA).';
    }

    return { inc, newRes, oldRes, winner, winLabel, savingsText, adviseText };
  }, [taxIncome, taxCategory, tax80c, tax80d, taxHomeLoan]);

  // --- Tool 5: HRA State ---
  const [hraBasic, setHraBasic] = useState('600000');
  const [hraReceived, setHraReceived] = useState('240000');
  const [hraRent, setHraRent] = useState('180000');
  const [hraCity, setHraCity] = useState('50');

  const hraCalc = useMemo(() => {
    const basic = parseFloat(hraBasic) || 0;
    const received = parseFloat(hraReceived) || 0;
    const rent = parseFloat(hraRent) || 0;
    const cityPct = (parseFloat(hraCity) || 50) / 100;

    const cond1 = received;
    const cond2 = Math.max(0, rent - 0.1 * basic);
    const cond3 = basic * cityPct;
    const exempt = Math.min(cond1, cond2, cond3);
    const taxable = Math.max(0, received - exempt);

    return { cond1, cond2, cond3, exempt, taxable };
  }, [hraBasic, hraReceived, hraRent, hraCity]);

  // --- Tool 6: EMI State ---
  const [emiPrincipal, setEmiPrincipal] = useState('500000');
  const [emiRate, setEmiRate] = useState('10.5');
  const [emiTenure, setEmiTenure] = useState('3');

  const emiCalc = useMemo(() => {
    const p = parseFloat(emiPrincipal) || 0;
    const annualRate = parseFloat(emiRate) || 0;
    const years = parseFloat(emiTenure) || 0;
    const months = years * 12;
    const monthlyRate = annualRate / 12 / 100;

    let emi = 0;
    if (p > 0 && months > 0) {
      if (monthlyRate === 0) {
        emi = p / months;
      } else {
        const factor = Math.pow(1 + monthlyRate, months);
        emi = (p * monthlyRate * factor) / (factor - 1);
      }
    }

    const totalPayment = emi * months;
    const totalInterest = Math.max(0, totalPayment - p);
    const ratio = totalPayment > 0 ? ((totalInterest / totalPayment) * 100).toFixed(1) : '0';

    return { p, years, months, emi, totalInterest, totalPayment, ratio };
  }, [emiPrincipal, emiRate, emiTenure]);

  return (
    <div className="subpage-shell tools-page">
      <PageHeader
        badge="✔ Verified by Tax Practitioners"
        title="Free Accounting & Tax Calculators"
        subtitle="Instant, client-side financial tools for Indian MSMEs, accountants, traders and salaried taxpayers. Clean, statutory compliant, and 100% private."
        backLabel="← Back to Main Site"
        actions={
          <>
            <Link className="btn-hdr ghost" to="/youtube">
              YouTube Tutorials (30 Guides)
            </Link>
            <a className="btn-hdr primary" href={CONTACT_TEL}>
              &#x1F4DE; Free Consultation ({CONTACT_PHONE})
            </a>
          </>
        }
      />

      <main className="tools-main">
        <div className="tools-wrap">
          {/* Segmented Tab Bar */}
          <div className="tools-nav-wrap">
            <nav className="tools-tabs" aria-label="Accounting Tools Navigation">
              {TOOL_TABS.map((t) => {
                const isActive = activeTab === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    className={isActive ? 'tool-tab active' : 'tool-tab'}
                    onClick={() => handleSelectTab(t.id)}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="toolsActiveTab"
                        className="tool-tab-bg"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      />
                    )}
                    <span className="tool-tab-content">
                      {t.icon}
                      {t.label}
                    </span>
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Active Calculator Panel */}
          <AnimatePresence mode="wait">
            {activeTab === 'gst' && (
              <motion.section
                key="gst"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
                className="tool-panel active"
              >
                <div className="calc-card">
                  <div className="calc-header">
                    <div>
                      <h2>GST Amount &amp; Rate Calculator</h2>
                      <p>
                        Compute Base Price, CGST, SGST, IGST, and Gross Invoice Value with exact
                        statutory split.
                      </p>
                    </div>
                    <span className="results-badge">&#x26A1; Real-Time</span>
                  </div>

                  <div className="cols">
                    <div className="box-inputs">
                      <div className="form-group">
                        <label>Calculation Mode</label>
                        <div className="btn-group">
                          <button
                            type="button"
                            className={`btn-option ${gstMode === 'add' ? 'active' : ''}`}
                            onClick={() => setGstMode('add')}
                          >
                            + Add GST (Exclusive)
                          </button>
                          <button
                            type="button"
                            className={`btn-option ${gstMode === 'remove' ? 'active' : ''}`}
                            onClick={() => setGstMode('remove')}
                          >
                            &minus; Remove GST (Inclusive)
                          </button>
                        </div>
                      </div>

                      <div className="form-group">
                        <label htmlFor="gstAmount">Amount (₹)</label>
                        <div className="input-wrap has-prefix">
                          <span className="input-prefix">₹</span>
                          <input
                            id="gstAmount"
                            type="number"
                            min="0"
                            step="any"
                            inputMode="decimal"
                            value={gstAmount}
                            onChange={(e) => setGstAmount(e.target.value)}
                            placeholder="10000"
                          />
                        </div>
                      </div>

                      <div className="form-group">
                        <label>Select Standard GST Slab</label>
                        <div className="rate-pills">
                          {GST_SLABS.map((slab) => (
                            <button
                              key={slab}
                              type="button"
                              className={`rate-btn ${
                                gstCustomRate === '' && gstSlab === slab ? 'active' : ''
                              }`}
                              onClick={() => {
                                setGstSlab(slab);
                                setGstCustomRate('');
                              }}
                            >
                              {slab}%
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="row2">
                        <div className="form-group">
                          <label htmlFor="gstCustomRate">Custom Rate (%)</label>
                          <input
                            id="gstCustomRate"
                            type="number"
                            min="0"
                            max="100"
                            step="0.01"
                            value={gstCustomRate}
                            onChange={(e) => setGstCustomRate(e.target.value)}
                            placeholder="Optional Custom %"
                          />
                        </div>
                        <div className="form-group">
                          <label htmlFor="gstSupplyType">Supply Type</label>
                          <select
                            id="gstSupplyType"
                            value={gstSupplyType}
                            onChange={(e) => setGstSupplyType(e.target.value)}
                          >
                            <option value="intra">Intra-State (CGST + SGST)</option>
                            <option value="inter">Inter-State (IGST)</option>
                          </select>
                        </div>
                      </div>
                    </div>

                    <div className="box-results">
                      <span className="results-badge">
                        {gstMode === 'add'
                          ? 'Exclusive Mode (Add GST)'
                          : 'Inclusive Mode (Remove GST)'}
                      </span>
                      <div className="total-display">
                        <div className="total-label">
                          {gstMode === 'add'
                            ? 'Total Invoice Value (Gross)'
                            : 'Net Base Amount (Excl. Tax)'}
                        </div>
                        <div className="total-val">{inr(gstCalc.headlineVal)}</div>
                        <div className="total-sub">
                          Total Tax ({gstCalc.rate}%): {inr(gstCalc.tax)} | Gross Bill:{' '}
                          {inr(gstCalc.total)}
                        </div>
                      </div>

                      <dl className="data-table">
                        <div className="data-row">
                          <dt>Net Base Amount</dt>
                          <dd>{inr(gstCalc.base)}</dd>
                        </div>
                        {gstCalc.isIntra ? (
                          <>
                            <div className="data-row">
                              <dt>CGST ({gstCalc.rate / 2}%)</dt>
                              <dd>{inr(gstCalc.cgst)}</dd>
                            </div>
                            <div className="data-row">
                              <dt>SGST ({gstCalc.rate / 2}%)</dt>
                              <dd>{inr(gstCalc.sgst)}</dd>
                            </div>
                          </>
                        ) : (
                          <div className="data-row">
                            <dt>IGST ({gstCalc.rate}%)</dt>
                            <dd>{inr(gstCalc.igst)}</dd>
                          </div>
                        )}
                        <div className="data-row highlight">
                          <dt>Total GST Liability</dt>
                          <dd>{inr(gstCalc.tax)}</dd>
                        </div>
                      </dl>

                      <div className="action-row">
                        <button
                          type="button"
                          className="btn-act primary"
                          onClick={() =>
                            copyText(
                              `GST Calculation Breakdown:\nBase Amount: ${inr(
                                gstCalc.base
                              )}\nGST Rate: ${gstCalc.rate}%\nTotal Tax: ${inr(
                                gstCalc.tax
                              )}\nTotal Invoice Value: ${inr(gstCalc.headlineVal)}`,
                              'GST breakdown copied to clipboard!'
                            )
                          }
                        >
                          <CopyIcon />
                          Copy Result
                        </button>
                        <button type="button" className="btn-act" onClick={() => window.print()}>
                          <PrintIcon />
                          Print
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="note-card">
                    <b>Tax Practitioner Tip:</b> For intra-state transactions (within the same
                    State/UT), tax is split equally between CGST (Central) and SGST (State). For
                    inter-state sales, Integrated GST (IGST) applies in full.
                  </div>
                </div>
              </motion.section>
            )}

            {activeTab === 'latefee' && (
              <motion.section
                key="latefee"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
                className="tool-panel active"
              >
                <div className="calc-card">
                  <div className="calc-header">
                    <div>
                      <h2>GST Late Fee &amp; Section 50 Interest Calculator</h2>
                      <p>
                        Section 47 turnover-based fee caps &amp; Section 50 mandatory 18% p.a.
                        interest on cash liability.
                      </p>
                    </div>
                    <span className="results-badge">&#x26A1; Statutory Compliant</span>
                  </div>

                  <div className="cols">
                    <div className="box-inputs">
                      <div className="row2">
                        <div className="form-group">
                          <label htmlFor="ret">Select Return Type</label>
                          <select
                            id="ret"
                            value={retType}
                            onChange={(e) => setRetType(e.target.value)}
                          >
                            <option value="3b">GSTR-3B (Monthly / QRMP)</option>
                            <option value="1">GSTR-1 (Outward Supplies)</option>
                          </select>
                        </div>
                        <div className="form-group">
                          <label htmlFor="kind">Return Status</label>
                          <select
                            id="kind"
                            value={retKind}
                            onChange={(e) => setRetKind(e.target.value)}
                          >
                            <option value="normal">Normal Return (With Tax/Sales)</option>
                            <option value="nil">Nil Return (No Activity - Cap ₹500)</option>
                          </select>
                        </div>
                      </div>

                      <div className="form-group">
                        <label htmlFor="turn">Previous FY Turnover Slab</label>
                        <select
                          id="turn"
                          value={turnoverCap}
                          onChange={(e) => setTurnoverCap(e.target.value)}
                        >
                          <option value="2000">Up to ₹1.5 Crore (Max Cap: ₹2,000)</option>
                          <option value="5000">₹1.5 Crore to ₹5 Crore (Max Cap: ₹5,000)</option>
                          <option value="10000">Above ₹5 Crore (Max Cap: ₹10,000)</option>
                        </select>
                      </div>

                      <div className="row2">
                        <div className="form-group">
                          <label htmlFor="due">Statutory Due Date</label>
                          <input
                            id="due"
                            type="date"
                            value={dueDate}
                            onChange={(e) => setDueDate(e.target.value)}
                          />
                        </div>
                        <div className="form-group">
                          <label htmlFor="filed">Actual Filing Date</label>
                          <input
                            id="filed"
                            type="date"
                            value={filedDate}
                            onChange={(e) => setFiledDate(e.target.value)}
                          />
                        </div>
                      </div>

                      {retType === '3b' && (
                        <div className="form-group">
                          <label htmlFor="tax">Tax Paid Late in Cash (₹)</label>
                          <div className="input-wrap has-prefix">
                            <span className="input-prefix">₹</span>
                            <input
                              id="tax"
                              type="number"
                              min="0"
                              step="any"
                              inputMode="decimal"
                              value={cashTax}
                              onChange={(e) => setCashTax(e.target.value)}
                              placeholder="e.g. 25000"
                            />
                          </div>

                          <label htmlFor="paid" style={{ marginTop: 10 }}>
                            Date of Cash Payment <span className="sub">(Defaults to filing date)</span>
                          </label>
                          <input
                            id="paid"
                            type="date"
                            value={paidDate}
                            onChange={(e) => setPaidDate(e.target.value)}
                          />
                        </div>
                      )}
                    </div>

                    <div className="box-results">
                      <span className="results-badge">Statutory Breakdown</span>
                      <div className="total-display">
                        <div className="total-label">Total Late Fee &amp; Interest Payable</div>
                        <div className="total-val">{inr(lateFeeCalc.total)}</div>
                        <div className="total-sub">
                          Delay: {lateFeeCalc.days} days | Interest: 18% p.a. on cash liability
                        </div>
                      </div>

                      <dl className="data-table">
                        <div className="data-row">
                          <dt>Days of Delay</dt>
                          <dd>
                            {lateFeeCalc.days} day{lateFeeCalc.days === 1 ? '' : 's'}
                          </dd>
                        </div>
                        <div className="data-row">
                          <dt>CGST Late Fee</dt>
                          <dd>{inr(lateFeeCalc.cgstFee)}</dd>
                        </div>
                        <div className="data-row">
                          <dt>SGST Late Fee</dt>
                          <dd>{inr(lateFeeCalc.sgstFee)}</dd>
                        </div>
                        <div className="data-row highlight">
                          <dt>Total Late Fee (Sec 47)</dt>
                          <dd>{inr(lateFeeCalc.totalFee)}</dd>
                        </div>
                        {lateFeeCalc.is3b && (
                          <div className="data-row">
                            <dt>Section 50 Interest (18%)</dt>
                            <dd>{inr(lateFeeCalc.interest)}</dd>
                          </div>
                        )}
                      </dl>

                      <div className="action-row">
                        <button
                          type="button"
                          className="btn-act primary"
                          onClick={() =>
                            copyText(
                              `GSTR-3B Late Fee & Interest Breakdown:\nTotal Payable: ${inr(
                                lateFeeCalc.total
                              )}\nDelay: ${lateFeeCalc.days} days | Interest: 18% p.a. on cash liability`,
                              'Late fee breakdown copied!'
                            )
                          }
                        >
                          <CopyIcon />
                          Copy Breakdown
                        </button>
                        <button type="button" className="btn-act" onClick={handleResetLate}>
                          Reset
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="note-card">
                    <b>Rule Reference:</b> Section 50(1) interest (18% p.a.) applies strictly to net
                    cash liability deposited via PMT-06 or cash ledger, not on Input Tax Credit
                    (ITC). Late fee caps are governed by CBIC Notification 19/2021-CT.
                  </div>
                </div>
              </motion.section>
            )}

            {activeTab === 'tds' && (
              <motion.section
                key="tds"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
                className="tool-panel active"
              >
                <div className="calc-card">
                  <div className="calc-header">
                    <div>
                      <h2>TDS Rate &amp; Deduction Calculator (FY 2026-27)</h2>
                      <p>
                        Determine exact withholding tax amount, vendor net payout and Challan 281
                        deposit due date.
                      </p>
                    </div>
                    <span className="results-badge">&#x26A1; FY 2026-27</span>
                  </div>

                  <div className="cols">
                    <div className="box-inputs">
                      <div className="form-group">
                        <label htmlFor="tdsSection">Select Nature of Payment / Section</label>
                        <select
                          id="tdsSection"
                          value={tdsSecKey}
                          onChange={(e) => setTdsSecKey(e.target.value)}
                        >
                          {Object.entries(TDS_DATA).map(([key, val]) => (
                            <option key={key} value={key}>
                              {val.label}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="form-group">
                        <label htmlFor="tdsAmount">Bill / Invoice Gross Amount (₹)</label>
                        <div className="input-wrap has-prefix">
                          <span className="input-prefix">₹</span>
                          <input
                            id="tdsAmount"
                            type="number"
                            min="0"
                            step="any"
                            inputMode="decimal"
                            value={tdsAmount}
                            onChange={(e) => setTdsAmount(e.target.value)}
                            placeholder="50000"
                          />
                        </div>
                      </div>

                      <div className="row2">
                        <div className="form-group">
                          <label htmlFor="tdsPanStatus">PAN Verification</label>
                          <select
                            id="tdsPanStatus"
                            value={tdsPanStatus}
                            onChange={(e) => setTdsPanStatus(e.target.value)}
                          >
                            <option value="pan_valid">Valid PAN Available (Standard Rate)</option>
                            <option value="no_pan">
                              No PAN / Inoperative PAN (Sec 206AA - 20%)
                            </option>
                          </select>
                        </div>
                        <div className="form-group">
                          <label htmlFor="tdsInvoiceDate">Invoice / Credit Date</label>
                          <input
                            id="tdsInvoiceDate"
                            type="date"
                            value={tdsInvoiceDate}
                            onChange={(e) => setTdsInvoiceDate(e.target.value)}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="box-results">
                      <span className="results-badge">Withholding Tax</span>
                      <div className="total-display">
                        <div className="total-label">Net Payable to Vendor / Payee</div>
                        <div className="total-val">{inr(tdsCalc.net)}</div>
                        <div className="total-sub">
                          TDS to deduct: {inr(tdsCalc.tax)} ({tdsCalc.rate}%) | Gross:{' '}
                          {inr(tdsCalc.gross)}
                        </div>
                      </div>

                      <dl className="data-table">
                        <div className="data-row">
                          <dt>Gross Bill Amount</dt>
                          <dd>{inr(tdsCalc.gross)}</dd>
                        </div>
                        <div className="data-row">
                          <dt>Applicable Section</dt>
                          <dd>
                            {tdsCalc.item.sec} ({tdsCalc.item.name} - {tdsCalc.rate}%)
                          </dd>
                        </div>
                        <div className="data-row">
                          <dt>Exemption Threshold</dt>
                          <dd>{tdsCalc.item.thresh}</dd>
                        </div>
                        <div className="data-row highlight">
                          <dt>TDS to Deduct (Challan 281)</dt>
                          <dd>{inr(tdsCalc.tax)}</dd>
                        </div>
                        <div className="data-row">
                          <dt>Deposit Due Date</dt>
                          <dd>{tdsCalc.depositDue}</dd>
                        </div>
                      </dl>

                      <div className="action-row">
                        <button
                          type="button"
                          className="btn-act primary"
                          onClick={() =>
                            copyText(
                              `TDS Deduction Details:\nGross Bill: ${inr(
                                tdsCalc.gross
                              )}\nSection: ${tdsCalc.item.sec} (${tdsCalc.item.name} - ${
                                tdsCalc.rate
                              }%)\nTDS Deducted: ${inr(tdsCalc.tax)}\nNet Payable: ${inr(
                                tdsCalc.net
                              )}\nDeposit Due Date: ${tdsCalc.depositDue}`,
                              'TDS calculation copied!'
                            )
                          }
                        >
                          <CopyIcon />
                          Copy Summary
                        </button>
                        <a
                          className="btn-act"
                          href="https://www.youtube.com/watch?v=n1ULvQFPtcQ"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Video Guide &rarr;
                        </a>
                      </div>
                    </div>
                  </div>

                  <div className="note-card">
                    <b>Statutory Rule:</b> If the payee does not furnish a valid PAN, tax must be
                    deducted at <b>20%</b> under Section 206AA. Late deposit of deducted TDS
                    attracts interest at 1.5% per month under Section 201(1A).
                  </div>
                </div>
              </motion.section>
            )}

            {activeTab === 'regime' && (
              <motion.section
                key="regime"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
                className="tool-panel active"
              >
                <div className="calc-card">
                  <div className="calc-header">
                    <div>
                      <h2>Income Tax Regime Comparison (FY 2026-27 / AY 2027-28)</h2>
                      <p>
                        Compare tax liability under New Regime (Sec 115BAC with ₹75k std deduction)
                        vs Old Regime.
                      </p>
                    </div>
                    <span className="results-badge green">Budget Slabs</span>
                  </div>

                  <div className="cols">
                    <div className="box-inputs">
                      <div className="form-group">
                        <label htmlFor="taxIncome">Annual Gross Income (₹)</label>
                        <div className="input-wrap has-prefix">
                          <span className="input-prefix">₹</span>
                          <input
                            id="taxIncome"
                            type="number"
                            min="0"
                            step="any"
                            inputMode="decimal"
                            value={taxIncome}
                            onChange={(e) => setTaxIncome(e.target.value)}
                            placeholder="950000"
                          />
                        </div>
                      </div>

                      <div className="form-group">
                        <label htmlFor="taxCategory">Taxpayer Category</label>
                        <select
                          id="taxCategory"
                          value={taxCategory}
                          onChange={(e) => setTaxCategory(e.target.value)}
                        >
                          <option value="salaried">
                            Salaried Individual (₹75k Std Deduction in New / ₹50k in Old)
                          </option>
                          <option value="business">Business / Professional / Non-Salaried</option>
                        </select>
                      </div>

                      <div
                        style={{
                          fontWeight: 700,
                          fontSize: '0.88rem',
                          marginTop: 6,
                          color: 'var(--text-main)',
                        }}
                      >
                        Old Regime Deductions (Optional)
                      </div>

                      <div className="row2">
                        <div className="form-group">
                          <label htmlFor="tax80c">
                            Section 80C <span className="sub">(EPF, PPF, ELSS - Max 1.5L)</span>
                          </label>
                          <div className="input-wrap has-prefix">
                            <span className="input-prefix">₹</span>
                            <input
                              id="tax80c"
                              type="number"
                              min="0"
                              max="150000"
                              step="any"
                              value={tax80c}
                              onChange={(e) => setTax80c(e.target.value)}
                              placeholder="150000"
                            />
                          </div>
                        </div>
                        <div className="form-group">
                          <label htmlFor="tax80d">
                            Section 80D <span className="sub">(Mediclaim)</span>
                          </label>
                          <div className="input-wrap has-prefix">
                            <span className="input-prefix">₹</span>
                            <input
                              id="tax80d"
                              type="number"
                              min="0"
                              max="100000"
                              step="any"
                              value={tax80d}
                              onChange={(e) => setTax80d(e.target.value)}
                              placeholder="25000"
                            />
                          </div>
                        </div>
                      </div>

                      <div className="form-group">
                        <label htmlFor="taxHomeLoan">
                          Home Loan Interest (Sec 24b) / HRA Exemption
                        </label>
                        <div className="input-wrap has-prefix">
                          <span className="input-prefix">₹</span>
                          <input
                            id="taxHomeLoan"
                            type="number"
                            min="0"
                            max="200000"
                            step="any"
                            value={taxHomeLoan}
                            onChange={(e) => setTaxHomeLoan(e.target.value)}
                            placeholder="Max ₹2,00,000 for self-occupied home"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="box-results">
                      <span className="results-badge green">Tax Recommendation</span>
                      <div className="total-display">
                        <div className="total-label">{regimeCalc.winLabel}</div>
                        <div className="total-val" style={{ color: 'var(--green-600)' }}>
                          {regimeCalc.savingsText}
                        </div>
                        <div className="total-sub">{regimeCalc.adviseText}</div>
                      </div>

                      <dl className="data-table">
                        <div
                          className={`data-row highlight ${
                            regimeCalc.winner === 'new' ? 'win' : ''
                          }`}
                        >
                          <dt>
                            <b>New Tax Regime Tax</b>
                          </dt>
                          <dd>{inr(regimeCalc.newRes.tax)}</dd>
                        </div>
                        <div
                          className={`data-row highlight ${
                            regimeCalc.winner === 'old' ? 'win' : ''
                          }`}
                        >
                          <dt>
                            <b>Old Tax Regime Tax</b>
                          </dt>
                          <dd>{inr(regimeCalc.oldRes.tax)}</dd>
                        </div>
                        <div className="data-row">
                          <dt>New Regime Net Taxable Income</dt>
                          <dd>{inr(regimeCalc.newRes.taxable)}</dd>
                        </div>
                        <div className="data-row">
                          <dt>Old Regime Net Taxable Income</dt>
                          <dd>{inr(regimeCalc.oldRes.taxable)}</dd>
                        </div>
                        <div className="data-row">
                          <dt>Health &amp; Education Cess (4%)</dt>
                          <dd>Included in totals</dd>
                        </div>
                      </dl>

                      <div className="action-row">
                        <button
                          type="button"
                          className="btn-act primary"
                          onClick={() =>
                            copyText(
                              `Income Tax Regime Comparison (FY 2026-27):\nGross Income: ${inr(
                                regimeCalc.inc
                              )}\nNew Regime Tax: ${inr(
                                regimeCalc.newRes.tax
                              )}\nOld Regime Tax: ${inr(regimeCalc.oldRes.tax)}\nVerdict: ${
                                regimeCalc.winLabel
                              } (${regimeCalc.savingsText})`,
                              'Tax comparison copied!'
                            )
                          }
                        >
                          <CopyIcon />
                          Copy Comparison
                        </button>
                        <Link className="btn-act" to="/#contact">
                          Consult CA
                        </Link>
                      </div>
                    </div>
                  </div>

                  <div className="note-card">
                    <b>Budget Update:</b> Under the New Regime, income up to ₹7 Lakh is completely
                    tax-free via Section 87A rebate. For salaried employees, standard deduction of
                    ₹75,000 makes income up to <b>₹7.75 Lakh completely zero tax</b>!
                  </div>
                </div>
              </motion.section>
            )}

            {activeTab === 'hra' && (
              <motion.section
                key="hra"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
                className="tool-panel active"
              >
                <div className="calc-card">
                  <div className="calc-header">
                    <div>
                      <h2>House Rent Allowance (HRA) Exemption Calculator</h2>
                      <p>
                        Section 10(13A) rule 2A calculator to determine tax-free HRA and taxable
                        salary portion.
                      </p>
                    </div>
                    <span className="results-badge">&#x26A1; Sec 10(13A)</span>
                  </div>

                  <div className="cols">
                    <div className="box-inputs">
                      <div className="form-group">
                        <label htmlFor="hraBasic">Basic Salary + DA (Annual in ₹)</label>
                        <div className="input-wrap has-prefix">
                          <span className="input-prefix">₹</span>
                          <input
                            id="hraBasic"
                            type="number"
                            min="0"
                            step="any"
                            inputMode="decimal"
                            value={hraBasic}
                            onChange={(e) => setHraBasic(e.target.value)}
                            placeholder="600000"
                          />
                        </div>
                      </div>

                      <div className="form-group">
                        <label htmlFor="hraReceived">HRA Received from Employer (Annual in ₹)</label>
                        <div className="input-wrap has-prefix">
                          <span className="input-prefix">₹</span>
                          <input
                            id="hraReceived"
                            type="number"
                            min="0"
                            step="any"
                            inputMode="decimal"
                            value={hraReceived}
                            onChange={(e) => setHraReceived(e.target.value)}
                            placeholder="240000"
                          />
                        </div>
                      </div>

                      <div className="form-group">
                        <label htmlFor="hraRent">Total Rent Actually Paid (Annual in ₹)</label>
                        <div className="input-wrap has-prefix">
                          <span className="input-prefix">₹</span>
                          <input
                            id="hraRent"
                            type="number"
                            min="0"
                            step="any"
                            inputMode="decimal"
                            value={hraRent}
                            onChange={(e) => setHraRent(e.target.value)}
                            placeholder="180000"
                          />
                        </div>
                      </div>

                      <div className="form-group">
                        <label htmlFor="hraCity">Residential City Type</label>
                        <select
                          id="hraCity"
                          value={hraCity}
                          onChange={(e) => setHraCity(e.target.value)}
                        >
                          <option value="50">
                            Metro City (Delhi, Mumbai, Kolkata, Chennai - 50% of Basic)
                          </option>
                          <option value="40">
                            Non-Metro City (Any other city - 40% of Basic)
                          </option>
                        </select>
                      </div>
                    </div>

                    <div className="box-results">
                      <span className="results-badge green">Exemption Breakdown</span>
                      <div className="total-display">
                        <div className="total-label">Tax-Exempt HRA (Free of Tax)</div>
                        <div className="total-val" style={{ color: 'var(--green-600)' }}>
                          {inr(hraCalc.exempt)}
                        </div>
                        <div className="total-sub">
                          Taxable HRA: {inr(hraCalc.taxable)} added to taxable salary
                        </div>
                      </div>

                      <dl className="data-table">
                        <div className="data-row">
                          <dt>1. Actual HRA Received</dt>
                          <dd>{inr(hraCalc.cond1)}</dd>
                        </div>
                        <div className="data-row">
                          <dt>2. Rent Paid &minus; 10% of Basic</dt>
                          <dd>{inr(hraCalc.cond2)}</dd>
                        </div>
                        <div className="data-row">
                          <dt>3. 50% / 40% of Basic Salary</dt>
                          <dd>{inr(hraCalc.cond3)}</dd>
                        </div>
                        <div className="data-row highlight win">
                          <dt>
                            <b>Exempt HRA (Least of above)</b>
                          </dt>
                          <dd>{inr(hraCalc.exempt)}</dd>
                        </div>
                        <div className="data-row highlight">
                          <dt>Taxable HRA Amount</dt>
                          <dd>{inr(hraCalc.taxable)}</dd>
                        </div>
                      </dl>

                      <div className="action-row">
                        <button
                          type="button"
                          className="btn-act primary"
                          onClick={() =>
                            copyText(
                              `HRA Exemption (Sec 10(13A)):\nExempt HRA: ${inr(
                                hraCalc.exempt
                              )}\nTaxable HRA: ${inr(hraCalc.taxable)}`,
                              'HRA summary copied!'
                            )
                          }
                        >
                          <CopyIcon />
                          Copy Result
                        </button>
                        <button type="button" className="btn-act" onClick={() => window.print()}>
                          <PrintIcon />
                          Print
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="note-card">
                    <b>Statutory Requirement:</b> HRA tax exemption can only be claimed if you
                    reside in a rented property and actually pay rent. If total annual rent exceeds
                    ₹1,00,000, furnishing your landlord&apos;s PAN is legally mandatory.
                  </div>
                </div>
              </motion.section>
            )}

            {activeTab === 'emi' && (
              <motion.section
                key="emi"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
                className="tool-panel active"
              >
                <div className="calc-card">
                  <div className="calc-header">
                    <div>
                      <h2>Business &amp; Machinery Loan EMI Calculator</h2>
                      <p>
                        Compute monthly installments, interest burden, and total payout for term
                        loans or equipment financing.
                      </p>
                    </div>
                    <span className="results-badge">&#x26A1; Amortization</span>
                  </div>

                  <div className="cols">
                    <div className="box-inputs">
                      <div className="form-group">
                        <label htmlFor="emiPrincipal">Loan / Borrowing Amount (₹)</label>
                        <div className="input-wrap has-prefix">
                          <span className="input-prefix">₹</span>
                          <input
                            id="emiPrincipal"
                            type="number"
                            min="0"
                            step="any"
                            inputMode="decimal"
                            value={emiPrincipal}
                            onChange={(e) => setEmiPrincipal(e.target.value)}
                            placeholder="500000"
                          />
                        </div>
                      </div>

                      <div className="row2">
                        <div className="form-group">
                          <label htmlFor="emiRate">Annual Interest Rate (% p.a.)</label>
                          <input
                            id="emiRate"
                            type="number"
                            min="0"
                            max="50"
                            step="0.1"
                            value={emiRate}
                            onChange={(e) => setEmiRate(e.target.value)}
                            placeholder="10.5"
                          />
                        </div>
                        <div className="form-group">
                          <label htmlFor="emiTenure">Tenure (in Years)</label>
                          <input
                            id="emiTenure"
                            type="number"
                            min="0.5"
                            max="30"
                            step="0.5"
                            value={emiTenure}
                            onChange={(e) => setEmiTenure(e.target.value)}
                            placeholder="3"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="box-results">
                      <span className="results-badge">Repayment Schedule</span>
                      <div className="total-display">
                        <div className="total-label">Monthly EMI Installment</div>
                        <div className="total-val">{inr(emiCalc.emi)}</div>
                        <div className="total-sub">
                          Tenure: {emiCalc.months} monthly installments ({emiCalc.years} years)
                        </div>
                      </div>

                      <dl className="data-table">
                        <div className="data-row">
                          <dt>Principal Borrowed</dt>
                          <dd>{inr(emiCalc.p)}</dd>
                        </div>
                        <div className="data-row">
                          <dt>Total Interest Payable</dt>
                          <dd>{inr(emiCalc.totalInterest)}</dd>
                        </div>
                        <div className="data-row highlight">
                          <dt>Total Amount Payable</dt>
                          <dd>{inr(emiCalc.totalPayment)}</dd>
                        </div>
                        <div className="data-row">
                          <dt>Interest % of Total Outflow</dt>
                          <dd>{emiCalc.ratio}%</dd>
                        </div>
                      </dl>

                      <div className="action-row">
                        <button
                          type="button"
                          className="btn-act primary"
                          onClick={() =>
                            copyText(
                              `Loan EMI Breakdown:\nPrincipal: ${inr(
                                emiCalc.p
                              )}\nMonthly EMI: ${inr(emiCalc.emi)}\nTotal Interest: ${inr(
                                emiCalc.totalInterest
                              )}\nTotal Payable: ${inr(emiCalc.totalPayment)}`,
                              'EMI breakdown copied!'
                            )
                          }
                        >
                          <CopyIcon />
                          Copy EMI
                        </button>
                        <button type="button" className="btn-act" onClick={() => window.print()}>
                          <PrintIcon />
                          Print
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="note-card">
                    <b>Tax Advantage:</b> For registered businesses and professionals, interest paid
                    on commercial business loans and machinery loans is 100% tax-deductible as an
                    allowable business expenditure under Section 36(1)(iii).
                  </div>
                </div>
              </motion.section>
            )}
          </AnimatePresence>

          {/* Quick Guidance FAQ Cards */}
          <div className="faq-grid">
            <motion.div className="faq-card" whileHover={{ y: -3 }}>
              <h4>
                <svg
                  style={{ width: 18, height: 18, color: 'var(--blue-500)' }}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <rect x="3" y="4" width="18" height="18" rx="2" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="3" y1="10" x2="21" y2="10" />
                </svg>
                Compliance Deadlines
              </h4>
              <p>
                Track monthly GSTR-3B, quarterly TDS, and advance tax installment statutory dates
                on our live calendar.
              </p>
              <Link to="/#deadlines">View November 2026 Deadlines &rarr;</Link>
            </motion.div>

            <motion.div className="faq-card" whileHover={{ y: -3 }}>
              <h4>
                <svg
                  style={{ width: 18, height: 18, color: '#EF4444' }}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <rect x="2" y="4" width="20" height="16" rx="4" />
                  <polygon points="10 8 16 12 10 16 10 8" fill="currentColor" />
                </svg>
                Video Tutorials
              </h4>
              <p>
                Watch step-by-step practical guides on GST returns, DSC setup, and Tally Prime
                directly from our YouTube channel.
              </p>
              <Link to="/youtube">Browse All 30 Videos &rarr;</Link>
            </motion.div>

            <motion.div className="faq-card" whileHover={{ y: -3 }}>
              <h4>
                <svg
                  style={{ width: 18, height: 18, color: 'var(--green-600)' }}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                  <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
                </svg>
                Tax Knowledge Blog
              </h4>
              <p>
                Read statutory circulars, CBDT extension notices, and detailed accounting explainers
                written by practitioners.
              </p>
              <Link to="/blog">Read Compliance Guides &rarr;</Link>
            </motion.div>
          </div>

          {/* Banner CTA */}
          <motion.section
            className="cta-banner"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
          >
            <div>
              <h3>Need Professional Accounting &amp; Filing Support?</h3>
              <p>
                From GST returns and notice replies to tax audits and company registrations, All in
                1 Accounting Solutions handles everything accurately.
              </p>
            </div>
            <div>
              <a className="btn-call-amber" href={CONTACT_TEL}>
                &#x1F4DE; Call {CONTACT_PHONE}
              </a>
            </div>
          </motion.section>
        </div>
      </main>

      <footer className="subpage-footer">
        <div className="sub-wrap">
          &copy; 2026 All in 1 Accounting Solutions. <Link to="/">Home</Link> &bull;{' '}
          <Link to="/blog">Blog</Link> &bull; <Link to="/youtube">YouTube Tutorials</Link> &bull;{' '}
          <a href={CONTACT_TEL}>Helpline: {CONTACT_PHONE}</a>
        </div>
      </footer>

      <AnimatePresence>
        {toastOpen && (
          <motion.div
            className="toast-popup"
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.95 }}
            transition={{ duration: 0.2 }}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor">
              <polyline points="20 6 9 17 4 12" />
            </svg>
            <span>{toastMsg}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
