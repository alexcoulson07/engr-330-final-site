import PageSkeleton from "./PageSkeleton";
import HalfImageSection from "../General/HalfImageSection";

import PageHeader from "../General/PageHeader";
export default function PBB1() {
  return (
    <PageSkeleton>
      <PageHeader
        className="bg-gray-900 text-white"
        title="Mapping Engineering’s Social Footprint"
        subtitle="  In this section I will go over the engineering technology of
            Generative AI by explaining their social and equity impacts,
            embedded assumptions, and how power and responsibility is
            distributed."
      />
      <HalfImageSection
        className="bg-slate-800 text-white"
        image={"/Brain.jpg"}
        altText={"this is alt text"}
        imageRight={true}
        title=" Engineering Technology: Artifical Intellegence"
      >
        <h3 className="font-light mb-2 pb-2">
          (With a focus on generative AI){" "}
        </h3>
        <p className="text-sm">
          <span className="font-bold">What it does:</span> At a very high level
          generative AI companies and individuals to generate human-like* work.
        </p>
      </HalfImageSection>
      <HalfImageSection
        className="bg-cyan-900 text-white "
        image={"SagAftraStrike.webp"}
        alt="Image of Datacenter"
        imageRight={false}
        title=" Social & Equity Impacts (Benefits + Burdens):"
      >
        <div>
          <div className="text-sm">
            {" "}
            <p className="font-bold ">Benfits: </p>
            <ul className="list-disc ps-10">
              <li>
                The main beneficiary of AI is large corporations, because they
                have the funding to buy the use of AI models as cheaper labor*
                in place of humans.
              </li>
              <li>
                Work-related generative adoption is around 41% as of November
                2025. (Allen 2026)
              </li>
            </ul>
            <p className="font-bold">Burdens: </p>
            <ul className="list-disc ps-10">
              <li>
                Theft of training data from artists, authors, and everyday
                people. (Coyle 2023)
              </li>
              <li>
                It is putting people out of jobs, everyday people are not
                benefiting from generative AI proportionally.
              </li>
              <li>
                It is harming local communities and the environment with the ai
                data centers being built without proper care for the land its
                on. (Zewe 2025)
              </li>
            </ul>
            <p className="text-sm font-light mt-4">
              Image from rollingstone.com
            </p>
          </div>
        </div>
      </HalfImageSection>
      <HalfImageSection
        className="bg-black text-white"
        image="/Lines.jpg"
        alt="Artifical Links"
        imageRight={true}
        title="Embedded assumptions:"
      >
        <div className="text-md">
          <p>
            1. It’s okay to use copyrighted work and others' work. This has led
            to many lawsuits.
          </p>
          <ul className="list-disc ps-5 text-sm mb-4">
            <li>
              Bartz v. Anthropic (Athropic paid 1.5 billion dollar settlement)
            </li>
            <li>Vacker v. Eleven Labs (Private Settlement)</li>
            <li>
              The New York Times Company v. Microsoft Corporation and OpenAI
              (ongoing)
            </li>
          </ul>
          <p>
            2. AI can optimize tasks in your everyday life or in a business.
          </p>
          <ul className="list-disc ps-5 text-sm mb-4">
            <li>
              Companies are firing employees in anticipation of what AI can
              become, not what it is. (Davenport & Srinivasan 2026)
            </li>
          </ul>
        </div>
      </HalfImageSection>
      <HalfImageSection
        image="/WhiteHouseMeeting.webp"
        className="bg-red-900 text-white "
        altText="CEO's of AI companies meet with Donald Trump in the Whitehouse"
        imageRight={false}
        title="  Power and responsibility:"
      >
        <div className="text-md">
          <p className="mb-5">
            Right now, there are only a few major generative ai and ai chip
            producers. They shape industry.
          </p>
          <p>Power in these producers are held by:</p>
          <ul className="list-disc ps-5 text-sm *:mb-2">
            <li>
              Shareholders who are currently investing a lot into AI, a majority
              of the United States economy is in AI related stocks. (Bashir, K
              2026)
            </li>
            <li>
              <p>Governments who are regulating and investing into AI.</p>
              <ul className="list-disc ps-5 text-xs">
                <li>
                  Trump administration has been investing into, and getting
                  support from major AI producers. (Whitehouse 2026)
                </li>
              </ul>
            </li>
            <li>Engineers designing AI models and Chips.</li>
          </ul>
          <p className="text-sm font-light mt-4">Image from THE WHITE HOUSE</p>
        </div>
      </HalfImageSection>
    </PageSkeleton>
  );
}
