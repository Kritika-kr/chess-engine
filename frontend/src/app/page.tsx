export default function ChessLandingPage() {
  const features = [
    {
      title: "Challenging Opponent",
      desc: "Play against a challenging computer opponent that responds quickly and handles complex positions smoothly.",
    },
    {
      title: "Smooth Experience",
      desc: "Clean visuals, smooth interactions, and a comfortable dark layout designed for long chess sessions.",
    },
    {
      title: "Live Match Insights",
      desc: "See live move suggestions, evaluation updates, search depth, and game position details while you play.",
    },
    {
      title: "Complete Chess Rules",
      desc: "Supports castling, en passant, promotion, checkmate detection, stalemate handling, and complete move validation.",
    },
  ];

  return (
    <main className="min-h-screen bg-[#020705] text-white overflow-x-hidden">
      <section className="relative flex items-center justify-center min-h-screen px-6 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#04110c] via-[#020705] to-black" />

        <div className="absolute top-[-120px] left-[-120px] w-[420px] h-[420px] bg-green-500/10 blur-3xl rounded-full" />
        <div className="absolute bottom-[-140px] right-[-100px] w-[380px] h-[380px] bg-emerald-500/10 blur-3xl rounded-full" />

        <div className="relative z-10 max-w-7xl w-full grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full border border-gray-800 bg-[#0f172a]/80 backdrop-blur-sm shadow-xl mb-8">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-sm text-gray-300 tracking-wide uppercase">
                Browser Chess Engine
              </span>
            </div>

            <h1 className="text-6xl md:text-7xl font-black leading-[1.05] tracking-tight">
              Enter the Board
              <span className="block text-green-400 mt-2">
                Calm Atmosphere • Sharp Gameplay
              </span>
            </h1>

            <p className="mt-8 text-lg text-gray-400 leading-relaxed max-w-2xl">
              A smooth and responsive chess experience designed for players who enjoy clean gameplay, strong analysis tools, and a focused board-first interface.
            </p>

            <div className="flex flex-wrap gap-4 mt-10">
              <a
                href="/game"
                className="px-8 py-4 rounded-2xl bg-green-500 text-black font-bold hover:scale-[1.03] hover:shadow-[0_0_30px_rgba(34,197,94,0.25)] transition-all duration-300"
              >
                Play Now
              </a>

              <a
                href="https://github.com/Kritika-kr/chess-engine"
                target="_blank"
                className="px-8 py-4 rounded-2xl border border-gray-700 bg-[#111827]/80 backdrop-blur-sm hover:border-green-500/40 hover:bg-[#1f2937] transition-all duration-300"
              >
                View Source
              </a>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-12 max-w-xl">
              <div className="p-5 rounded-2xl border border-gray-800 bg-[#111827]/80 backdrop-blur-sm shadow-xl hover:border-gray-600 transition-all duration-300">
                <div className="text-3xl font-bold text-green-400">AI</div>
                <div className="text-sm text-gray-400 mt-1">
                  Minimax + Alpha Beta
                </div>
              </div>

              <div className="p-5 rounded-2xl border border-gray-800 bg-[#111827]/80 backdrop-blur-sm shadow-xl hover:border-gray-600 transition-all duration-300">
                <div className="text-3xl font-bold text-green-400">Live</div>
                <div className="text-sm text-gray-400 mt-1">
                  Engine Analysis
                </div>
              </div>
            </div>
          </div>

          <div className="relative flex justify-center">
            <div className="absolute inset-0 bg-green-500/5 blur-3xl rounded-full" />

            <div className="relative aspect-square w-full max-w-[620px] rounded-[2rem] border border-gray-800 bg-[#0f172a]/80 backdrop-blur-sm p-6 shadow-[0_0_70px_rgba(34,197,94,0.12)] animate-in fade-in duration-700">
              <div className="grid grid-cols-8 rounded-2xl overflow-hidden border border-gray-700 shadow-2xl">
                {Array.from({ length: 64 }).map((_, i) => {
                  const row = Math.floor(i / 8);
                  const col = i % 8;
                  const dark = (row + col) % 2 === 1;

                  const pieces: Record<number, string> = {
                    0: '♜',
                    1: '♞',
                    2: '♝',
                    3: '♛',
                    4: '♚',
                    5: '♝',
                    6: '♞',
                    7: '♜',
                    8: '♟',
                    9: '♟',
                    10: '♟',
                    11: '♟',
                    12: '♟',
                    13: '♟',
                    14: '♟',
                    15: '♟',
                    48: '♙',
                    49: '♙',
                    50: '♙',
                    51: '♙',
                    52: '♙',
                    53: '♙',
                    54: '♙',
                    55: '♙',
                    56: '♖',
                    57: '♘',
                    58: '♗',
                    59: '♕',
                    60: '♔',
                    61: '♗',
                    62: '♘',
                    63: '♖',
                  };

                  return (
                    <div
                      key={i}
                      className={`aspect-square flex items-center justify-center text-4xl md:text-5xl transition-all duration-200 hover:brightness-110 hover:scale-[1.02] ${
                        dark ? 'bg-[#18392b]' : 'bg-[#d8e3dc]'
                      }`}
                    >
                      <span className="drop-shadow-lg select-none">
                        {pieces[i] || ''}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="grid grid-cols-3 gap-4 mt-6">
                <div className="p-4 rounded-2xl border border-gray-800 bg-black/40 backdrop-blur-sm">
                  <div className="text-xs uppercase tracking-widest text-gray-500">
                    Evaluation
                  </div>
                  <div className="text-2xl font-bold mt-2 text-green-400">
                    +0.42
                  </div>
                </div>

                <div className="p-4 rounded-2xl border border-gray-800 bg-black/40 backdrop-blur-sm">
                  <div className="text-xs uppercase tracking-widest text-gray-500">
                    Depth
                  </div>
                  <div className="text-2xl font-bold mt-2">4</div>
                </div>

                <div className="p-4 rounded-2xl border border-gray-800 bg-black/40 backdrop-blur-sm">
                  <div className="text-xs uppercase tracking-widest text-gray-500">
                    Best Move
                  </div>
                  <div className="text-2xl font-bold mt-2">e2-e4</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-24 bg-black border-t border-gray-900">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-black">Built for Long Chess Sessions</h2>
            <p className="text-gray-400 text-lg mt-4 max-w-3xl mx-auto">
              Deep green tones, soft shadows, and focused layouts create a calm late-night tournament atmosphere that keeps attention entirely on the board and gameplay.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="p-8 rounded-3xl border border-gray-800 bg-[#111827]/80 backdrop-blur-sm hover:border-green-500/40 hover:-translate-y-1 transition-all duration-300 shadow-2xl"
              >
                <h3 className="text-2xl font-bold mb-4 text-white">
                  {feature.title}
                </h3>

                <p className="text-gray-400 text-lg leading-relaxed">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-gray-900 py-8 text-center text-gray-500 bg-black">
        <p>Browser Chess Engine • Built by Kritika Kumari</p>
      </footer>
    </main>
  );
}
