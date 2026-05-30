import { LiquidGlassBottomNav } from "@/components/liquid-glass-bottom-nav"

const stats = [
  ["Steps", "8,420"],
  ["Focus", "3h 25m"],
  ["Energy", "82%"],
]

const sessions = [
  ["Deep work", "09:00", "Design system audit", "bg-[#e96852]"],
  ["Review", "11:30", "Prototype checks", "bg-[#2f7f96]"],
  ["Ship", "14:00", "Interaction polish", "bg-[#e5bd42]"],
  ["Reset", "18:15", "Notes and planning", "bg-[#4f9366]"],
]

const cards = [
  ["Motion", "The nav keeps a live distortion layer while the page scrolls underneath."],
  ["Touch", "Press and drag across the tabs to move the active pill with your finger."],
  ["Glass", "Bright blocks and soft panels make the backdrop filter easier to inspect."],
  ["Mobile", "Safe-area padding keeps the control above the bottom edge on phones."],
]

export default function Home() {
  return (
    <main className="min-h-screen overflow-x-hidden px-5 pb-44 pt-7">
      <section className="mx-auto flex w-full max-w-[430px] flex-col gap-6">
        <div className="pt-5">
          <p className="m-0 text-sm font-semibold uppercase tracking-[0.18em] text-black/55">
            Mobile prototype
          </p>
          <h1 className="m-0 mt-3 text-[2.65rem] font-black leading-[0.92] text-black">
            Liquid glass nav
          </h1>
          <p className="mt-4 max-w-[22rem] text-base leading-7 text-black/68">
            A fixed bottom tab bar with distortion, shine, tint, active glow, and touch-friendly hit targets.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-3">
          {stats.map(([label, value]) => (
            <div
              key={label}
              className="rounded-[1.25rem] border border-white/60 bg-white/42 p-4 shadow-[0_18px_45px_rgba(29,31,33,0.08)] backdrop-blur-md"
            >
              <p className="m-0 text-xs font-bold uppercase tracking-[0.14em] text-black/45">
                {label}
              </p>
              <p className="m-0 mt-3 text-xl font-black text-black">{value}</p>
            </div>
          ))}
        </div>

        <div className="rounded-[1.5rem] border border-white/70 bg-white/36 p-5 shadow-[0_24px_60px_rgba(29,31,33,0.1)] backdrop-blur-xl">
          <p className="m-0 text-sm font-bold uppercase tracking-[0.16em] text-black/50">
            Today
          </p>
          <h2 className="m-0 mt-3 text-2xl font-black text-black">Daily rhythm</h2>
          <div className="mt-5 flex flex-col gap-4">
            {["Morning review", "Design sprint", "Evening reset"].map((item, index) => (
              <div key={item} className="flex items-center gap-4">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-black text-sm font-black text-white">
                  {index + 1}
                </span>
                <div>
                  <p className="m-0 font-bold text-black">{item}</p>
                  <p className="m-0 mt-1 text-sm text-black/55">Tap the glass nav to switch sections.</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {cards.map(([title, body], index) => (
            <div
              key={title}
              className="min-h-40 rounded-[1.35rem] border border-white/65 bg-white/32 p-4 shadow-[0_18px_45px_rgba(29,31,33,0.08)] backdrop-blur-lg"
            >
              <div
                className={[
                  "mb-5 h-2.5 w-14 rounded-full",
                  ["bg-[#e96852]", "bg-[#2f7f96]", "bg-[#e5bd42]", "bg-[#4f9366]"][index],
                ].join(" ")}
              />
              <h2 className="m-0 text-lg font-black text-black">{title}</h2>
              <p className="m-0 mt-3 text-sm leading-6 text-black/60">{body}</p>
            </div>
          ))}
        </div>

        <div className="overflow-hidden rounded-[1.6rem] border border-white/70 bg-black text-white shadow-[0_26px_70px_rgba(29,31,33,0.18)]">
          <div className="h-44 bg-[linear-gradient(135deg,#e96852_0%,#e5bd42_34%,#2f7f96_67%,#4f9366_100%)]" />
          <div className="p-5">
            <p className="m-0 text-sm font-bold uppercase tracking-[0.16em] text-white/52">
              Scroll test
            </p>
            <h2 className="m-0 mt-3 text-2xl font-black">Color passes under glass</h2>
            <p className="m-0 mt-3 text-sm leading-6 text-white/68">
              Move this panel behind the bottom nav and watch the tint, shine, and distortion shift against the high-contrast background.
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          {sessions.map(([title, time, detail, color]) => (
            <div
              key={title}
              className="flex items-center gap-4 rounded-[1.35rem] border border-white/70 bg-white/38 p-4 shadow-[0_18px_45px_rgba(29,31,33,0.08)] backdrop-blur-lg"
            >
              <span className={`h-14 w-3 shrink-0 rounded-full ${color}`} />
              <div className="min-w-0 flex-1">
                <p className="m-0 text-xs font-black uppercase tracking-[0.16em] text-black/42">
                  {time}
                </p>
                <h2 className="m-0 mt-1 text-lg font-black text-black">{title}</h2>
                <p className="m-0 mt-1 truncate text-sm text-black/58">{detail}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mb-12 rounded-[1.5rem] border border-white/70 bg-white/30 p-5 shadow-[0_24px_60px_rgba(29,31,33,0.1)] backdrop-blur-xl">
          <h2 className="m-0 text-2xl font-black text-black">Bottom edge check</h2>
          <p className="m-0 mt-3 text-sm leading-6 text-black/62">
            This final block sits close to the fixed nav. Scroll slowly here on mobile to inspect how the glass bends text, color, and card edges underneath it.
          </p>
        </div>
      </section>

      <LiquidGlassBottomNav />
    </main>
  )
}
