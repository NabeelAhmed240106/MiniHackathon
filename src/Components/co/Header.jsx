export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full p-4 flex items-center backdrop-blur-xl bg-white/10 border-b border-white/20 shadow-lg">
      <div
        className="absolute inset-0 -z-10"
        style={{
          background: `
            radial-gradient(circle at 10% 20%, rgba(255, 20, 147, 0.2), transparent 40%),
            radial-gradient(circle at 90% 30%, rgba(0, 255, 255, 0.15), transparent 50%),
            radial-gradient(circle at 50% 80%, rgba(138, 43, 226, 0.18), transparent 55%),
            #000000
          `,
        }}
      />
      <div className="font-extrabold text-lg md:text-xl bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-400 text-transparent bg-clip-text drop-shadow-lg whitespace-nowrap">
        FoodChainPro Management
      </div>
    </header>
  );
}
