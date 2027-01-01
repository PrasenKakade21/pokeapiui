// A page exactly one screen tall under the navbar, used by the game menu and every game.
const GameScreen = ({ title, children }) => (
  // 4rem is the navbar; from `sm` up the page wrapper adds another 2rem of padding.
  <div className="flex h-[calc(100dvh-4rem)] min-h-[17rem] w-full max-w-2xl flex-col gap-2 p-2 text-dex-ink sm:h-[calc(100dvh-6rem)] sm:p-0 short:h-[calc(100dvh-4rem)] short:-my-0 short:gap-0 short:p-1 short:sm:-my-4">
    <h1 className="on-sky shrink-0 text-center text-2xl sm:text-4xl font-extrabold text-dex-red-dark tracking-tight squat:text-xl squat:sm:text-2xl short:sr-only">
      {title}
    </h1>
    <div data-game-card className="relative flex min-h-0 flex-1 flex-col gap-2 rounded-2xl border border-dex-ink/15 bg-dex-screen p-3 sm:gap-3 sm:p-4 short:gap-1 short:p-2">
      {children}
    </div>
  </div>
);

export default GameScreen;
