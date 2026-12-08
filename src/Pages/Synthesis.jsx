import HalfImageSection from "../General/HalfImageSection";
import PageHeader from "../General/PageHeader";
import PageSkeleton from "./PageSkeleton";

export default function Synthesis() {
  return (
    <PageSkeleton>
      <PageHeader
        className="bg-amber-50 text-black"
        title="Synthesis/Summary"
        subtitle="Bringing everything I learned together"
      />
      <HalfImageSection
        className="bg-slate-800 text-white"
        image="/Brain.jpg"
        altText="Artificial intelligence brain"
        imageRight={true}
        title="Purpose and Scope of Work"
      >
        <p className="text-sm">
          This project covers Inequities created by and embedded within
          artificial intelligence. It is important to me because AI is very
          impactful in society, and I will likely be an engineer designing them
          at some point.
        </p>
        <p className="mt-3 text-sm">
          The current state of artificial intelligence engineering mostly
          ignores biases in datasets leading to inequitable outcomes and doesn't
          use justice-oriented evaluation metrics when deciding how well a model
          preformed which makes them only preform good for the 'average user'.
          Additionally, the benefits of AI are only seen by the people already
          in power.
        </p>
        <p className="mt-3 text-sm">
          Historically, the computer science field and AI had a diverse group of
          people working on it, but that isn't the case anymore. People are
          losing their jobs to AI, and those still with jobs are expected to do
          even more work for the same pay with AI around. It makes the
          distribution of power in society even worse.
        </p>
        <p className="mt-3 text-sm">
          Outside of the actual technology, datacenters have been made at
          increasing speeds to support AI computing. These datacenters often
          lead to negative environmental impacts.
        </p>
      </HalfImageSection>
      <HalfImageSection
        className="bg-olive-200 text-black"
        image="/Intersection.jpg"
        altText="Intersection on road"
        imageRight={false}
        title="Methods"
      >
        <p className="text-sm">
          One of the main methods I used when evaluating impacts of AI was the
          three questions of 'Who was included, who was benefited, and who was
          harmed?"
        </p>
        <p className="mt-3 text-sm">
          This helped me see how AI disproportionally effected minority
          communities and disproportionally benefited those with capital.
          Looking at pattern recognition models from an intersectional lense
          showed me the inequities that these models produce when it comes to
          the intersection of race and gender.
        </p>
      </HalfImageSection>
      <HalfImageSection
        className="bg-black text-white"
        image="/MagnifyingGlass.jpg"
        altText="A maginfying glass on a blue backgroundF"
        imageRight={true}
        title="Results"
      >
        <p className="text-sm">
          The current state of artificial intelligence engineering mostly
          ignores biases in datasets leading to inequitable outcomes and doesn't
          use justice-oriented evaluation metrics when deciding how well a model
          preformed which makes them only preform good for the 'average user'.
          When these technologies are used in places like law enforcement, it
          can lead to disproportionally racist and sexist outcomes.
        </p>
        <p className="mt-3 text-sm">
          The benefits of AI are only seen by the people already in power. For
          example, people are losing their jobs to AI, and those still with jobs
          are expected to do even more work for the same pay with AI around. It
          makes the distribution of power in society even worse.
        </p>
        <p className="mt-3 text-sm">
          Historically, the computer science field and AI had a diverse group of
          people working on it, but that isn't the case anymore.
        </p>
        <p className="mt-3 text-sm">
          Outside of the actual technology, datacenters have been made at
          increasing speeds to support AI computing. These datacenters often
          lead to negative environmental impacts.
        </p>
      </HalfImageSection>
      <HalfImageSection
        className="bg-neutral-200 text-black"
        image="/DiverseTeam.jpg"
        altText="A diverse team collaborating"
        imageRight={false}
        title="Conclusions and Implications for Engineering Practice"
      >
        <p className="text-sm">
          Engineers should be aware that the datasets they use are not neutral,
          and to try and find the 'least biased' dataset. When evaluating how
          good a model is, engineers should be aware of justice-oriented
          metrics, not just traditional metrics.
        </p>
        <p className="mt-3 text-sm">
          Redistribute power related to AI by having it partially community
          owned. Because AI is impacting everyone's lives, whether it's
          affecting their job or local environment, they should have a share of
          power over it.
        </p>
      </HalfImageSection>
    </PageSkeleton>
  );
}
