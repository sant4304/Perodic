
import React, { useState } from "react";
import { motion } from "framer-motion";

const symbols = (
  "H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar " +
  "K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr " +
  "Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe " +
  "Cs Ba La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu " +
  "Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn " +
  "Fr Ra Ac Th Pa U Np Pu Am Cm Bk Cf Es Fm Md No Lr " +
  "Rf Db Sg Bh Hs Mt Ds Rg Cn Nh Fl Mc Lv Ts Og"
).split(" ");

const range = (start, count) =>
  Array.from({ length: count }, (_, i) => start + i);

const empty = (n) => Array(n).fill(null);

const rows = [
  [1, ...empty(16), 2],
  [3, 4, ...empty(10), ...range(5, 6)],
  [11, 12, ...empty(10), ...range(13, 6)],
  range(19, 18),
  range(37, 18),
  [55, 56, null, ...range(72, 15)],
  [87, 88, null, ...range(104, 15)],
  empty(18),
  [null, null, ...range(57, 15), null],
  [null, null, ...range(89, 15), null],
];

const getColor = (n) => {
  if ([2, 10, 18, 36, 54, 86, 118].includes(n))
    return "#a78bfa";

  if ([3, 11, 19, 37, 55, 87].includes(n))
    return "#f472b6";

  if ([4, 12, 20, 38, 56, 88].includes(n))
    return "#fb923c";

  if (n >= 57 && n <= 71)
    return "#facc15";

  if (n >= 89 && n <= 103)
    return "#f87171";

  if ([1, 6, 7, 8, 15, 16, 34].includes(n))
    return "#4ade80";

  if ([9, 17, 35, 53, 85, 117].includes(n))
    return "#38bdf8";

  return "#2dd4bf";
};

