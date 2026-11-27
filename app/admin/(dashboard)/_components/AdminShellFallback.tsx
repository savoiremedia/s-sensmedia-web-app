/**
 * Placeholder for the admin shell while the session check and post counts
 * resolve. It mirrors the real geometry (fixed 264px sidebar, padded main
 * column) so the streamed shell doesn't shift the page.
 */
export default function AdminShellFallback() {
  return (
    <div className="min-h-svh bg-[#F7F4EC] text-[#132B3F]">
      <aside
        aria-hidden="true"
        className="fixed inset-y-0 left-0 z-40 hidden w-[264px] flex-col border-r border-[#132B3F]/5 bg-[#F7F4EC] px-4 py-6 lg:flex"
      >
        <div className="flex items-center gap-2.5 px-2 py-1">
          <div className="size-9 rounded-xl bg-[#132B3F]/8" />
          <div className="h-4 w-28 rounded-full bg-[#132B3F]/10" />
        </div>
        <div className="mt-9 flex-1 space-y-2">
          {[0, 1, 2, 3].map((row) => (
            <div key={row} className="h-9 rounded-xl bg-[#132B3F]/6" />
          ))}
        </div>
        <div className="border-t border-[#132B3F]/10 pt-4">
          <div className="h-3 w-32 rounded-full bg-[#132B3F]/8" />
          <div className="mt-2.5 h-9 w-full rounded-xl bg-[#132B3F]/8" />
        </div>
      </aside>

      <div
        aria-hidden="true"
        className="flex items-center gap-3 border-b border-[#132B3F]/5 bg-[#F7F4EC]/90 px-4 py-3 lg:hidden"
      >
        <div className="size-9 rounded-xl bg-[#132B3F]/8" />
        <div className="h-3.5 w-24 rounded-full bg-[#132B3F]/10" />
      </div>

      <main className="px-4 py-6 sm:px-6 lg:ml-[264px] lg:px-10 lg:py-10">
        <div className="mx-auto w-full max-w-6xl animate-pulse space-y-6 motion-reduce:animate-none">
          <div className="h-9 w-64 rounded-full bg-[#132B3F]/10" />
          <div className="h-4 w-40 rounded-full bg-[#132B3F]/8" />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[0, 1, 2, 3].map((row) => (
              <div key={row} className="h-28 rounded-3xl bg-white" />
            ))}
          </div>
          <div className="h-64 rounded-3xl bg-white" />
        </div>
      </main>
    </div>
  );
}
