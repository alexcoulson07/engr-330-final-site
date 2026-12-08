export default function PageSkeleton({ children }) {
  return (
    <div className="w-full bg-neutral-100 h-auto min-h-screen px-4 sm:px-8 xl:px-[15%]">
      {children}
    </div>
  );
}
