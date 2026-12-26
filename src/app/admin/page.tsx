'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  LayoutDashboard,
  Users,
  Heart,
  CreditCard,
  Mail,
  Megaphone,
  Globe,
  Sparkles,
  LogOut,
  RefreshCw,
  Bell,
  Lock,
  Plus,
  CheckCircle2,
} from 'lucide-react';
import { COMPANIONS } from '@/lib/companions';

type NavSection =
  | 'overview'
  | 'companions'
  | 'subscriptions'
  | 'users'
  | 'marketing'
  | 'ads'
  | 'seo';

export default function AdminDashboardPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [email, setEmail] = useState('admin@mayajaalmei.com');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');

  const [section, setSection] = useState<NavSection>('overview');
  const [regionScope, setRegionScope] = useState('Global');
  const [trendMetric, setTrendMetric] = useState<'Chats' | 'Matches' | 'Revenue'>('Chats');
  const [notice, setNotice] = useState('');

  const [proPriceInr, setProPriceInr] = useState('299');
  const [adRewardCredits, setAdRewardCredits] = useState('5');
  const [gaId, setGaId] = useState('G-XXXXXXXXXX');
  const [gscCode, setGscCode] = useState('');
  const [adsenseId, setAdsenseId] = useState('ca-pub-XXXXXXXXXXXXXXXX');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim() && password.length >= 4) {
      setIsAuthenticated(true);
      setLoginError('');
    } else {
      setLoginError('Enter admin email and password (min 4 chars).');
    }
  };

  const notify = (msg: string) => {
    setNotice(msg);
    setTimeout(() => setNotice(''), 2500);
  };

  if (!isAuthenticated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F8F9FA] p-4 text-[#1B1E32]">
        <div className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
          <div className="mb-6 flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#D62839] text-white">
              <Lock className="h-4 w-4" />
            </div>
            <div>
              <h1 className="font-serif text-xl font-bold text-[#1B1E32]">
                Maya Jaal Mei
              </h1>
              <p className="text-xs text-gray-500">Admin Management Console</p>
            </div>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="mb-1 block text-xs font-semibold text-gray-600">
                Admin Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-3.5 py-2.5 text-sm focus:border-[#D62839] focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold text-gray-600">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password (e.g. maya2026)"
                className="w-full rounded-xl border border-gray-200 bg-gray-50 px-3.5 py-2.5 text-sm focus:border-[#D62839] focus:outline-none"
              />
            </div>
            {loginError && (
              <p className="text-xs font-medium text-[#D62839]">{loginError}</p>
            )}
            <button
              type="submit"
              className="w-full rounded-xl bg-[#D62839] py-2.5 text-sm font-semibold text-white transition hover:bg-[#B81D2C]"
            >
              Sign In to Console
            </button>
          </form>

          <div className="mt-5 text-center">
            <Link href="/" className="text-xs text-gray-500 hover:text-[#1B1E32]">
              ← Back to Maya Jaal Mei
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const navItems: { id: NavSection; label: string; icon: typeof LayoutDashboard }[] = [
    { id: 'overview', label: 'Platform Overview', icon: LayoutDashboard },
    { id: 'companions', label: 'Companions Roster', icon: Sparkles },
    { id: 'subscriptions', label: 'Subscriptions & Plans', icon: CreditCard },
    { id: 'users', label: 'Users & Credits', icon: Users },
    { id: 'marketing', label: 'Email Marketing', icon: Mail },
    { id: 'ads', label: 'Ad Campaigns', icon: Megaphone },
    { id: 'seo', label: 'SEO & Site Kit', icon: Globe },
  ];

  const filteredCompanions =
    regionScope === 'Global'
      ? COMPANIONS
      : COMPANIONS.filter((c) => c.region === regionScope);

  return (
    <div className="flex min-h-screen bg-[#F8F9FA] text-[#1B1E32]">
      {/* Left Sidebar */}
      <aside className="hidden w-60 shrink-0 flex-col border-r border-gray-200 bg-white md:flex">
        <div className="flex items-center gap-2 border-b border-gray-100 px-5 py-4">
          <span className="font-serif text-lg font-bold text-[#1B1E32]">
            Maya<span className="text-[#D62839]">Jaal</span>
          </span>
        </div>

        <nav className="flex-1 space-y-1 p-3">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = section === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSection(item.id)}
                className={`flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-xs font-medium transition ${
                  active
                    ? 'bg-[#FDF2F3] font-semibold text-[#D62839]'
                    : 'text-gray-600 hover:bg-gray-50 hover:text-[#1B1E32]'
                }`}
              >
                <Icon className={`h-4 w-4 ${active ? 'text-[#D62839]' : 'text-gray-400'}`} />
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="border-t border-gray-100 p-3">
          <button
            type="button"
            onClick={() => setIsAuthenticated(false)}
            className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-gray-500 hover:bg-gray-50 hover:text-[#D62839]"
          >
            <LogOut className="h-4 w-4" /> Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex flex-1 flex-col">
        {/* Top Bar */}
        <header className="flex items-center justify-between border-b border-gray-200 bg-white px-6 py-3">
          <div>
            <p className="text-xs font-semibold text-[#1B1E32]">
              Good Evening, Admin
            </p>
            <p className="text-[11px] text-gray-400">
              {email} • Management Console
            </p>
          </div>
          <div className="flex items-center gap-3">
            <select
              value={regionScope}
              onChange={(e) => setRegionScope(e.target.value)}
              className="rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-xs font-medium text-[#1B1E32]"
            >
              <option value="Global">Global</option>
              <option value="Indian">India (IN)</option>
              <option value="American">USA (US)</option>
              <option value="Thai">Thailand (TH)</option>
              <option value="Russian">Russia (RU)</option>
            </select>
            <button
              type="button"
              onClick={() => notify('All metrics refreshed.')}
              className="rounded-lg border border-gray-200 p-1.5 text-gray-500 hover:text-[#1B1E32]"
              aria-label="Notifications"
            >
              <Bell className="h-4 w-4" />
            </button>
            <Link
              href="/"
              className="rounded-lg bg-[#1B1E32] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#2C314E]"
            >
              View Site
            </Link>
          </div>
        </header>

        <main className="flex-1 p-6">
          {notice && (
            <div className="mb-4 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs font-medium text-emerald-800">
              <CheckCircle2 className="h-4 w-4" />
              {notice}
            </div>
          )}

          {section === 'overview' && (
            <div className="space-y-6">
              {/* Overview Header */}
              <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-gray-200 bg-white p-5">
                <div>
                  <h1 className="text-lg font-bold text-[#1B1E32]">
                    Maya Jaal Mei — {regionScope} Overview
                  </h1>
                  <p className="text-xs text-gray-500">
                    Real-time companion supply, swipe matches, and subscription metrics.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => notify('Dashboard synced.')}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white px-3.5 py-2 text-xs font-semibold text-[#1B1E32] hover:bg-gray-50"
                >
                  <RefreshCw className="h-3.5 w-3.5" /> Refresh
                </button>
              </div>

              {/* 6 KPI Cards */}
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
                {[
                  { label: 'ACTIVE COMPANIONS', value: filteredCompanions.length, sub: 'Live personas' },
                  { label: 'PRO PRICE', value: `₹${proPriceInr}`, sub: 'Monthly plan' },
                  { label: 'AD REWARD', value: `+${adRewardCredits}`, sub: 'Credits per ad' },
                  { label: 'FREE CREDITS', value: '10', sub: 'Daily allowance' },
                  { label: 'SWIPE DECK', value: 'Active', sub: 'Match & Date' },
                  { label: 'SITEMAP', value: 'Live ✓', sub: '/sitemap.xml' },
                ].map((kpi) => (
                  <div
                    key={kpi.label}
                    className="rounded-xl border border-gray-200 bg-white p-4"
                  >
                    <p className="text-[10px] font-bold uppercase tracking-wider text-gray-400">
                      {kpi.label}
                    </p>
                    <p className="mt-1.5 text-2xl font-extrabold text-[#1B1E32]">
                      {kpi.value}
                    </p>
                    <p className="mt-0.5 text-[11px] text-gray-500">{kpi.sub}</p>
                  </div>
                ))}
              </div>

              {/* Growth Trends Card */}
              <div className="rounded-2xl border border-gray-200 bg-white p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="text-sm font-bold text-[#1B1E32]">
                      Marketplace Growth Trends — {regionScope}
                    </h2>
                    <p className="text-xs text-gray-500">
                      Monthly chats, swipe matches, and subscription progression.
                    </p>
                  </div>
                  <div className="flex gap-1.5">
                    {(['Chats', 'Matches', 'Revenue'] as const).map((m) => (
                      <button
                        key={m}
                        type="button"
                        onClick={() => setTrendMetric(m)}
                        className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                          trendMetric === m
                            ? 'bg-[#D62839] text-white'
                            : 'border border-gray-200 bg-white text-gray-600'
                        }`}
                      >
                        {m}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="mt-6 flex h-40 items-center justify-center rounded-xl border border-dashed border-gray-200 bg-gray-50 text-xs text-gray-500">
                  {trendMetric} telemetry chart ready — connect Supabase Analytics in Stage E.
                </div>
              </div>
            </div>
          )}

          {section === 'companions' && (
            <div className="rounded-2xl border border-gray-200 bg-white p-5">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-sm font-bold text-[#1B1E32]">
                  Companions Roster ({filteredCompanions.length})
                </h2>
                <button
                  type="button"
                  onClick={() => notify('Add Companion modal ready.')}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#D62839] px-3.5 py-2 text-xs font-semibold text-white"
                >
                  <Plus className="h-3.5 w-3.5" /> Add Companion
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="border-b border-gray-200 text-gray-400">
                    <tr>
                      <th className="py-2.5">Name</th>
                      <th className="py-2.5">Region</th>
                      <th className="py-2.5">Gender</th>
                      <th className="py-2.5">Vibe</th>
                      <th className="py-2.5">Profile</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {filteredCompanions.map((c) => (
                      <tr key={c.id}>
                        <td className="py-3 font-semibold text-[#1B1E32]">
                          {c.name}, {c.age}
                        </td>
                        <td className="py-3 text-gray-600">{c.region}</td>
                        <td className="py-3 capitalize text-gray-500">{c.gender}</td>
                        <td className="py-3 text-[#D62839]">{c.vibe}</td>
                        <td className="py-3">
                          <Link
                            href={`/character/${c.id}`}
                            className="font-medium text-[#1B1E32] underline"
                          >
                            View
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {section === 'subscriptions' && (
            <div className="space-y-6">
              <div className="grid gap-4 sm:grid-cols-3">
                {[
                  { name: 'Free Tier', price: '₹0', desc: '10 daily messages + rewarded ads' },
                  { name: 'Maya Pro', price: `₹${proPriceInr}/mo`, desc: 'Unlimited chat, voice notes & Text Decoder' },
                  { name: 'VIP Annual', price: '₹2,499/yr', desc: 'All Pro features + priority video calls' },
                ].map((plan) => (
                  <div
                    key={plan.name}
                    className="rounded-2xl border border-gray-200 bg-white p-5"
                  >
                    <p className="text-xs font-bold uppercase tracking-wider text-[#D62839]">
                      {plan.name}
                    </p>
                    <p className="mt-2 text-2xl font-extrabold text-[#1B1E32]">
                      {plan.price}
                    </p>
                    <p className="mt-1 text-xs text-gray-500">{plan.desc}</p>
                  </div>
                ))}
              </div>

              <div className="max-w-lg rounded-2xl border border-gray-200 bg-white p-6 space-y-4">
                <h2 className="text-sm font-bold text-[#1B1E32]">
                  Subscriptions &amp; Rewarded Ads
                </h2>
                <div>
                  <label className="mb-1 block text-xs text-gray-600">
                    Maya Pro Monthly Price (INR ₹)
                  </label>
                  <input
                    type="text"
                    value={proPriceInr}
                    onChange={(e) => setProPriceInr(e.target.value)}
                    className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs text-gray-600">
                    Credits Per Rewarded Ad
                  </label>
                  <input
                    type="text"
                    value={adRewardCredits}
                    onChange={(e) => setAdRewardCredits(e.target.value)}
                    className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => notify('Subscription & ad settings saved.')}
                  className="rounded-lg bg-[#D62839] px-5 py-2 text-xs font-semibold text-white"
                >
                  Save Plans
                </button>
              </div>
            </div>
          )}

          {section === 'seo' && (
            <div className="max-w-lg rounded-2xl border border-gray-200 bg-white p-6 space-y-4">
              <h2 className="text-sm font-bold text-[#1B1E32]">
                SEO &amp; Google Site Kit
              </h2>
              <div>
                <label className="mb-1 block text-xs text-gray-600">
                  GA4 Measurement ID
                </label>
                <input
                  type="text"
                  value={gaId}
                  onChange={(e) => setGaId(e.target.value)}
                  className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs text-gray-600">
                  Google Search Console Verification
                </label>
                <input
                  type="text"
                  value={gscCode}
                  onChange={(e) => setGscCode(e.target.value)}
                  placeholder="google-site-verification=..."
                  className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm"
                />
              </div>
              <div>
                <label className="mb-1 block text-xs text-gray-600">
                  AdSense Publisher ID
                </label>
                <input
                  type="text"
                  value={adsenseId}
                  onChange={(e) => setAdsenseId(e.target.value)}
                  className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm"
                />
              </div>
              <button
                type="button"
                onClick={() => notify('Google Site Kit settings saved.')}
                className="rounded-lg bg-[#D62839] px-5 py-2 text-xs font-semibold text-white"
              >
                Save SEO Settings
              </button>
            </div>
          )}

          {section === 'users' && (
            <div className="rounded-2xl border border-gray-200 bg-white p-5">
              <h2 className="mb-4 text-sm font-bold text-[#1B1E32]">
                Users &amp; Credits
              </h2>
              <table className="w-full text-left text-xs">
                <thead className="border-b border-gray-200 text-gray-400">
                  <tr>
                    <th className="py-2">User</th>
                    <th className="py-2">Plan</th>
                    <th className="py-2">Credits</th>
                    <th className="py-2">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {[
                    { email: 'rahul.k@gmail.com', plan: 'Maya Pro', credits: 'Unlimited' },
                    { email: 'arjun.m@outlook.com', plan: 'Free', credits: '6 left' },
                    { email: 'vikram.s@yahoo.com', plan: 'Free', credits: '10 left' },
                  ].map((u) => (
                    <tr key={u.email}>
                      <td className="py-3 font-medium text-[#1B1E32]">{u.email}</td>
                      <td className="py-3 text-[#D62839]">{u.plan}</td>
                      <td className="py-3 text-gray-600">{u.credits}</td>
                      <td className="py-3">
                        <button
                          type="button"
                          onClick={() => notify(`Granted +10 credits to ${u.email}`)}
                          className="rounded-md border border-gray-200 px-2.5 py-1 text-[11px] font-semibold hover:bg-gray-50"
                        >
                          +10 Credits
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {section === 'marketing' && (
            <div className="max-w-lg rounded-2xl border border-gray-200 bg-white p-6 space-y-4">
              <h2 className="text-sm font-bold text-[#1B1E32]">
                Email &amp; Push Broadcast
              </h2>
              <input
                type="text"
                placeholder="Subject (e.g. Maya sent you a voice note 👀)"
                className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm"
              />
              <textarea
                rows={3}
                placeholder="Message body..."
                className="w-full rounded-lg border border-gray-200 p-3 text-sm"
              />
              <button
                type="button"
                onClick={() => notify('Email & push broadcast queued.')}
                className="rounded-lg bg-[#D62839] px-5 py-2 text-xs font-semibold text-white"
              >
                Send Broadcast
              </button>
            </div>
          )}

          {section === 'ads' && (
            <div className="rounded-2xl border border-gray-200 bg-white p-5">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-sm font-bold text-[#1B1E32]">
                  Partner &amp; Ad Campaigns
                </h2>
                <button
                  type="button"
                  onClick={() => notify('New ad campaign created.')}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#D62839] px-3.5 py-2 text-xs font-semibold text-white"
                >
                  <Plus className="h-3.5 w-3.5" /> New Campaign
                </button>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {[
                  { name: 'Hotelzz.in Staycations', slot: 'Chat Sidebar + Landing', status: 'Active' },
                  { name: 'Pets24x7.com Care', slot: 'Partner Spotlight', status: 'Active' },
                  { name: 'Wedeazzy.com Milestones', slot: 'Partner Spotlight', status: 'Active' },
                  { name: 'Psyber.co Digital', slot: 'Partner Spotlight', status: 'Active' },
                ].map((ad) => (
                  <div
                    key={ad.name}
                    className="flex items-center justify-between rounded-xl border border-gray-200 p-4"
                  >
                    <div>
                      <p className="text-xs font-bold text-[#1B1E32]">{ad.name}</p>
                      <p className="text-[11px] text-gray-500">{ad.slot}</p>
                    </div>
                    <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-semibold text-emerald-700">
                      {ad.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
