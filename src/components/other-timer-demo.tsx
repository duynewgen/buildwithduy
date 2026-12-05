/** idle shows 09 59; on hover both cards flip over to 10 00 */
export function OtherTimerDemo() {
  return (
    <div className="flex h-full w-full items-center justify-center bg-black font-sans">
      <div className="flex gap-[0.07em] text-[34px] leading-none font-semibold tabular-nums">
        <DemoCard from="09" to="10" />
        <DemoCard from="59" to="00" />
      </div>
    </div>
  );
}

function DemoCard({ from, to }: { from: string; to: string }) {
  return (
    <div className="relative h-[1.46em] w-[1.7em] rounded-[0.06em] bg-[#111] [perspective:6em]">
      <DemoHalf side="top" text={to} />
      <DemoHalf side="bottom" text={from} />
      {/* old top folds away first; on the way back it waits for the bottom */}
      <DemoHalf
        side="top"
        text={from}
        className="origin-bottom transition-transform delay-150 duration-150 ease-in group-hover:delay-0 group-hover:[transform:rotateX(-90deg)]"
      />
      <DemoHalf
        side="bottom"
        text={to}
        className="origin-top [transform:rotateX(90deg)] transition-transform delay-0 duration-150 ease-out group-hover:delay-150 group-hover:[transform:rotateX(0deg)]"
      />
      <div className="absolute inset-x-0 top-1/2 z-10 h-px -translate-y-1/2 bg-black" />
    </div>
  );
}

function DemoHalf({
  side,
  text,
  className = "",
}: {
  side: "top" | "bottom";
  text: string;
  className?: string;
}) {
  const top = side === "top";
  return (
    <div
      className={`absolute inset-x-0 h-1/2 overflow-hidden bg-[#111] [backface-visibility:hidden] ${
        top
          ? "top-0 rounded-t-[0.06em] text-[#d9d9d9]"
          : "bottom-0 rounded-b-[0.06em] text-white"
      } ${className}`}
    >
      <span
        className={`absolute inset-x-0 flex h-[200%] items-center justify-center ${
          top ? "top-0" : "bottom-0"
        }`}
      >
        {text}
      </span>
    </div>
  );
}
