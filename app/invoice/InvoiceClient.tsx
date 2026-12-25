'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';

// Same Supabase project the app itself uses. The anon key is a public,
// non-secret value by design (see supabase/functions/invoice-view --
// it's a PUBLIC, unauthenticated function; the invoice is identified by
// the unguessable token in the URL, not by this key). Row Level Security
// and the Edge Function's own token check are what actually gate access,
// not this key.
const SUPABASE_URL = 'https://zizcipmkvpxsqjtpqarx.supabase.co';
const SUPABASE_ANON_KEY =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InppemNpcG1rdnB4c3FqdHBxYXJ4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODA2ODM2NDUsImV4cCI6MjA5NjI1OTY0NX0._z6skyTQKmSpkXNIQmPPurJIECzp0h-BzgfNMpBLFdQ';

interface InvoiceLine {
  description?: string;
  type?: string;
  qty?: string | number;
  rate?: number;
  amount?: number;
}

interface InvoiceData {
  business_name?: string;
  business_owner_name?: string;
  business_address?: string;
  business_email?: string;
  business_phone?: string;
  client_address?: string;
  client_email?: string;
  invoice_number?: string;
  client_name?: string;
  invoice_date?: string;
  due_date?: string;
  description?: string;
  lines?: InvoiceLine[];
  net_amount?: number;
  vat_amount?: number;
  reverse_charge?: boolean;
  cis_amount?: number;
  total_amount?: number;
  pdf_url?: string;
  bank_account_holder?: string;
  bank_name?: string;
  bank_sort_code?: string;
  bank_account_number?: string;
  bank_iban?: string;
  bank_payment_reference?: string;
}

function money(value: number): string {
  const clean = Math.abs(value) < 0.005 ? 0 : value;
  const negative = clean < 0;
  const fixed = Math.abs(clean).toFixed(2);
  const [whole, decimals] = fixed.split('.');
  let grouped = '';
  for (let i = 0; i < whole.length; i++) {
    const remaining = whole.length - i;
    if (i > 0 && remaining % 3 === 0) grouped += ',';
    grouped += whole[i];
  }
  return (negative ? '-' : '') + '\u00A3' + grouped + '.' + decimals;
}

// Tax Sole Trader logo (Dec 2026), the same one as in the PDFs from the
// app. Embedded so the page needs no extra image request. Used in the
// invoice card (top right) and next to the footer text.
const TST_LOGO_SRC =
  'data:image/png;base64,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';