const Rout = () => {
  const [selected, setSelected] = useState(1);
  const [search, setSearch] = useState("");

  const color = getColor(selected);

  const filteredElements = range(1, 118).filter(
    (number) =>
      symbols[number - 1]
        .toLowerCase()
        .includes(search.toLowerCase().trim()) ||
      String(number) === search.trim()
  );

  // Reusable Element Card

  const renderElement = (number) => {
    const elementColor = getColor(number);

    return (
      <motion.button
        key={number}
        type="button"
        initial={{
          opacity: 0,
          scale: 0.5,
          y: 20,
        }}
        animate={{
          opacity: 1,
          scale: 1,
          y: 0,
        }}
        transition={{
          duration: 0.35,
          delay: number * 0.005,
        }}
        whileHover={{
          scale: 1.12,
          zIndex: 20,
          boxShadow: `0 0 20px ${elementColor}`,
        }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setSelected(number)}
        aria-pressed={selected === number}
        aria-label={`${symbols[number - 1]}, atomic number ${number}`}
        className="relative flex aspect-square w-full min-w-0 cursor-pointer flex-col items-center justify-center rounded-lg border backdrop-blur-sm sm:rounded-xl"
        style={{
          color: elementColor,
          borderColor:
            selected === number
              ? "#ffffff"
              : `${elementColor}70`,
          backgroundColor: `${elementColor}18`,
          boxShadow:
            selected === number
              ? `0 0 15px ${elementColor}60`
              : "none",
        }}
      >
        <span className="absolute left-1.5 top-1 text-[9px] sm:text-[10px]">
          {number}
        </span>

        <span className="text-xl font-bold sm:text-2xl lg:text-lg xl:text-2xl">
          {symbols[number - 1]}
        </span>
      </motion.button>
    );
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#050816] text-white">

      {/* Animated Background */}

      <motion.div
        animate={{
          x: [0, 80, 0],
          y: [0, 80, 0],
          scale: [1, 1.3, 1],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute left-0 top-0 h-48 w-48 rounded-full bg-purple-600/20 blur-[80px] sm:h-96 sm:w-96 sm:blur-[120px]"
      />

      <motion.div
        animate={{
          x: [0, -80, 0],
          y: [0, -80, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none absolute bottom-0 right-0 h-48 w-48 rounded-full bg-cyan-500/20 blur-[80px] sm:h-96 sm:w-96 sm:blur-[120px]"
      />

      {/* Floating Particles */}

      {Array.from({ length: 25 }, (_, i) => (
        <motion.div
          key={i}
          className="pointer-events-none absolute h-1 w-1 rounded-full bg-cyan-400"
          style={{
            left: `${(i * 37) % 100}%`,
            top: `${(i * 23) % 100}%`,
          }}
          animate={{
            y: [0, -40, 0],
            opacity: [0.2, 1, 0.2],
          }}
          transition={{
            duration: 3 + (i % 5),
            delay: i * 0.15,
            repeat: Infinity,
          }}
        />
      ))}

      {/* Main Container */}

      <main className="relative z-10 mx-auto w-full max-w-[1500px] px-3 py-6 sm:px-6 sm:py-10 lg:px-10">

        {/* Heading */}

        <motion.header
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <p className="mb-3 text-[9px] tracking-[3px] text-cyan-400 sm:text-xs sm:tracking-[6px]">
            EXPLORE THE UNIVERSE
          </p>

          <h1 className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500 bg-clip-text text-4xl font-extrabold text-transparent sm:text-5xl md:text-6xl lg:text-7xl">
            Periodic Table
          </h1>

          <p className="mt-3 text-xs text-gray-400 sm:text-base">
            118 Elements. Infinite Possibilities.
          </p>
        </motion.header>

        {/* Animated Atomic Structure */}

        <section className="my-5 flex flex-col items-center sm:my-10">

          <div className="relative grid aspect-square w-full max-w-[260px] place-items-center sm:max-w-[320px] lg:max-w-[380px]">

            {/* Atom Background Glow */}

            <motion.div
              animate={{
                scale: [1, 1.4, 1],
                opacity: [0.15, 0.4, 0.15],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
              }}
              className="absolute h-28 w-28 rounded-full blur-[60px] sm:h-48 sm:w-48 sm:blur-[80px]"
              style={{ backgroundColor: color }}
            />

            {/* Moving Electron Orbits */}

            <svg
              viewBox="0 0 320 320"
              className="absolute inset-0 h-full w-full"
              aria-hidden="true"
            >
              {[0, 60, 120].map((angle, index) => (
                <g
                  key={index}
                  transform={`rotate(${angle} 160 160)`}
                >
                  {/* Orbit Ring */}

                  <ellipse
                    cx="160"
                    cy="160"
                    rx="140"
                    ry="58"
                    fill="none"
                    stroke={color}
                    strokeWidth="1.5"
                    strokeOpacity="0.5"
                  />

                  {/* Moving Electron */}

                  <circle
                    r="6"
                    fill={color}
                    style={{
                      filter: `drop-shadow(0 0 8px ${color})`,
                    }}
                  >
                    <animateMotion
                      dur={`${2 + index}s`}
                      repeatCount="indefinite"
                      path="M 300,160 A 140,58 0 1,1 20,160 A 140,58 0 1,1 300,160"
                    />
                  </circle>
                </g>
              ))}
            </svg>

            {/* Glowing Nucleus */}

            <motion.div
              animate={{
                scale: [1, 1.1, 1],
                boxShadow: [
                  `0 0 20px ${color}`,
                  `0 0 45px ${color}`,
                  `0 0 20px ${color}`,
                ],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
              className="relative z-10 flex h-16 w-16 flex-col items-center justify-center rounded-full border bg-[#10182e] sm:h-24 sm:w-24"
              style={{ borderColor: color }}
            >
              <span className="text-[10px] text-gray-400 sm:text-xs">
                {selected}
              </span>

              <motion.span
                key={selected}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="text-2xl font-bold sm:text-4xl"
                style={{ color }}
              >
                {symbols[selected - 1]}
              </motion.span>
            </motion.div>
          </div>

          {/* Selected Element Details */}

          <motion.div
            key={selected}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="w-full max-w-md text-center"
            aria-live="polite"
          >
            <h2
              className="mb-4 text-3xl font-bold sm:text-4xl"
              style={{ color }}
            >
              {symbols[selected - 1]}
            </h2>

            <div className="grid grid-cols-3 gap-2 sm:gap-4">

              <div className="rounded-xl border border-white/10 bg-white/5 px-2 py-3 backdrop-blur-md sm:p-4">
                <p className="text-[10px] text-gray-400 sm:text-xs">
                  Atomic Number
                </p>

                <h3 className="mt-2 text-xl font-bold sm:text-2xl">
                  {selected}
                </h3>
              </div>

              <div className="rounded-xl border border-white/10 bg-white/5 px-2 py-3 backdrop-blur-md sm:p-4">
                <p className="text-[10px] text-gray-400 sm:text-xs">
                  Protons
                </p>

                <h3 className="mt-2 text-xl font-bold text-purple-400 sm:text-2xl">
                  {selected}
                </h3>
              </div>

              <div className="rounded-xl border border-white/10 bg-white/5 px-2 py-3 backdrop-blur-md sm:p-4">
                <p className="text-[10px] text-gray-400 sm:text-xs">
                  Electrons
                </p>

                <h3 className="mt-2 text-xl font-bold text-cyan-400 sm:text-2xl">
                  {selected}
                </h3>
              </div>

            </div>
          </motion.div>
        </section>

        {/* Search Bar */}

        <div className="mx-auto mb-6 w-full max-w-md">
          <div className="relative">

            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-4-4" />
            </svg>

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search symbol or atomic number..."
              aria-label="Search elements"
              className="w-full rounded-xl border border-white/10 bg-white/5 py-3 pl-12 pr-10 text-base text-white outline-none backdrop-blur-xl transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-400/20"
            />

            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                aria-label="Clear search"
                className="absolute right-4 top-1/2 -translate-y-1/2 text-xl text-gray-400 hover:text-white"
              >
                ×
              </button>
            )}
          </div>
        </div>

        {/* Mobile Layout Information */}

        <p className="mb-4 text-center text-xs text-gray-500 lg:hidden">
          Tap any element to explore its atomic structure
        </p>

        {/* Periodic Table */}

        {search.trim() ? (

          /* Search Results */

          <section>
            <p className="mb-4 text-sm text-gray-400">
              {filteredElements.length} elements found
            </p>

            {filteredElements.length > 0 ? (
              <div className="grid grid-cols-4 gap-2 min-[400px]:grid-cols-5 sm:grid-cols-8 lg:grid-cols-12">
                {filteredElements.map(renderElement)}
              </div>
            ) : (
              <div className="py-12 text-center text-gray-400">
                No elements found.
              </div>
            )}
          </section>

        ) : (

          <>

            {/* Mobile and Tablet Grid */}

            <div className="grid grid-cols-4 gap-2 min-[400px]:grid-cols-5 sm:grid-cols-8 md:grid-cols-10 lg:hidden">
              {range(1, 118).map(renderElement)}
            </div>

            {/* Desktop Periodic Table */}

            <div className="hidden lg:grid lg:grid-cols-[repeat(18,minmax(0,1fr))] lg:gap-1.5 xl:gap-2">
              {rows.flat().map((number, index) => {
                if (number === null) {
                  return <div key={`empty-${index}`} />;
                }

                return renderElement(number);
              })}
            </div>

          </>

        )}

        {/* Element Color Legend */}

        <section className="mt-8 flex flex-wrap justify-center gap-x-4 gap-y-3 rounded-2xl border border-white/10 bg-white/5 p-4 sm:mt-12 sm:p-6">

          {[
            ["Alkali Metals", "#f472b6"],
            ["Alkaline Earth Metals", "#fb923c"],
            ["Noble Gases", "#a78bfa"],
            ["Nonmetals", "#4ade80"],
            ["Halogens", "#38bdf8"],
            ["Lanthanides", "#facc15"],
            ["Actinides", "#f87171"],
            ["Other Elements", "#2dd4bf"],
          ].map(([name, legendColor]) => (
            <div
              key={name}
              className="flex items-center gap-2"
            >
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{
                  backgroundColor: legendColor,
                  boxShadow: `0 0 8px ${legendColor}`,
                }}
              />

              <span className="text-[10px] text-gray-300 sm:text-xs">
                {name}
              </span>
            </div>
          ))}

        </section>

        {/* Footer */}

        <footer className="pb-5 pt-8 text-center">

          <motion.p
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{
              duration: 3,
              repeat: Infinity,
            }}
            className="text-[10px] tracking-[2px] text-cyan-400 sm:text-sm sm:tracking-widest"
          >
            DISCOVER THE BUILDING BLOCKS OF THE UNIVERSE
          </motion.p>

          <p className="mt-3 text-[10px] text-gray-500 sm:text-xs">
            Decorative orbital visualization
          </p>

          <p className="mt-2 text-[10px] text-gray-600 sm:text-xs">
            Built with React, Tailwind CSS & Framer Motion
          </p>

        </footer>

      </main>
    </div>
  );
};

export default Rout;
