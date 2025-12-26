
export default function DemoPage() {
  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 font-sans">
      {/* Header Section */}
      <header className="text-center mb-10">
        <h1 className="text-5xl font-extrabold text-[#232f3e] tracking-tight mb-4">
          Next.js on <span className="text-[#ff9900]">AWS EC2</span>
        </h1>
        <p className="text-lg text-slate-600 max-w-2xl">
          This is a high-performance static demo page, styled with Tailwind CSS
          and ready for deployment on an Amazon EC2 instance.
        </p>
      </header>

      {/* Status Card */}
      <main className="bg-white p-8 rounded-2xl shadow-xl border border-slate-200 w-full max-w-md">
        <div className="flex items-center space-x-3 mb-6">
          <div className="h-3 w-3 bg-green-500 rounded-full animate-pulse"></div>
          <h2 className="text-xl font-bold text-slate-800">
            Deployment Status: Ready
          </h2>
        </div>

        <ul className="space-y-4 text-slate-700">
          <li className="flex justify-between border-b border-slate-100 pb-2">
            <span className="font-medium">Framework</span>
            <span className="text-blue-600">Next.js 15</span>
          </li>
          <li className="flex justify-between border-b border-slate-100 pb-2">
            <span className="font-medium">Styling</span>
            <span className="text-cyan-500">Tailwind CSS</span>
          </li>
          <li className="flex justify-between border-b border-slate-100 pb-2">
            <span className="font-medium">Instance</span>
            <span className="text-orange-500">EC2 t2.micro</span>
          </li>
          <li className="flex justify-between">
            <span className="font-medium">Server</span>
            <span className="text-slate-500">Nginx</span>
          </li>
        </ul>

        <button className="w-full mt-8 bg-[#232f3e] hover:bg-[#37475a] text-white font-bold py-3 rounded-lg transition duration-200">
          Refresh Infrastructure
        </button>
      </main>

      <footer className="mt-12 text-sm text-slate-400">
        Built with Tailwind CSS &bull; Deployed via GitHub Actions
      </footer>
    </div>
  );
}