export default function InvoiceClient() {
  const searchParams = useSearchParams();
  const token = searchParams.get('token');

  const [invoice, setInvoice] = useState<InvoiceData | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!token) return;

    fetch(`${SUPABASE_URL}/functions/v1/invoice-view/${encodeURIComponent(token)}`, {
      headers: { apikey: SUPABASE_ANON_KEY },
    })
      .then(async (res) => {
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || 'This invoice link is no longer available.');
        return data as InvoiceData;
      })
      .then((data) => {
        setInvoice(data);
        document.title = `Invoice ${data.invoice_number || ''} — Tax Sole Trader`;
      })
      .catch((err: Error) => {
        setError(err.message || 'Something went wrong loading this invoice.');
      });
  }, [token]);

  if (!token) {
    return (
      <main style={{ maxWidth: 560, margin: '60px auto', textAlign: 'center', color: 'var(--tst-text-muted)', padding: '0 24px' }}>
        <p>This link is missing its invoice reference.</p>
      </main>
    );
  }

  if (error) {
    return (
      <main style={{ maxWidth: 560, margin: '60px auto', textAlign: 'center', color: 'var(--tst-text-muted)', padding: '0 24px' }}>
        <p>{error}</p>
      </main>
    );
  }

  if (!invoice) {
    return (
      <main style={{ maxWidth: 560, margin: '60px auto', textAlign: 'center', color: 'var(--tst-text-muted)', padding: '0 24px' }}>
        <p>Loading invoice...</p>
      </main>
    );
  }

  const lines = Array.isArray(invoice.lines) ? invoice.lines : [];
  const hasBankDetails = Boolean(invoice.bank_account_number || invoice.bank_iban);
  const issuerName = invoice.business_name || invoice.business_owner_name || invoice.bank_account_holder || '';
  const { reference: paymentReference, note: paymentNote } = paymentReferenceFor(invoice);
  const totalAmount = Number(invoice.total_amount || 0);
  const vatAmount = Number(invoice.vat_amount || 0);
  // Not VAT registered (or nothing to charge): a "VAT £0.00" row only
  // makes the invoice look as if VAT was charged at 0%.
  const showVatRow = Boolean(invoice.reverse_charge) || Math.abs(vatAmount) >= 0.005;
  const allPaymentDetails = [
    invoice.bank_account_holder && `Account name: ${invoice.bank_account_holder}`,
    invoice.bank_name && `Bank: ${invoice.bank_name}`,
    invoice.bank_sort_code && `Sort code: ${invoice.bank_sort_code}`,
    invoice.bank_account_number && `Account number: ${invoice.bank_account_number}`,
    invoice.bank_iban && `IBAN: ${invoice.bank_iban}`,
    `Amount: ${money(totalAmount)}`,
    paymentReference && `Payment reference: ${paymentReference}`,
  ]
    .filter(Boolean)
    .join('\n');

  return (
    <main style={{ background: 'var(--tst-bg)', minHeight: '100vh', padding: '24px', fontFamily: '-apple-system, Segoe UI, Roboto, Arial, sans-serif' }}>
      <div
        style={{
          maxWidth: 560,
          margin: '0 auto',
          background: 'var(--tst-card)',
          border: '1px solid var(--tst-border)',
          borderRadius: 18,
          padding: 24,
          color: '#E6EDF7',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 18 }}>
          <div>
            <div style={{ fontWeight: 800, fontSize: 18 }}>Invoice</div>
            <div style={{ color: 'var(--tst-text-muted)', fontSize: 12 }}>Invoice {invoice.invoice_number || ''}</div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 8 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={TST_LOGO_SRC} alt="Tax Sole Trader" width={44} height={44} style={{ display: 'block', flexShrink: 0 }} />
            <div style={{ fontWeight: 900, fontSize: 22, color: 'var(--tst-accent)' }}>{money(Number(invoice.total_amount || 0))}</div>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 18, marginBottom: 16, fontSize: 13, flexWrap: 'wrap' }}>
          {issuerName && (
            <PartyBlock
              label="From"
              name={issuerName}
              lines={[invoice.business_address, invoice.business_email, invoice.business_phone]}
            />
          )}
          <PartyBlock label="Billed to" name={invoice.client_name || ''} lines={[invoice.client_address, invoice.client_email]} />
        </div>

        <div style={{ display: 'flex', gap: 18, marginBottom: 16, fontSize: 13, flexWrap: 'wrap' }}>
          <div>
            <span style={{ color: 'var(--tst-text-muted)' }}>Date</span>
            <br />
            {invoice.invoice_date || ''}
          </div>
          <div>
            <span style={{ color: 'var(--tst-text-muted)' }}>Due</span>
            <br />
            {invoice.due_date || ''}
          </div>
        </div>

        {invoice.description && <p style={{ fontSize: 14, lineHeight: 1.5 }}>{invoice.description}</p>}

        {lines.length > 0 && (
          <table style={{ width: '100%', borderCollapse: 'collapse', margin: '16px 0', fontSize: 13 }}>
            <thead>
              <tr>
                <th style={{ padding: '8px 4px', borderBottom: '1px solid var(--tst-border)', textAlign: 'left' }}>Description</th>
                <th style={{ padding: '8px 4px', borderBottom: '1px solid var(--tst-border)', textAlign: 'right' }}>Qty</th>
                <th style={{ padding: '8px 4px', borderBottom: '1px solid var(--tst-border)', textAlign: 'right' }}>Rate</th>
                <th style={{ padding: '8px 4px', borderBottom: '1px solid var(--tst-border)', textAlign: 'right' }}>Amount</th>
              </tr>
            </thead>
            <tbody>
              {lines.map((line, i) => (
                <tr key={i}>
                  <td style={{ padding: '8px 4px', borderBottom: '1px solid var(--tst-border)' }}>{line.description || line.type || ''}</td>
                  <td style={{ padding: '8px 4px', borderBottom: '1px solid var(--tst-border)', textAlign: 'right' }}>{line.qty || ''}</td>
                  <td style={{ padding: '8px 4px', borderBottom: '1px solid var(--tst-border)', textAlign: 'right' }}>{money(Number(line.rate || 0))}</td>
                  <td style={{ padding: '8px 4px', borderBottom: '1px solid var(--tst-border)', textAlign: 'right' }}>{money(Number(line.amount || 0))}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        <div style={{ marginTop: 16 }}>
          <TotalsRow label="Net" value={money(Number(invoice.net_amount || 0))} />
          {invoice.reverse_charge ? (
            <TotalsRow label="VAT" value="Reverse charge - customer to account for VAT" />
          ) : (
            showVatRow && <TotalsRow label="VAT" value={money(vatAmount)} />
          )}
          {Number(invoice.cis_amount || 0) > 0 && <TotalsRow label="CIS deduction" value={`-${money(Number(invoice.cis_amount || 0))}`} />}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              fontWeight: 900,
              fontSize: 16,
              borderTop: '1px solid var(--tst-border)',
              marginTop: 6,
              paddingTop: 10,
            }}
          >
            <span>Total</span>
            <span>{money(Number(invoice.total_amount || 0))}</span>
          </div>
        </div>

        {invoice.pdf_url && (
          <div style={{ marginTop: 16 }}>
            <a
              href={invoice.pdf_url}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'block',
                textAlign: 'center',
                background: 'var(--tst-accent-dark)',
                color: '#E6EDF7',
                textDecoration: 'none',
                padding: 12,
                borderRadius: 12,
                fontWeight: 800,
                fontSize: 14,
              }}
            >
              Download PDF
            </a>
          </div>
        )}

        {hasBankDetails && (
          <div style={{ marginTop: 16, background: 'var(--tst-bg)', border: '1px solid var(--tst-success)', borderRadius: 14, padding: 14 }}>
            <div style={{ fontWeight: 900, fontSize: 14, color: 'var(--tst-success)', marginBottom: 6 }}>💳 Pay Now — Bank Transfer</div>
            <div style={{ fontSize: 12, color: 'var(--tst-text-muted)', marginBottom: 10, lineHeight: 1.4 }}>
              Copy these details into your banking app and add a new payee. Please use the payment reference so your payment is matched to this invoice.
            </div>
            <div>
              {invoice.bank_account_holder && <BankRow label="Account name" value={invoice.bank_account_holder} />}
              {invoice.bank_name && <BankRow label="Bank" value={invoice.bank_name} />}
              {invoice.bank_sort_code && (
                <BankRow label="Sort code" value={invoice.bank_sort_code} copyValue={invoice.bank_sort_code.replace(/[^0-9]/g, '')} />
              )}
              {invoice.bank_account_number && (
                <BankRow label="Account number" value={invoice.bank_account_number} copyValue={invoice.bank_account_number.replace(/\s/g, '')} />
              )}
              {invoice.bank_iban && <BankRow label="IBAN" value={invoice.bank_iban} copyValue={invoice.bank_iban.replace(/\s/g, '')} />}
              <BankRow label="Amount" value={money(totalAmount)} copyValue={Math.abs(totalAmount).toFixed(2)} />
              {paymentReference && <BankRow label="Payment reference" value={paymentReference} copyValue={paymentReference} />}
            </div>
            {paymentNote && (
              <div style={{ fontSize: 12, color: 'var(--tst-text-muted)', marginTop: 8, lineHeight: 1.4 }}>{paymentNote}</div>
            )}
            <div style={{ marginTop: 12 }}>
              <CopyButton text={allPaymentDetails} label="Copy all payment details" wide />
            </div>
          </div>
        )}
      </div>

      <div style={{ maxWidth: 560, margin: '22px auto 0' }}>
        <div style={{ display: 'flex', height: 3, borderRadius: 2, overflow: 'hidden', marginBottom: 12 }}>
          <span style={{ flex: 72, background: 'var(--tst-accent)' }} />
          <span style={{ flex: 28, background: 'var(--tst-warning)' }} />
        </div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={TST_LOGO_SRC} alt="" width={26} height={26} style={{ flexShrink: 0 }} />
          <div style={{ fontSize: 11, color: 'var(--tst-text-muted)', lineHeight: 1.6, textAlign: 'left' }}>
            &copy; {new Date().getFullYear()} Tax Sole Trader&reg;. Built for UK Sole Traders. VAT | CIS | Self Assessment.
            <br />
            Proprietary document template. Generated locally by Tax Sole Trader.
          </div>
        </div>
      </div>
    </main>
  );
}

