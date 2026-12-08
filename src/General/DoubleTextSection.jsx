import { Children } from "react";
import PageSection from "./PageSection";

export default function DoubleTextSection({ className, children, title }) {
  const [left, right] = Children.toArray(children);

  return (
    <PageSection className={` ${className}`}>
      <h4 className="font-bold  text-lg mb-1 pb-1 border-b">{title}</h4>
      <div className="grid grid-cols-1 md:grid-cols-2 *:min-w-0 *:p-2">
        {left}
        {right}
      </div>
    </PageSection>
  );
}
