export default function Home() {
  const features = [
    {
      title: "Thoughtful Gameplay",
      desc: "Clean interactions, smooth move handling, and a focused board-first experience designed for long chess sessions.",
    },
    {
      title: "Live Match Analysis",
      desc: "Track evaluation, best moves, depth, nodes searched, and game positions while you play.",
    },
    {
      title: "Complete Chess Rules",
      desc: "Supports castling, en passant, promotion, checkmate detection, stalemate handling, and legal move validation.",
    },
    {
      title: "Responsive Experience",
      desc: "Carefully designed layout that feels natural across desktop and laptop screens.",
    },
  ];

  return (
    <main className="min-h-screen bg-[#1e1e1e] text-white overflow-x-hidden">
      {/* HERO */}
      <section className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#1e1e1e] via-[#151515] to-black" />

        {/* Glow */}
        <div className="absolute top-[-120px] left-[-100px] w-[400px] h-[400px] rounded-full bg-[#769656]/10 blur-3xl" />

        <div className="absolute bottom-[-150px] right-[-120px] w-[400px] h-[400px] rounded-full bg-[#769656]/10 blur-3xl" />

        <div className="relative z-10 max-w-7xl w-full grid lg:grid-cols-2 gap-20 items-center">
          {/* LEFT */}
          <div>
            <div
              className="
                inline-flex items-center gap-3
                px-5 py-2 rounded-full
                border border-[#2f2f2f]
                bg-[#111111]/90
                backdrop-blur-sm
                mb-8
              "
            >
              <span className="w-2 h-2 rounded-full bg-[#769656] animate-pulse" />

              <span className="text-sm tracking-wide text-[#9ca3af] uppercase">
                Browser Chess Engine
              </span>
            </div>

            <h1 className="text-6xl md:text-7xl font-black leading-[1.05] tracking-tight">
              Enter The Board
              <span className="block text-[#769656] mt-2">
                Calm Interface • Sharp Play
              </span>
            </h1>

            <p className="mt-8 text-lg text-[#9ca3af] leading-relaxed max-w-2xl">
              A focused chess experience with smooth gameplay, readable
              analysis, responsive controls, and a premium dark interface
              designed around the board itself.
            </p>

            {/* BUTTONS */}
            <div className="flex flex-wrap gap-4 mt-10">
              <a
                href="/game"
                className="
                  px-8 py-4 rounded-2xl
                  bg-[#769656]
                  text-white
                  font-semibold
                  hover:scale-[1.03]
                  hover:shadow-[0_0_30px_rgba(118,150,86,0.25)]
                  transition-all duration-300
                "
              >
                Play Now
              </a>

              <a
                href="https://github.com/Kritika-kr/chess-engine"
                target="_blank"
                className="
                  px-8 py-4 rounded-2xl
                  border border-[#2f2f2f]
                  bg-[#111111]/90
                  hover:border-[#769656]
                  hover:bg-[#1a1a1a]
                  transition-all duration-300
                "
              >
                View Source
              </a>
            </div>

            {/* STATS */}
            <div className="grid grid-cols-2 gap-4 mt-12 max-w-xl">
              <div
                className="
                  p-5 rounded-2xl
                  border border-[#2f2f2f]
                  bg-[#111111]/90
                "
              >
                <div className="text-3xl font-bold text-[#769656]">
                  Smooth
                </div>

                <div className="text-sm text-[#9ca3af] mt-1">
                  Responsive Gameplay
                </div>
              </div>

              <div
                className="
                  p-5 rounded-2xl
                  border border-[#2f2f2f]
                  bg-[#111111]/90
                "
              >
                <div className="text-3xl font-bold text-[#769656]">
                  Live
                </div>

                <div className="text-sm text-[#9ca3af] mt-1">
                  Match Analysis
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT */}
          <div className="relative flex justify-center">
            <div
              className="
                relative
                aspect-square
                w-full
                max-w-[620px]
                rounded-[2rem]
                border border-[#2f2f2f]
                bg-[#111111]/90
                p-6
                shadow-[0_0_50px_rgba(118,150,86,0.08)]
              "
            >
              {/* BOARD */}
              <div className="grid grid-cols-8 overflow-hidden rounded-2xl border border-[#2f2f2f] shadow-2xl">
                {Array.from({ length: 64 }).map((_, i) => {
                  const row = Math.floor(i / 8);
                  const col = i % 8;

                  const dark = (row + col) % 2 === 1;

                  const pieces: Record<number, string> = {
                    0: "♜",
                    1: "♞",
                    2: "♝",
                    3: "♛",
                    4: "♚",
                    5: "♝",
                    6: "♞",
                    7: "♜",

                    8: "♟",
                    9: "♟",
                    10: "♟",
                    11: "♟",
                    12: "♟",
                    13: "♟",
                    14: "♟",
                    15: "♟",

                    48: "♙",
                    49: "♙",
                    50: "♙",
                    51: "♙",
                    52: "♙",
                    53: "♙",
                    54: "♙",
                    55: "♙",

                    56: "♖",
                    57: "♘",
                    58: "♗",
                    59: "♕",
                    60: "♔",
                    61: "♗",
                    62: "♘",
                    63: "♖",
                  };

                  return (
                    <div
                      key={i}
                      className={`
                        aspect-square
                        flex items-center justify-center
                        text-4xl md:text-5xl
                        transition-all duration-200
                        hover:brightness-110
                        ${
                          dark
                            ? "bg-[#769656]"
                            : "bg-[#eeeed2]"
                        }
                      `}
                    >
                      <span className="select-none drop-shadow-md hover:scale-110 transition-transform">
                        {pieces[i] || ""}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* ENGINE STATS */}
              <div className="grid grid-cols-3 gap-4 mt-6">
                <div className="p-4 rounded-2xl border border-[#2f2f2f] bg-black/30">
                  <div className="text-xs uppercase tracking-widest text-[#9ca3af]">
                    Evaluation
                  </div>

                  <div className="text-2xl font-bold mt-2 text-[#769656]">
                    +0.42
                  </div>
                </div>

                <div className="p-4 rounded-2xl border border-[#2f2f2f] bg-black/30">
                  <div className="text-xs uppercase tracking-widest text-[#9ca3af]">
                    Depth
                  </div>

                  <div className="text-2xl font-bold mt-2">
                    4
                  </div>
                </div>

                <div className="p-4 rounded-2xl border border-[#2f2f2f] bg-black/30">
                  <div className="text-xs uppercase tracking-widest text-[#9ca3af]">
                    Best Move
                  </div>

                  <div className="text-2xl font-bold mt-2">
                    e2-e4
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="px-6 py-24 border-t border-[#2f2f2f] bg-[#0f0f0f]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-black">
              Designed Around The Game
            </h2>

            <p className="text-[#9ca3af] text-lg mt-4 max-w-3xl mx-auto">
              Everything stays focused on the board experience — readable
              analysis, smooth controls, calm visuals, and distraction-free
              gameplay.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="
                  p-8 rounded-3xl
                  border border-[#2f2f2f]
                  bg-[#111111]/90
                  hover:border-[#769656]
                  hover:-translate-y-1
                  transition-all duration-300
                "
              >
                <h3 className="text-2xl font-bold mb-4">
                  {feature.title}
                </h3>

                <p className="text-[#9ca3af] text-lg leading-relaxed">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-[#2f2f2f] py-8 text-center text-[#9ca3af] bg-black">
        <p>Browser Chess Engine • Built by Kritika Kumari</p>
      </footer>
    </main>
  );
}