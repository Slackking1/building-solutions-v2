interface SlideHeaderProps {
  tag: string;
  rightLabel?: string;
}

export function SlideHeader({ tag, rightLabel }: SlideHeaderProps) {
  return (
    <div className="flex items-center justify-between">
      <div className="inline-flex items-center gap-3 rounded-full border border-[#F7F6F1]/12 bg-[#171713]/90 px-4 py-1.5">
        <span className="h-2 w-2 rounded-full bg-[#FFDE2E]" />
        <span className="font-mono text-[14px] font-medium tracking-[0.16em] text-[#F7F6F1]/85 uppercase">
          {tag}
        </span>
      </div>
      {rightLabel ? (
        <span className="font-mono text-[13px] tracking-[0.14em] text-[#9E9C8E] uppercase">
          {rightLabel}
        </span>
      ) : (
        <span className="font-mono text-[13px] tracking-[0.14em] text-[#9E9C8E]/70 uppercase">
          RUKA HUB · KUTAISI
        </span>
      )}
    </div>
  );
}
