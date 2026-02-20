import Logo from "@/app/components/Logo";
import CodeEditor from "./Editor";

export default function Home() {
  return (
    <div className="flex flex-col gap-8 bg-gray-800 text-gray-200">
      <div
        className="w-full h-screen shadow-[inset_0_0_60px_0_rgba(255,255,255,0.12)] relative z-10 flex flex-col py-6"
        id="HERO"
      >
        <header className="container mx-auto flex items-center justify-between">
          <Logo className="h-8 w-auto" />
          <button className="text-5xl">=</button>
        </header>
        <main className="container mx-auto flex flex-col text-center items-center flex-1 gap-6">
          <div className="flex flex-col pt-6">
            <h1 className="text-2xl md:text-2xl font-bold">
              Welcome, here you can
            </h1>
            <p className="text-lg font-thin md:text-xl text-gray-300">
              Master any language in your native syntax.
            </p>
          </div>
          <CodeEditor
            padding={24}
            fontSize={14}
            className="container max-w-160 max-h-120 flex-1 border border-white"
          />
          <button className="px-8 py-2 border border-white w-fit rounded-lg text-lg cursor-pointer">
            Try Now
          </button>
        </main>
      </div>
    </div>
  );
}
