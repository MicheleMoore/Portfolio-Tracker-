import { ArrowUpRight, Layers2, Radar, ScanSearch, WalletCards } from "lucide-react";
import Link from "next/link";
import { AddressInput } from "@/components/AddressInput";
import { ClientBody } from "@/components/ClientBody";

const highlights = [
  {
    icon: <ScanSearch size={18} />,
    value: "Bitcoin testnet addresses",
    text: "Track `tb1`, `2`, `m`, and `n` wallet formats instead of forcing EVM inputs."
  },
  {
    icon: <Layers2 size={18} />,
    value: "Bitcoin-native framing",
    text: "Built back around the Bitcoin ecosystem, which is what OP_NET actually sits inside."
  },
  {
    icon: <WalletCards size={18} />,
    value: "Testnet-focused",
    text: "Read-only wallet inspection without pretending this thing is an Optimism dashboard."
  }
];

export default function HomePage() {
  return (
    <ClientBody>
      <main className="relative min-h-screen overflow-hidden px-4 py-4 md:px-6 md:py-6">
        <div className="absolute inset-0 opacity-60 [background-image:linear-gradient(rgba(0,0,0,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.05)_1px,transparent_1px)] [background-size:88px_88px]" />
        <div className="relative mx-auto max-w-[1600px]">
          <section className="overflow-hidden rounded-[2.5rem] border border-[#1b2140]/10 bg-[#fbf7f0] shadow-[0_40px_140px_rgba(20,24,40,0.08)]">
            <div className="grid min-h-[88vh] lg:grid-cols-[1.1fr_0.9fr]">
              <div className="flex flex-col justify-between p-6 md:p-10 xl:p-14">
                <div>
                  <div className="inline-flex rounded-full border border-[#1b2140]/10 bg-white px-4 py-2 text-xs font-semibold uppercase tracking-[0.35em] text-[#2654ff]">
                    OP_NET testnet radar
                  </div>
                  <h1 className="mt-8 max-w-5xl text-[3.5rem] leading-[0.88] text-[#17171c] md:text-[5.5rem] xl:text-[7.3rem]">
                    OP_NET testnet wallet tracker.
                  </h1>
                  <p className="mt-8 max-w-xl text-base leading-7 text-[#17171c]/48 md:text-lg">
                    Read-only scanning for bitcoin-style testnet wallets.
                  </p>
                  <div className="mt-10 flex flex-wrap gap-4">
                    <Link
                      href="/dashboard"
                      className="inline-flex items-center gap-2 rounded-full bg-[#17171c] px-7 py-4 text-sm font-medium text-white transition hover:translate-y-[-1px]"
                    >
                      Open dashboard
                      <ArrowUpRight size={18} />
                    </Link>
                    <div className="inline-flex items-center gap-3 rounded-full border border-[#1b2140]/10 bg-white px-6 py-4 text-sm text-[#17171c]/65">
                      <Radar size={16} />
                      Read-only local tracking
                    </div>
                  </div>
                </div>
                <div className="mt-12 grid gap-4 md:grid-cols-3">
                  {highlights.map((item) => (
                    <div key={item.value} className="rounded-[1.75rem] border border-[#1b2140]/10 bg-white p-5">
                      <div className="inline-flex rounded-2xl bg-[#1b2140] p-3 text-white">{item.icon}</div>
                      <p className="mt-6 text-xl font-semibold text-[#17171c]">{item.value}</p>
                      <p className="mt-3 text-sm leading-6 text-[#17171c]/55">{item.text}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="relative flex min-h-[520px] flex-col justify-between bg-[#1b2140] p-6 text-white md:p-10 xl:p-14">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(114,144,255,0.45),_transparent_24%),linear-gradient(145deg,transparent_0%,rgba(0,0,0,0.22)_100%)]" />
                <div className="relative flex items-start justify-between gap-6">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#9fb4ff]">Chain posture</p>
                    <p className="mt-5 text-[4.5rem] font-semibold leading-none md:text-[6rem]">OP</p>
                    <p className="mt-4 max-w-md text-base leading-7 text-white/72">
                      Bitcoin-side testnet context. No EVM framing.
                    </p>
                  </div>
                  <div className="rounded-full border border-white/20 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.3em] text-white/72">
                    Poster mode
                  </div>
                </div>
                <div className="relative mt-10 grid gap-4">
                  <div className="grid gap-4 md:grid-cols-2">
                    <div className="rounded-[1.75rem] border border-white/18 bg-white/8 p-5 backdrop-blur-sm">
                      <p className="text-xs uppercase tracking-[0.28em] text-white/55">Surface</p>
                      <p className="mt-3 text-3xl font-semibold">Testnet wallets, balances, onchain flow</p>
                    </div>
                    <div className="rounded-[1.75rem] border border-white/18 bg-[#2654ff] p-5">
                      <p className="text-xs uppercase tracking-[0.28em] text-white/65">Tone</p>
                      <p className="mt-3 text-3xl font-semibold">Bitcoin-native, not EVM cosplay</p>
                    </div>
                  </div>
                  <div className="rounded-[2rem] border border-white/16 bg-[#f2ebde] p-3 text-black shadow-[0_20px_60px_rgba(0,0,0,0.16)]">
                    <AddressInput />
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>
    </ClientBody>
  );
}
