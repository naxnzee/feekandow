type TimelineItemProps = {
  year: string;
  title: string;
  description: string;
};

export default function TimelineItem({
  year,
  title,
  description,
}: TimelineItemProps) {
  return (
    <div className="relative flex gap-8">
      {/* Timeline */}
      <div className="flex flex-col items-center">
        <div className="h-4 w-4 rounded-full bg-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.8)]"></div>

        <div className="mt-2 h-full w-px bg-zinc-800"></div>
      </div>

      {/* Content */}
      <div className="pb-16">
        <span className="text-sm font-semibold tracking-widest text-blue-500">
          {year}
        </span>

        <h3 className="mt-2 text-2xl font-bold text-white">
          {title}
        </h3>

        <p className="mt-4 max-w-2xl leading-8 text-zinc-400">
          {description}
        </p>
      </div>
    </div>
  );
}