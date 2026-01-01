import { motion as Motion } from "framer-motion";
import arrow1 from "../assets/homepage/arrow1.png";
import arrow2 from "../assets/homepage/arrow2.png";

export default function Hero() {
  return (
    <section className="relative min-h-screen bg-[#3a3f3c] text-white overflow-hidden">
      {/* NAVBAR */}
      <nav className="flex items-center justify-between px-8 py-6 border-b border-white/20">
        <div className="flex items-center gap-8">
          <div className="text-xl font-bold">◉</div>
          <ul className="hidden md:flex gap-6 text-sm text-white/80">
            <li className="hover:text-white cursor-pointer">Home</li>
            <li className="hover:text-white cursor-pointer">Store</li>
            <li className="hover:text-white cursor-pointer">About Us</li>
          </ul>
        </div>

        <button className="border border-white/40 px-4 py-2 rounded-full text-sm hover:bg-white hover:text-black transition">
          Contact Us ↗
        </button>
      </nav>

      {/* HERO BODY */}
      <div className="relative px-4 md:px-24 py-24 flex justify-center">
        {/* TEXT LAYER */}
        <div className="relative z-10 text-center max-w-5xl">
          <h1 className="text-5xl md:text-8xl font-extrabold text-white/90">
            LEVEL UP YOUR <br />
            DESIGN WITH OUR <br />
            DESIGN CLASS
          </h1>
        </div>

        {/* PROPS LAYER */}
        <div className="absolute inset-0 px-4 md:px-24 z-20 pointer-events-none">
          <div className="flex w-full h-full items-start">
            {/* ===== COLUMN 1 — 30% ===== */}
            <div className="w-[30%] pt-16 h-full flex flex-col justify-between">
              <div className="text-orange-500 text-6xl self-end font-extrabold">
                #
              </div>

              <div className="self-end pt-24 rotate-12">
                <img src={arrow2} alt="arrow" className="w-16 h-16" />
              </div>

              <div className="text-center text-sm text-white/70">
                <p>With more than</p>
                <p className="font-semibold text-white">2k+ Members</p>
                <p className="font-semibold text-white">500+ Tutorials</p>
              </div>
            </div>

            {/* ===== COLUMN 2 — 60% ===== */}
            {/* ===== COLUMN 2 — 60% ===== */}
            <div className="w-[60%] h-full flex justify-center items-center">
              <div className="relative w-full h-full [perspective:1000px]">
                {/* TOP-LEFT GLASS CARD */}
                <Motion.div
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{
                    scale: 1,
                    opacity: 1,
                    y: [0, -12, 0],
                  }}
                  transition={{
                    scale: { delay: 0.6, duration: 0.6, ease: "easeOut" },
                    opacity: { delay: 0.6, duration: 0.6 },
                    y: {
                      delay: 1.2, // float starts after appear
                      duration: 5,
                      repeat: Infinity,
                      ease: "easeInOut",
                    },
                  }}
                  className="hidden md:block absolute top-[22%] left-[14%]"
                >
                  <div
                    className="
          -rotate-6
          w-24 h-30
          rounded-2xl
          bg-black/10
          backdrop-blur-sm
          border border-white/20
          shadow-xl
          flex flex-col items-center justify-center gap-3
          transition-transform duration-300
          [transform-style:preserve-3d] [transform:perspective(5000px)_rotateX(10deg)_rotateY(10deg)]
          hover:shadow-[0_0_25px_rgba(249,115,22,0.25)]
        "
                  >
                    {/* Center Circle */}
                    <div className="w-7 h-7 rounded-full bg-white/90 flex items-center justify-center">
                      <img
                        src="/logos/figma.svg"
                        alt="figma"
                        className="w-5 h-5"
                      />
                    </div>

                    {/* Text */}
                    <p className="text-xs text-white/80 font-medium">Figma</p>
                  </div>
                </Motion.div>

                {/* BOTTOM-RIGHT GLASS CARD */}
                <Motion.div
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{
                    scale: 1,
                    opacity: 1,
                    y: [0, 12, 0],
                  }}
                  transition={{
                    scale: { delay: 0.8, duration: 0.6, ease: "easeOut" },
                    opacity: { delay: 0.8, duration: 0.6 },
                    y: {
                      delay: 1.4, // start floating AFTER appearing
                      duration: 6,
                      repeat: Infinity,
                      ease: "easeInOut",
                    },
                  }}
                  className="hidden md:block absolute bottom-[20%] right-[16%]"
                >
                  <div
                    className="
          rotate-6
          w-24 h-30
          rounded-2xl
          bg-black/10
          backdrop-blur-sm
          border border-white/20
          shadow-xl
          flex flex-col items-center justify-center gap-3
          transition-transform duration-300
          hover:shadow-[0_0_25px_rgba(249,115,22,0.25)]
          [transform-style:preserve-3d] [transform:perspective(5000px)_rotateX(-10deg)_rotateY(10deg)]
        "
                  >
                    {/* Center Circle */}
                    <div className="w-10 h-10 rounded-full bg-white/90 flex items-center justify-center">
                      <img
                        src="/logos/react.svg"
                        alt="react"
                        className="w-5 h-5"
                      />
                    </div>

                    {/* Text */}
                    <p className="text-xs text-white/80 font-medium">React</p>
                  </div>
                </Motion.div>
              </div>
            </div>

            {/* ===== COLUMN 3 — 30% ===== */}
            <div className="w-[30%] h-full pt-30 flex flex-col justify-between items-center">
              <div className="-rotate-12 self-start">
                <img src={arrow1} alt="Arrow" className="h-24 w-24" />
              </div>

              <div className="pt-52 pl-8 self-start hidden md:block">
                <div className="w-20 h-20 rounded-full bg-orange-500 flex items-center justify-center text-xs font-bold text-black">
                  WE ARE GOLD
                </div>
              </div>

              <button className="pointer-events-auto flex items-center gap-2 border border-white/40 px-6 py-3 rounded-full hover:bg-white hover:text-black transition">
                Join Us ↗
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
