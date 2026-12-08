import HalfImageSection from "../General/HalfImageSection";
import PageHeader from "../General/PageHeader";
import PageSkeleton from "./PageSkeleton";

export default function PBB2() {
  return (
    <PageSkeleton>
      <PageHeader
        title="Project Proposal
"
        subtitle="In this section I will define my topic, explain its equity-relevance, institutional dynamics, and early indicators of stakeholders.
"
        className="bg-mauve-800 text-white"
      />
      <HalfImageSection
        className="bg-olive-300 text-black"
        title="The negative effects of AI:"
        imageRight={true}
        image="/Brain2.jpg"
        altText="Picture of artifical brain"
      >
        <div className="text-md">
          <p>
            {" "}
            AI has many negative effects on equity. To paraphrase Tai. M. C.
            (2020) “Some of the largest negative impacts of ai are:
          </p>
          <ul className="list-disc ps-5 text-sm">
            <li>job displacement</li>
            <li>increased wealth inequality</li>
            <li>loss of control over AI</li>
            <li>racial and other biases built into ai</li>
            <li>negative environmental impacts"</li>
          </ul>
        </div>
      </HalfImageSection>
      <HalfImageSection
        className="bg-mist-700 text-white"
        title="The Environmental Impacts of AI:"
        imageRight={false}
        image="World.jpg"
        altText="Photo of earth facing away from sun"
      >
        <p className="mb-5">
          Datacenters aren’t a new thing, they have been powering applications
          for years but as Zewe (2025) says “generative AI training clusters
          might consume seven or eight times more energy than a typical
          computing workload”. This leads to a higher environmental impact than
          normal computing{" "}
        </p>
        <p>
          Zewe (2025) goes on to explain the major environmental factors that
          these energy use effects:
        </p>
        <ul className="list-disc ps-5 text-sm">
          <li>High water consumption to cool the hardware</li>
          <li>increased wealth inequality</li>
          <li>disrupting local ecosystems</li>
          <li> air pollution from high energy demands</li>
          <li>
            Toxic chemicals used within the process to create hardware for
            datacenters
          </li>
        </ul>
      </HalfImageSection>
      <HalfImageSection
        className="bg-neutral-300 text-black"
        title="The Benefits of AI:"
        imageRight={true}
        image="Doctor2.jpg"
        altText=""
      >
        <p>
          Tai. M. C (2020) also discussed positive effects AI had in society:
        </p>
        <ul className="list-disc ps-5 text-sm">
          <li>increase work efficiency</li>
          <li>many contributions to medicine from diagnosis</li>
          <li>radiology and surgery discoveries</li>
          <li>reduced errors related to human fatigue</li>
        </ul>
      </HalfImageSection>
      <HalfImageSection
        className="bg-zinc-800 text-white"
        title="The stakeholders in AI:"
        imageRight={false}
        image="WhiteHouseMeeting.webp"
        altText="CEO's of AI companies meet with Donald Trump in the Whitehouse"
      >
        <p className="mb-5">
          AI has a lot of financial and government support. As reported by The
          White House (2026) yesterday “the Trump administration was given 2.4
          billion dollars in super* intelligence compute credits from the
          prominent AI producers; NVIDIA, OpenAI, Anthropic, Google, AMP,
          Emerald Ai, AWS, Armada, Crusoe, and Micron.”
        </p>
        <p>
          Outside of the companies and governments everyday people are
          stakeholders in AI. From how it affects jobs by making it more
          productive, or taking them. AI also affects the everyday person with
          the data centers hurting local communities and the global environment.
        </p>
        <p className="text-sm font-light mt-4">Image from THE WHITE HOUSE</p>
      </HalfImageSection>
      <HalfImageSection
        className="bg-stone-300 text-black"
        title="Why I chose this topic:"
        imageRight={true}
        image="/Papers.jpg"
        altText="Notebooks and papers"
      >
        <p className="mb-5">
          I choose this topic because I want to major in the artificial
          intelligence computer science option, and hopefully work with AI in my
          career. Because I will be interacting with it a lot, it’s important I
          know the equity issues surrounding it.
        </p>
        <p>
          {" "}
          In the future I want to ensure I am using and designing AI systems in
          an eco-friendly way, and ensuring everyone can benefit from this
          breakthrough in technology.
        </p>
      </HalfImageSection>
    </PageSkeleton>
  );
}
