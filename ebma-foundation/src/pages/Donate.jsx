import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';

// Sample kits and prices: replace with the foundation's real costings.
const KITS = [
  { id: 'feeding', name: 'Infant feeding kit', price: 1500, detail: 'Cleft feeding bottles and guidance for a newborn’s family.' },
  { id: 'school', name: 'School readiness kit', price: 2000, detail: 'Learning materials for a child returning to class.' },
  { id: 'speech', name: 'Speech practice kit', price: 3000, detail: 'Practice aids and sessions after palate repair.' },
  { id: 'travel', name: 'Surgery travel support', price: 5000, detail: 'Transport and food for a family’s hospital visit.' },
];

const FIELDS = [
  { key: 'name', label: 'Full name', type: 'text', auto: 'name', test: (v) => /^\p{L}[\p{L}\p{M} .'-]+$/u.test(v), msg: 'Enter your full name.' },
  { key: 'phone', label: 'Phone number', type: 'tel', auto: 'tel', test: (v) => /^(\+91|0)?[6-9]\d{9}$/.test(v.replace(/[\s-]/g, '')), msg: 'Enter a 10-digit Indian mobile number.' },
  { key: 'pan', label: 'PAN number', type: 'text', auto: 'off', test: (v) => /^[A-Z]{5}\d{4}[A-Z]$/.test(v), msg: 'Enter a PAN like ABCDE1234F.' },
  { key: 'email', label: 'Email', type: 'email', auto: 'email', test: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), msg: 'Enter a valid email address.' },
];

const rupees = (n) => `₹${n.toLocaleString('en-IN')}`;

export default function Donate() {
  const [params] = useSearchParams();
  const preset = params.get('amount');
  const [mode, setMode] = useState('amount');
  const [qty, setQty] = useState({});
  const [amount, setAmount] = useState(preset || '1500');
  const [stage, setStage] = useState(1);
  const [donor, setDonor] = useState({ name: '', phone: '', pan: '', email: '' });
  const [errors, setErrors] = useState({});
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (preset) { setMode('amount'); setAmount(preset); setDone(false); setStage(1); }
  }, [preset]);

  const total = mode === 'kits'
    ? KITS.reduce((sum, k) => sum + k.price * (qty[k.id] || 0), 0)
    : Number(amount) || 0;

  const step = (id, by) => {
    setDone(false);
    setQty((q) => ({ ...q, [id]: Math.max(0, (q[id] || 0) + by) }));
  };

  const filled = FIELDS.filter((f) => f.test(donor[f.key].trim())).length;

  const check = (f) => {
    const v = donor[f.key].trim();
    if (v) setErrors((all) => ({ ...all, [f.key]: f.test(v) ? undefined : f.msg }));
  };

  const next = () => {
    if (total < 100) {
      setErrors({ total: mode === 'kits' ? 'Add at least one kit.' : 'Enter ₹100 or more.' });
      return;
    }
    setErrors({});
    setStage(2);
  };

  const submit = (e) => {
    e.preventDefault();
    if (stage === 1) { next(); return; }
    const found = {};
    FIELDS.forEach((f) => { if (!f.test(donor[f.key].trim())) found[f.key] = f.msg; });
    setErrors(found);
    setDone(total >= 100 && Object.keys(found).length === 0);
    const first = FIELDS.find((f) => found[f.key]);
    if (first) e.currentTarget.elements[first.key].focus();
  };

  // The email carries the gift but leaves the PAN out, since email is not a safe place for it.
  const mail = `mailto:reza@ebmafoundation.org?subject=${encodeURIComponent('Donation pledge')}&body=${encodeURIComponent(
    `Name: ${donor.name}\nPhone: ${donor.phone}\nAmount: ${rupees(total)}`,
  )}`;

  return (
    <section className="dn">
      <div className="container dn-card give-in">
        <aside className="dn-side">
          <h1>Help a child smile and speak</h1>
          <p>Your gift supports cleft care and learning.</p>
          <div className="dn-total">
            <span>Your gift</span>
            <strong key={total} className="pop">{rupees(total)}</strong>
          </div>
          <ol>
            {['Choose your gift', 'Your details'].map((label, i) => (
              <li key={label} className={stage === i + 1 ? 'on' : ''} aria-current={stage === i + 1 ? 'step' : undefined}>
                <b>{stage > i + 1 ? '✓' : i + 1}</b>{label}
              </li>
            ))}
          </ol>
        </aside>

        <form className="dn-main" onSubmit={submit} noValidate>
          {stage === 1 ? (
            <div key="gift" className="give-in">
              <h2>Choose your gift</h2>
              <div className="dn-switch">
                {[['amount', 'Quick amount'], ['kits', 'Care kits']].map(([key, label]) => (
                  <button key={key} type="button" aria-pressed={mode === key} onClick={() => { setMode(key); setErrors({}); }}>{label}</button>
                ))}
              </div>

              {mode === 'amount' ? (
                <>
                  <div className="dn-tiles">
                    {[500, 1500, 3000, 5000, 10000, 25000].map((n) => (
                      <button key={n} type="button" aria-pressed={Number(amount) === n} onClick={() => { setAmount(String(n)); setDone(false); setErrors({}); }}>
                        {rupees(n)}
                      </button>
                    ))}
                  </div>
                  <label className="dn-label">
                    Or type another amount (₹100 or more)
                    <input className="form-control" type="number" min="100" inputMode="numeric" value={amount} onChange={(e) => { setAmount(e.target.value); setDone(false); setErrors({}); }} />
                  </label>
                </>
              ) : (
                <div className="dn-kits">
                  {KITS.map((k) => (
                    <div key={k.id} className={`dn-kit ${qty[k.id] ? 'on' : ''}`}>
                      <h3>{k.name}</h3>
                      <p>{k.detail}</p>
                      <div>
                        <strong>{rupees(k.price)}</strong>
                        <span className="stepper">
                          <button type="button" aria-label={`Remove ${k.name}`} onClick={() => step(k.id, -1)}>−</button>
                          <span aria-live="polite">{qty[k.id] || 0}</span>
                          <button type="button" aria-label={`Add ${k.name}`} onClick={() => step(k.id, 1)}>+</button>
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
              {errors.total && <span className="field-err" role="alert">{errors.total}</span>}
              <button type="submit" className="btn btn-coral dn-go">Continue</button>
            </div>
          ) : (
            <div key="details" className="give-in">
              <h2>Your details</h2>
              <div className="progress" aria-hidden="true"><i style={{ width: `${(filled / FIELDS.length) * 100}%` }} /></div>
              <p className="dn-note">{filled} of {FIELDS.length} details complete. All are required.</p>
              <div className="dn-fields">
                {FIELDS.map((f) => (
                  <label key={f.key} className="dn-label">
                    {f.label} * {f.test(donor[f.key].trim()) && <span className="ok">✓</span>}
                    <input
                      className="form-control"
                      name={f.key}
                      type={f.type}
                      autoComplete={f.auto}
                      required
                      aria-invalid={!!errors[f.key]}
                      maxLength={f.key === 'pan' ? 10 : 80}
                      value={donor[f.key]}
                      onBlur={() => check(f)}
                      onChange={(e) => {
                        const v = f.key === 'pan' ? e.target.value.toUpperCase() : e.target.value;
                        setDonor({ ...donor, [f.key]: v });
                        setErrors({ ...errors, [f.key]: undefined });
                        setDone(false);
                      }}
                    />
                    {errors[f.key] && <span className="field-err" role="alert">{errors[f.key]}</span>}
                  </label>
                ))}
              </div>
              <div className="dn-actions">
                <button type="button" className="btn btn-outline" onClick={() => { setStage(1); setErrors({}); setDone(false); }}>Back</button>
                <button type="submit" className="btn btn-coral">Donate {rupees(total)}</button>
              </div>
              {done && (
                <p className="dn-note" role="status">
                  Your details are complete. Online payment isn’t available yet, so no money has been taken.{' '}
                  <a href={mail} style={{ textDecoration: 'underline' }}>Email us your pledge</a> to finish.
                </p>
              )}
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
