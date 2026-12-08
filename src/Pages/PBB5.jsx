import DoubleTextSection from "../General/DoubleTextSection";
import HalfImageSection from "../General/HalfImageSection";
import PageHeader from "../General/PageHeader";
import PageSkeleton from "./PageSkeleton";

export default function PBB5() {
  return (
    <PageSkeleton>
      <PageHeader
        title="PART 1: Standards/Specifications Analysis 
"
        subtitle="An analysis of the EU's AI Act
"
        className="bg-stone-300
        "
      />
      <HalfImageSection
        className="text-white bg-mist-900"
        title="EU AI ACT"
        imageRight={true}
        image="/EU.jpg"
        altText="EU flag"
      >
        <p>
          Barely any good AI laws so I will be covering the European Union’s AI
          act, specifically article 5 which outlines the banned practices
        </p>
        <ul className="list-disc ps-5 text-sm">
          <li>
            This act “creates a single market and harmonised rules for
            trustworthy AI in the EU” (EU 2024).{" "}
          </li>
          <li>
            I will discuss what is outlined for AI use in deepfakes, and
            criminal investigations.
          </li>
          <li>
            Then i'll explain the embedded assumptions in each, and how those
            lead to inequitable impacts.
          </li>
          <li>
            Finally, I will propose a new standard that hopes to patch these
            inequalities.
          </li>
        </ul>
      </HalfImageSection>

      <HalfImageSection
        className="text-black bg-neutral-200"
        title="What it says about deepfakes:"
        imageRight={false}
        image="/Masks.jpg"
        altText="Theatre masks"
      >
        <p>There are some restrictions on misinformation and deepfakes.</p>
        <ul className="list-disc ps-5 text-sm  *:pb-5">
          <li>
            Point (a) in paragraph one bans the production, distribution, and
            use of AI systems that subliminally manipulate a person into making
            a decision that could cause significant harm to someone. (EU 2024).
          </li>
          <li>
            Point (b) in paragraph one bans the production, distribution, and
            use of AI systems that have the objective to distort what a person
            or group does (i.e. deepfakes) due to their age, disability or a
            specific social or economic situation, that leads to significant
            harm.
          </li>
          <li>
            It explicitly mentions the ban of nonconsensual adult material, but
            nothing else is explicitly listed (EU 2024).
          </li>
        </ul>
      </HalfImageSection>
      <DoubleTextSection
        className="text-white bg-olive-900"
        title="Embded Assumptions about Deppfake laws"
      >
        <div>
          <p>Deepfakes are acceptable if no significant harm is done.</p>
          <ul className="ps-5 list-disc *:pb-5 text-sm">
            <li>
              The word significant itself is vague, what is 'significant' harm?
            </li>
            <li>
              For example, while scrolling on social media over the past few
              years, I’ve seen an increase of AI generated videos that depict
              racist stereotypes of asylum seekers entering some European
              country. These are often created for the goal to manipulate the
              viewer into either believing it's real or believing that situation
              is real. These don’t directly cause significant harm but have led
              to the spread of racist ideas about asylum seekers and immigrants.
            </li>

            <li>
              Additionally, many people do not want their face or body to be
              involved in the deepfakes period, regardless of if significant
              harm has been reached.
            </li>
          </ul>
        </div>
        <div>
          <p className="mb-5">
            {" "}
            While making this project, The Oxford Word of the Year 2026 is
            slopaganda. Which they define as “low-quality propaganda produced
            using generative artificial intelligence and widely distributed
            online, especially via social medic”.
          </p>
          <p>
            <i>
              {" "}
              “Regardless of whether the content appears highly plausible or
              obviously fake, it can still influence how people understand the
              world around them. Like other types of political messaging, it
              often reduces complex issues to simple messages designed to
              resonate, attract attention, and provoke an emotional response.“
              (Oxford 2026)
            </i>
          </p>
        </div>
      </DoubleTextSection>
      <HalfImageSection
        className="text-black bg-taupe-400"
        title="What it says about surveillance:"
        imageRight={false}
        image="/Cameras.jpg"
        altText="Surveillance cameras"
      >
        <ul className="list-disc ps-5 text-sm  *:pb-5">
          <li>
            Point (d) in paragraph one bans the production, distribution, and
            use of AI systems that calculate criminal risk for a person based on
            their personality traits or characteristics. (EU 2024)
          </li>
          <li>
            Point (g) bans biometric categorization that is used to infer race,
            opinions, union membership, spiritual beliefs, sex life or
            sexuality. (EU 2024)
          </li>
          <li>
            Point (h) bans real time biometric id systems in public spaces for
            the purpose of law enforcement. (EU 2024)
          </li>
        </ul>
      </HalfImageSection>
      <HalfImageSection
        className="text-white bg-slate-900"
        title="Emebded Assumptions and exceptions in surveillance laws:"
        imageRight={true}
        image="/Sirens.jpg"
        altText="Police Sirens"
      >
        <div className=" *:pb-5">
          <p>
            For the points above, these can still be used if a serious crime has
            been committed to help identify victims, prevent threats, and
            identify a person suspected of committing a crime.{" "}
          </p>
          <ul className="list-disc ps-5 text-sm ">
            <li>
              The departments have to report and ask for permission to use any
              AI technology that may infringe people's rights, but they can act
              first and ask later in cases of emergencies (EU 2024).
            </li>
          </ul>
          <p>
            This assumes that these AI systems can properly identify these
            victims and potential perpetrators. Benjamin, R. (2019) explains in
            Race After Technology explains how human bias seeps into artificial
            intelligence and makes the biases more extreme. In law enforcement
            where there's already a big issue with race.
          </p>
          <p>
            This technology can be very dangerous especially to people of color
            as it amplifies these biases leading to false arrests.
          </p>
          <p>
            As Leslie (2020) explains in Understanding bias in facial
            recognition technologies, AI recognition software repeatedly has
            difficult issues properly identifying people of color due to a lack
            of diversity data during training and testing leading to false
            arrests.
          </p>
        </div>
      </HalfImageSection>
      <PageHeader
        title="PART 2: Equity-Centered Standard Revision"
        subtitle="A revision of EU's AI Act
        "
        className="bg-stone-700 text-white
        "
      />
      <DoubleTextSection
        className="text-black bg-mauve-300"
        title="AI Content should be labeled as such"
      >
        <div>
          <p>
            AI content should be required to be labeled as such to reduce
            misinformation.
          </p>
          <ul className="list-disc ps-5 text-sm  *:pb-5">
            <li>
              Many social media sites require this already (e.g., youtube,
              tiktok, instagram).
            </li>
            <li>
              I suggest this because there isn't an easy way to require and
              audit these companies from using peoples' photos that don't want
              it.
            </li>
            <li>
              AI models should have some sort of watermark in their output,
              hidden or obvious. However, these watermarks should not negatively
              impact the performance of the models. For example, Claude managed
              to implement a watermark without impacting its performance.
            </li>
          </ul>
        </div>
        <div>
          <p>
            Additionally, social media sites, advertisements, etc. should
            require this disclaimer clearly.
          </p>
          <ul className="list-disc ps-5 text-sm  *:pb-5">
            <li>
              This would slow down the spread of misinformation because it would
              be more obvious to those who can't tell that what they are looking
              at is misinformation.
            </li>
            <li>
              This makes it so that deepfakes of individuals are less harmful;
              they cannot get used to lie about someone as easily.
            </li>

            <li>
              I understand this does not completely solve deepfakes or
              slopaganda of these issues, but it improves them.
            </li>
          </ul>
        </div>
      </DoubleTextSection>

      <HalfImageSection
        className="bg-stone-900 text-white"
        title="Changes to AI use in law enforcement"
        imageRight={false}
        image="/PoliceCar.jpg"
        altText="Police car with sirens on at night"
      >
        <div className="*:pb-5">
          <p>
            Technologies used by law enforcement should be held to a higher
            standard.
          </p>

          <p>
            I do not disagree that AI has the power to help investigations and
            keep communities safer. But it isn't just a tool; it is used in very
            impactful decisions (i.e. being arrested). However, the systems used
            must be rigorously tested to identify someone with high accuracy
            regardless of gender, race, or any other physical
            characteristics.The models should first go through a thorough review
            by some standard body before any law enforcement should even use it.
          </p>
          <p>
            This will greatly decrease the inequitable impacts that false
            identification has towards minority communities
          </p>
        </div>
      </HalfImageSection>
    </PageSkeleton>
  );
}
