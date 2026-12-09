export function ArcadeFooter() {
  return (
    <footer className="relative z-10 border-t border-white/10 bg-[#05060c]/90 px-4 sm:px-8 py-8 mt-12">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="font-tech">Cloudflare Pages Edge Network • Next.js Static Export</span>
        </div>
        <div className="font-tech">PLAYPAL ARCADE © {new Date().getFullYear()} • HTML5 &amp; Browser Gaming</div>
      </div>
    </footer>
  );
}
