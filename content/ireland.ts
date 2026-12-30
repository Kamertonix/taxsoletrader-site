import type { CountryContent } from './types';
import { disclaimer, privacy, subscriptionTerms, terms } from './ireland-legal';

// Only what the Irish app really does (see lib/services/cloud_features.dart
// in the app): no bank connection, live accountant access, AI statement
// reader or filing to Revenue.
export const ireland: CountryContent = {
  productName: 'Tax Sole Trader Ireland',
  logo: '/logo-header-ie.png',
  appIcon: '/app-icon-ie.png',
  tagline: 'Bookkeeping for sole traders in Ireland: income, expenses, invoices, VAT, RCT and tax estimates.',
  metaTitle: 'Tax Sole Trader Ireland: bookkeeping for Irish sole traders',
  metaDescription:
    'Bookkeeping app for sole traders in Ireland. Invoices, receipts, VAT3 figures, RCT, estimates of Income Tax, USC and PRSI, and a Form 11 helper.',
  pageDescriptions: {
    features: 'What Tax Sole Trader Ireland does: invoices, receipts, VAT3, RCT, tax estimates and the Form 11 helper.',
    pricing: 'What is free and what the Basic and Complete plans add in Tax Sole Trader Ireland.',
    app: 'Tax Sole Trader Ireland for Android and iPhone.',
    support: 'Help with the Tax Sole Trader Ireland app.',
    security: 'How Tax Sole Trader Ireland protects your records.',
    privacy: 'Privacy Policy of Tax Sole Trader Ireland.',
    terms: 'Terms, subscription terms and disclaimer of Tax Sole Trader Ireland.',
    'delete-account': 'How to delete your Tax Sole Trader Ireland account and data.',
    cookies: 'What this website saves in your browser.',
  },
  hero: {
    pill: 'Built for sole traders in Ireland',
    title: 'Your records in one place.',
    highlight: 'Your tax without surprises.',
    text: 'Record income and expenses, send invoices, follow your VAT and RCT, and see an estimate of your Income Tax, USC and PRSI long before the deadline.',
    bullets: ['Income and expenses', 'Invoices in PDF', 'Receipt photos', 'VAT3 figures and RCT', 'Income Tax, USC and PRSI estimates', 'Form 11 helper'],
    notes: ['Works offline, without an account', 'Records encrypted on your phone', 'No ads'],
  },
  trust: [
    ['🧾', 'VAT3 figures'],
    ['🏗️', 'RCT at 0%, 20% and 35%'],
    ['📝', 'Form 11 helper'],
    ['📅', 'Deadline reminders'],
    ['📦', 'Accountant pack'],
    ['🔒', 'Encrypted on your phone'],
  ],
  audience: {
    title: 'Made for people who work for themselves in Ireland.',
    text: 'The calendar tax year, Irish VAT rates, RCT, tax credits and preliminary tax are built in. There is nothing to translate from another country’s rules.',
    people: ['Builders and subcontractors', 'Drivers and couriers', 'Cleaners and gardeners', 'Hair and beauty', 'Designers and developers', 'Consultants and freelancers'],
  },
  features: [
    { icon: '📸', title: 'Income and expenses', text: 'Add what you earn and what you spend. The app reads the receipt photo on your phone to fill in the details.', bullets: ['Business share when something is also private', 'Categories that match the lines of Form 11', 'Receipt photo kept with the expense'] },
    { icon: '📄', title: 'Invoices', text: 'Make an invoice in PDF with your logo and send it from your phone.', bullets: ['VAT and domestic reverse charge', 'RCT shown on the invoice when it applies', 'Part payments and overdue reminders'] },
    { icon: '💶', title: 'VAT', text: 'See the VAT3 figures for your period, on the invoice or moneys received basis.', bullets: ['Irish VAT rates', 'VAT3 file for you to upload on ROS', 'PDF and CSV export'] },
    { icon: '🏗️', title: 'RCT for subcontractors', text: 'Set your rate once. The deduction stays with each invoice and in your year-end figures.', bullets: ['0%, 20% or 35%', 'Statement of deductions', 'Taken into account in your estimate'] },
    { icon: '🧮', title: 'Tax estimate', text: 'Income Tax, USC and PRSI from what you have recorded so far this year.', bullets: ['A job as well as the business', 'Married couples and tax credits', 'Capital allowances, earlier losses and pension payments', 'Preliminary tax'] },
    { icon: '📝', title: 'Form 11 helper', text: 'Your figures in the order of the form. Tap a figure to copy it into ROS.', bullets: ['Extracts from accounts', 'Allowances and losses', 'Self-assessment figures to compare'] },
    { icon: '📤', title: 'Bank statement import', text: 'Import a CSV file from your bank. The app checks it against the balance and leaves out what you already have.', bullets: ['Read on your phone', 'You review before anything counts', 'Rules remembered for next time'] },
    { icon: '📦', title: 'Reports and accountant pack', text: 'Reports for a month, a quarter or the year, and one bundle to send to your accountant.', bullets: ['PDF and CSV', 'Receipts and invoices included', 'You choose the period'] },
    { icon: '🚗', title: 'Business journeys', text: 'A log of your work trips in kilometres, to support the business share of your vehicle costs.', bullets: ['Irish rules: actual costs, no flat rate', 'Vehicle dates such as NCT and insurance'] },
    { icon: '📁', title: 'Organizer and reminders', text: 'Tasks, notes, certificates and tax dates, with reminders before they are due.', bullets: ['Safe Pass, RGI and other certificates', 'VAT, preliminary tax and Form 11 dates'] },
  ],
  plans: [
    { name: 'Free', price: '€0', note: 'No account and no card', description: 'Everyday bookkeeping.', features: ['Income, expenses and receipt photos', 'Invoices in PDF', 'Bank statement import from CSV', 'Business journeys', 'Organizer and deadline reminders'] },
    { name: 'Trial', price: '14 days', note: 'No card. Once per account and phone', description: 'Try every paid feature before you decide.', features: ['Everything in Complete', 'You choose a plan only if you want one'] },
    { name: 'Basic', price: 'Coming soon', note: 'Monthly or yearly', description: 'The detailed figures.', features: ['Everything in Free', 'Detailed VAT, RCT and tax breakdowns', 'Form 11 helper', 'Full reports in PDF and CSV'], highlight: true },
    { name: 'Complete', price: 'Coming soon', note: 'Monthly or yearly', description: 'For work with an accountant.', features: ['Everything in Basic', 'Accountant pack with all your records'] },
  ],
  pricingNote: 'Prices will be shown here and in the app store before you subscribe. You can cancel at any time in your store account.',
  phone: {
    greeting: 'Good evening, Aoife',
    subtitle: 'Irish bookkeeping • VAT • RCT',
    tiles: [
      { id: 'scan', icon: '📷', title: 'Scan / Expenses' },
      { id: 'transactions', icon: '💳', title: 'Transactions' },
      { id: 'invoices', icon: '📄', title: 'Invoices Overdue', ring: '#ff4d4f' },
      { id: 'dashboard', icon: '📈', title: 'Dashboard' },
      { id: 'sa', icon: '🧾', title: 'Self Assessment' },
      { id: 'pack', icon: '📦', title: 'Accountant Pack' },
      { id: 'vat', icon: '💶', title: 'VAT Return' },
      { id: 'deadlines', icon: '📅', title: 'Tax Deadlines' },
      { id: 'mileage', icon: '🚗', title: 'Mileage Tracker' },
      { id: 'bankimport', icon: '📤', title: 'Bank Import' },
      { id: 'organizer', icon: '📁', title: 'Organizer' },
      { id: 'news', icon: '📰', title: 'Tax Updates' },
    ],
  },
  app: { points: ['Works offline', 'No account needed', 'Optional encrypted cloud backup', 'App PIN and biometric unlock'] },
  faqs: [
    ['Does the app file my tax return?', 'No. It prepares your figures. You file Form 11 and VAT3 yourself on ROS, or your accountant does.'],
    ['Is this a Revenue app?', 'No. It is a private app by Kamertonix Ltd and is not linked to Revenue or the Government of Ireland.'],
    ['I use the UK app. Can I use the same account?', 'No. The two apps are separate. You need a new account in the Irish app, and records, backups, trials and subscriptions are not shared.'],
    ['Do I need an account?', 'No. An account is needed only for cloud backup, for using the app on another phone and for a subscription.'],
    ['Can support give me tax advice?', 'No. Support helps with the app. For tax questions, ask an accountant or Revenue.'],
    ['What should I never send to support?', 'Passwords, your App PIN, bank login details, or your ROS or myAccount login.'],
  ],
  supportTopics: [
    ['Getting started', 'Business details, tax year, VAT, RCT and your first invoice.'],
    ['Something does not work', 'Tell us the phone model, the app version, the screen and what you expected to happen. Hide private figures in screenshots.'],
    ['Bank import', 'Tell us the bank and the kind of file. Please do not send the statement itself.'],
    ['Account and backup', 'Sign-in, email codes, backup and restore on a new phone.'],
  ],
  security: [
    ['On your phone', 'Your records are kept in an encrypted database on your phone. The app works without an account and without internet.'],
    ['Cloud backup', 'Optional. A backup is encrypted and stored on servers in the EU. You restore it by signing in to your account.'],
    ['App lock', 'App PIN, fingerprint or face unlock, automatic lock, and a hidden screen in the list of recent apps.'],
    ['Crash reports', 'If the app crashes, a report without your records, screenshots or email address is sent to servers in the EU.'],
    ['Your part', 'Keep your phone updated and locked, use a strong password, and keep your own copy of important records.'],
  ],
  deletion: { keep: 'Irish tax rules normally ask you to keep business records for 6 years. Deleting your account does not change that, so export a copy first.' },
  legal: {
    updated: '30 December 2026',
    privacy,
    terms: [
      { heading: 'Terms & Conditions', sections: terms },
      { heading: 'Subscription Terms', sections: subscriptionTerms },
      { heading: 'Legal Disclaimer', sections: disclaimer },
    ],
  },
  notice: {
    text: 'Tax Sole Trader Ireland is a private app by Kamertonix Ltd. It does not represent and is not linked to Revenue or the Government of Ireland. Figures are estimates. Check the rates and rules on the official pages:',
    sources: [
      ['Tax rates, bands and reliefs', 'https://www.revenue.ie/en/personal-tax-credits-reliefs-and-exemptions/tax-relief-charts/index.aspx'],
      ['Self-assessment and self-employment', 'https://www.revenue.ie/en/self-assessment-and-self-employment/index.aspx'],
      ['Value-Added Tax (VAT)', 'https://www.revenue.ie/en/vat/index.aspx'],
    ],
  },
};
