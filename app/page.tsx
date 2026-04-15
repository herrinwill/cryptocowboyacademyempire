'use client';

import { useState } from 'react';

export default function Page() {
  const [activeTab, setActiveTab] = useState<'studies' | 'recess'>('studies');

  return (
    <main className="min-h-screen bg-[#F8F1E3] p-4 text-[#3F2A1F] sm:p-6">
      <div className="mx-auto max-w-6xl space-y-4 sm:space-y-6">
        <header className="flex items-center justify-between rounded-2xl border border-[#E7D6B8] bg-[#FFF8EC] px-4 py-3 shadow-sm sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#D4AF37] font-bold text-[#3F2A1F]">
              ML
            </div>
            <div>
              <p className="text-base font-bold sm:text-lg">Miss Ledger&apos;s Academy</p>
              <p className="text-xs text-[#6E5543] sm:text-sm">Welcome back, Scholar</p>
            </div>
          </div>
        </header>

        <div className="grid gap-4 lg:grid-cols-[220px_1fr]">
          <aside className="rounded-2xl border border-[#E7D6B8] bg-[#FFF8EC] p-4 shadow-sm">
            <p className="mb-3 text-xs font-bold uppercase tracking-wider text-[#8A6A3F]">Menu</p>
            <div className="space-y-2">
              <button
                type="button"
                onClick={() => setActiveTab('studies')}
                className={`w-full rounded-xl px-4 py-3 text-left font-semibold transition ${
                  activeTab === 'studies'
                    ? 'bg-[#3F2A1F] text-[#F8F1E3]'
                    : 'bg-[#F2E4CC] text-[#3F2A1F] hover:bg-[#E9D6B5]'
                }`}
              >
                📖 Studies
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('recess')}
                className={`w-full rounded-xl px-4 py-3 text-left font-semibold transition ${
                  activeTab === 'recess'
                    ? 'bg-[#3F2A1F] text-[#F8F1E3]'
                    : 'bg-[#F2E4CC] text-[#3F2A1F] hover:bg-[#E9D6B5]'
                }`}
              >
                🎲 Recess
              </button>
            </div>
          </aside>

          <section className="rounded-2xl border border-[#E7D6B8] bg-[#FFFCF6] p-5 shadow-sm sm:p-6">
            {activeTab === 'studies' ? (
              <div className="space-y-4">
                <h1 className="text-2xl font-bold sm:text-3xl">Good morning, Scholar</h1>
                <p className="text-sm text-[#6E5543] sm:text-base">
                  Here are your studies for today.
                </p>

                <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                  <article className="rounded-xl border border-[#E7D6B8] bg-[#FFF8EC] p-4">
                    <h2 className="font-semibold">Frontier Arithmetic</h2>
                    <p className="mt-1 text-sm text-[#6E5543]">Lesson 3 of 8</p>
                  </article>
                  <article className="rounded-xl border border-[#E7D6B8] bg-[#FFF8EC] p-4">
                    <h2 className="font-semibold">Ledger Logic</h2>
                    <p className="mt-1 text-sm text-[#6E5543]">Lesson 5 of 10</p>
                  </article>
                  <article className="rounded-xl border border-[#E7D6B8] bg-[#FFF8EC] p-4">
                    <h2 className="font-semibold">Telegraph Writing</h2>
                    <p className="mt-1 text-sm text-[#6E5543]">Lesson 2 of 6</p>
                  </article>
                </div>
              </div>
            ) : (
              <div className="flex min-h-[280px] flex-col items-center justify-center text-center">
                <p className="text-5xl">🤠</p>
                <h1 className="mt-3 text-2xl font-bold sm:text-3xl">Recess Time</h1>
                <p className="mt-2 max-w-md text-sm text-[#6E5543] sm:text-base">
                  Take a quick break, stretch your legs, and come back ready to learn.
                </p>
              </div>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}
