import Logo from "@/app/components/Logo";

export default function Home() {
  return (
    <div
      className="w-full h-screen bg-gray-800 shadow-[inset_0_0_60px_0_rgba(255,255,255,0.12)] relative z-10 flex flex-col py-6"
      id="HERO"
    >
      <header className="container mx-auto text-white flex items-center justify-between">
        <Logo className="h-8 w-auto text-white" />
        <button className="text-5xl">=</button>
      </header>
      <main className="container mx-auto flex flex-col text-center items-center flex-1 gap-6">
        <div className="flex flex-col pt-6">
          <h1 className="text-2xl md:text-2xl font-bold text-white">
            Welcome, here you can
          </h1>
          <p className="text-lg font-thin md:text-xl text-gray-300">
            Master any language in your native syntax.
          </p>
        </div>
        <div className="container max-w-160 h-60 flex-1 border border-white">
          {/* EXAMPLE CODE -> PRINT("HELLO WORLD") -> CONSOLE.LOG("HELLO WORLD") -> ETC */}
        </div>
        <button className="px-8 py-2 border border-white w-fit text-white rounded-lg text-lg cursor-pointer">
          Try Now
        </button>
      </main>
    </div>
  );
}
