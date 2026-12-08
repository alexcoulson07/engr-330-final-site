import PageSection from "./PageSection";

export default function PageHeader({ className, title, subtitle }) {
  return (
    <PageSection className={`${className} text-center p-2`}>
      <div>
        <h1 className="text-2xl font-bold">{title}</h1>
        <p>{subtitle}</p>
      </div>
    </PageSection>
  );
}