function PartyBlock({ label, name, lines }: { label: string; name: string; lines: (string | undefined)[] }) {
  const extra = lines.map((line) => (line || '').trim()).filter((line) => line.length > 0);
  return (
    <div style={{ flex: '1 1 200px', minWidth: 0 }}>
      <span style={{ color: 'var(--tst-text-muted)' }}>{label}</span>
      <div style={{ fontWeight: 700, marginTop: 2 }}>{name}</div>
      {extra.map((line, i) => (
        <div key={i} style={{ color: 'var(--tst-text-muted)', fontSize: 12, lineHeight: 1.45, overflowWrap: 'anywhere' }}>
          {line}
        </div>
      ))}
    </div>
  );
}

function TotalsRow({ label, value }: { label: string; value: string }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', padding: '4px 0', fontSize: 13 }}>
      <span style={{ color: 'var(--tst-text-muted)' }}>{label}</span>
      <span>{value}</span>
    </div>
  );
}

// UK bank payment references are at most 18 characters. The app sends the
// business's "payment reference" setting, which is often an instruction
// ("Please use invoice number as payment reference") rather than a
// reference -- the PDF shows "Reference: <invoice number>" in that case,
// so the page does the same and keeps the instruction as a note.
function paymentReferenceFor(invoice: InvoiceData): { reference: string; note: string } {
  const number = (invoice.invoice_number || '').trim();
  const given = (invoice.bank_payment_reference || '').trim();
  const looksLikeInstruction = given.length > 18 || /invoice number/i.test(given);
  if (!given) return { reference: number, note: '' };
  if (looksLikeInstruction) return { reference: number, note: number ? '' : given };
  return { reference: given, note: '' };
}

