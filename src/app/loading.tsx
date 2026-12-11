export default function Loading() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center gap-4 px-6 py-24">
      <div className="relative h-12 w-12">
        <div className="absolute inset-0 rounded-full border-2 border-[#B9684B]/20" />
        <div className="absolute inset-0 rounded-full border-2 border-t-[#B9684B] animate-spin" />
      </div>
      <p className="font-serif text-lg tracking-wide text-[#242424]/70">
        Crafting your experience…
      </p>
    </div>
  );
}
