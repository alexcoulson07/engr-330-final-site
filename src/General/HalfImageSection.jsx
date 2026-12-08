import PageSection from "./PageSection";

const PUBLIC_ASSET_BASE =
  "https://raw.githubusercontent.com/alexcoulson07/engr-330-final-site/main/public";

export default function HalfImageSection({
  className,
  title,
  image,
  altText,
  imageRight,

  children,
}) {
  return (
    <PageSection className={`grid grid-cols-2 items-stretch ${className}`}>
      <div className={`min-w-0 ${imageRight ? "order-1" : "order-2"} p-2`}>
        <h4 className="font-bold  text-lg mb-1 border-b">{title}</h4>
        {children}
      </div>
      <div
        className={`relative min-w-0 ${imageRight ? "order-2" : "order-1"}`}
      >
        <img
          src={
            image
              ? `${PUBLIC_ASSET_BASE}/${image.replace(/^\/+/, "")}`
              : undefined
          }
          alt={altText}
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
      </div>
    </PageSection>
  );
}