async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // fall back below
  }
  try {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(area);
    return ok;
  } catch {
    return false;
  }
}

function CopyButton({ text, label = 'Copy', wide = false }: { text: string; label?: string; wide?: boolean }) {
  const [state, setState] = useState<'idle' | 'copied' | 'failed'>('idle');
  const onClick = async () => {
    const ok = await copyText(text);
    setState(ok ? 'copied' : 'failed');
    window.setTimeout(() => setState('idle'), 1800);
  };
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={wide ? label : `${label} ${text}`}
      style={{
        display: wide ? 'block' : 'inline-block',
        width: wide ? '100%' : undefined,
        background: wide ? 'var(--tst-success)' : 'transparent',
        color: wide ? '#03140D' : 'var(--tst-accent)',
        border: wide ? 'none' : '1px solid var(--tst-border)',
        borderRadius: wide ? 12 : 8,
        padding: wide ? 12 : '2px 8px',
        fontWeight: 800,
        fontSize: wide ? 14 : 12,
        cursor: 'pointer',
        flexShrink: 0,
      }}
    >
      {state === 'copied' ? 'Copied ✓' : state === 'failed' ? 'Press and hold to copy' : label}
    </button>
  );
}

function BankRow({ label, value, copyValue }: { label: string; value: string; copyValue?: string }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, padding: '4px 0', fontSize: 13 }}>
      <span style={{ color: 'var(--tst-text-muted)' }}>{label}</span>
      <span style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
        <span style={{ fontWeight: 800, overflowWrap: 'anywhere', textAlign: 'right' }}>{value}</span>
        {copyValue && <CopyButton text={copyValue} />}
      </span>
    </div>
  );
}
