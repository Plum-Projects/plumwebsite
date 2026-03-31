export default function Loading() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center">
      <div className="relative w-16 h-16">
        <div className="absolute inset-0 rounded-full border-t-2 border-brand-purple-light animate-spin"></div>
        <div className="absolute inset-2 rounded-full border-b-2 border-brand-purple animate-spin" style={{ animationDirection: 'reverse', animationDuration: '1.5s' }}></div>
      </div>
      <p className="mt-4 text-brand-purple-light animate-pulse font-medium">Loading...</p>
    </div>
  );
}
