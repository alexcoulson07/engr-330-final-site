export default function PageSection({ className = "", children }) {
  return (
    <div className={`w-full font-md ${className} `}>
      {children}
    </div>
  );
}
