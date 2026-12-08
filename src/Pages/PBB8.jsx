import DoubleTextSection from "../General/DoubleTextSection";
import HalfImageSection from "../General/HalfImageSection";
import PageHeader from "../General/PageHeader";
import PageSkeleton from "./PageSkeleton";

export default function PBB8() {
  return (
    <PageSkeleton>
      <PageHeader
        title="Participatory Design & Community Engagemen"
        subtitle="I will go over the stakeholders and how AI has been affecting them, who has been 
        historically excluded, where the traditional approach fails, barriers to community 
        engagement, participatory design methods to fix those barriers, and the shift needed in 
        engineers to implement these methods."
        className="bg-amber-50"
      />
      <HalfImageSection
        className="bg-slate-800 text-white"
        title="Stakeholder Identification"
        imageRight={true}
        image="PaintPallet.jpg"
        altText="Used paint pallet and brushes"
      >
        <p>Those directly affected by artificial intelligence include:</p>
        <ul className="list-disc  ps-5 pb-5 text-sm ">
          <li>
            <p>Investors</p>
            <ul className="list-[circle] ps-5 text-xs">
              <li>
                Bashir 2026 on yahoo finance states that "AI-linked stocks now
                account for a record 45% of the S&P 500's total market cap".
              </li>
            </ul>
          </li>
          <li>
            <p>Local communities near data centers</p>
            <ul className="list-[circle] ps-5 text-xs">
              <li>
                More datacenters are being created at a rapid rate affecting the
                community near them. According to the programs.com team 2026
                "45% of Americans live within 5 miles of a datacenter".
              </li>
              <li>
                While most of these aren't on the scale of those covered in the
                news, the large ones "use up to 5 million gallons of water per
                day".
              </li>
              <li>
                The team also mentions that "Demand for data centers is
                predicted to nearly triple by 2030".
              </li>
            </ul>
          </li>
          <li>
            <p>
              Those in creative art jobs, software developers, and customer
              service workers.
            </p>
            <ul className="list-[circle] ps-5 text-xs">
              <li>
                These jobs are at higher risk of AI replacement as I will talk
                about in the next section.
              </li>
            </ul>
          </li>
          <li>
            <p>Engineers designing the hardware/software.</p>
            <ul className="list-[circle] ps-5 text-xs">
              <li>
                As Costanza-Chock explains, engineers have the power to make
                changes in the systems they work on.
              </li>
            </ul>
          </li>
        </ul>
      </HalfImageSection>
      <HalfImageSection
        className="bg-olive-200 text-black"
        title="Excluded Voices: Job Displacement"
        imageRight={false}
        image="Layoff.jpg"
        altText="A man leaving the office after being fired"
      >
        <p>
          The rise of generative AI has displaced many people in media and
          communication occupations. According to the Bureau of Labor
          Statistics:
        </p>
        <ul className="list-disc  ps-5 pb-5 text-sm">
          <li>
            "Overall employment in media and communication occupations is
            projected to show little or no change from 2025 to 2035".
          </li>
          <li>
            It's not just creative roles being affected by AI, so are software
            developers and customer service/IT roles.
          </li>
        </ul>
        <p>
          Davenport and Srinivasan in the Harvard Business Review journal
          interviewed around one thousand executives mainly focusing on tech
          related fields and found that:
        </p>
        <ul className="list-disc  ps-5 pb-5 text-sm">
          <li>
            39% of them have already made moderate headcount reductions in
            anticipation of AI.
          </li>
          <li>21% have made large headcount reductions.</li>
        </ul>
      </HalfImageSection>
      <DoubleTextSection
        title="Excluded Voices: Artists & Datacenter Impacts"
        className="bg-zinc-900 text-white"
      >
        <div className="*:pb-2">
          <p className="font-medium">
            The voices that have been historically excluded from this context
            are those in the creative arts and the communities living near
            datacenters.
          </p>
          <ul className="list-disc  ps-5 *:pb-5 text-sm">
            <li>
              It's clear from the SAG-AFTRA strikes that creative art role's
              voices aren't allowed a proper place to speak.
            </li>
            <li>
              <p>
                Jake Coyle 2023 in the associated press wrote that some of the
                demands of the people on strike include:
              </p>
              <ul className="list-[circle] ps-5 text-xs *:pb-2">
                <li>
                  More transparency in the use of AI, safeguard and on AI use.
                </li>
                <li>Continuous communication with workers as AI advances.</li>
                <li>
                  {" "}
                  Proper compensation for their work being fed into AI systems.
                </li>
              </ul>
            </li>
            <li>
              <p>
                Data centers negative impact disproportionally affect
                marginalized communities.
              </p>
              <ul className="list-[circle] ps-5 text-xs *:pb-2 ">
                <li>
                  Samuel E. Ortiz 2026 writes that data centers are
                  disproportionally in low-income, marginalized, already
                  unhealthy communities.
                </li>
                <li>
                  These companies come in with promises of jobs, local
                  investment, and tax revenue, but these promises are often
                  exaggerated and not fulfilled.
                </li>
              </ul>
            </li>
          </ul>
        </div>
        <div className="*:pb-2">
          <p className="font-medium">
            Those living near datacenters have the lived experience of the air
            and noise pollution that comes with them. Samuel E. Ortiz 2026 also
            writes on the specific consequences a datacenter in your community
            will lead to.
          </p>
          <ul className="list-disc *:pb-5 ps-5 pb-5 text-sm">
            <li>
              Datacenters cause noise pollution, loud sounds that run non-stop,
              negatively affecting communities' sleep, and mental health.
            </li>
            <li>
              Air pollution, making the environment physically dangerous to live
              and work in.
            </li>
            <li>
              Finally, Grid and resource strain, deteriorating local
              infrastructure and raising utility prices for the community.
            </li>
          </ul>
        </div>
      </DoubleTextSection>
      <DoubleTextSection
        title="The failure of the traditional approach"
        className="bg-amber-100 text-black"
      >
        <div className="*:pb-2">
          <p className="font-medium">
            The traditional approach of designing AI has focused on the good it
            can do and ignores the negatives. Which unsurprisingly leads to
            negative consequences.
          </p>
          <ul className="list-disc ps-5 pb-5 text-sm *:pb-5 ">
            <li>
              AI companies often talk about the innovation and efficiency the
              software can bring to a team, but those implementing these
              technologies don't think about the jobs they are displacing.
            </li>
            <li>
              Those in charge of building datacenters in communities speak about
              the tax revenue and jobs they will generate, but not the
              environmental impact.
            </li>
            <li>
              There is no actual input from local communities; these companies
              just assume what the communities want and try to meet their own
              arbitrary goals.
            </li>
            <li>
              The closest community members get to engage are the public town
              meetings when the datacenter is getting proposed.
            </li>
          </ul>
        </div>
        <div className="*:pb-2">
          <p className="font-medium">
            One of the biggest barriers to meaningful participation is that the
            'participatory design' AI related companies often use isn't true
            participatory design.
          </p>
          <ul className="list-disc *:pb-5 ps-5 pb-5 text-sm">
            <li>
              Lee et al. 2020 mentions how companies will often engage with a
              community, but not in any meaningful way. Just to be able to
              justify their actions.
            </li>
            <li>
              The only thing I've seen these companies do is reach out to their
              customers with surveys on very specific questions.
            </li>
            <li>
              This doesn't actually distribute the power between the
              stakeholders mentioned earlier. There needs to be participatory
              design to shift power in the decision making in AI infrastructure
              and software.
            </li>
          </ul>
        </div>
      </DoubleTextSection>
      <HalfImageSection
        className="bg-teal-950 text-white"
        title="Application of Participatory Design Principles"
        imageRight={false}
        image="Puzzle2.jpg"
      >
        <p>
          I would propose three participatory design methods to better
          distribute decision making power in the AI field.
        </p>
        <ul className="list-disc  ps-5 pb-5 text-sm *:pb-5 ">
          <li>
            First, I would have collaborative governance. The people who this
            software and infrastructure are an effecting should have a direct
            say on whets going on.
          </li>
          <li>
            Second, I would propose co-ownership. As discussed earlier, a
            selling point these companies try to use when implementing a
            datacenter into a community is the economic benefits. Co-ownership
            would ensure these benefits get distributed and that they stay long
            term.
          </li>
          <li>
            Third, I would use the principle of "nothing about us, without us".
            To paraphrase Costanza-Chock 2020, this quote means that whenever a
            decision is made that affects a specific group of people, that group
            should have real input and patriation into that decision. This is
            especially important with the AI field, since these technologies
            affect everyone! AI is being pushed into everyone's lives; people
            should at least have a say in how it affects them.
          </li>
        </ul>
      </HalfImageSection>
      <HalfImageSection
        className="bg-neutral-200 text-black"
        title="Proposed Participatory Methods"
        imageRight={true}
        image="DiverseTeam.jpg"
        altText="Image of diverse team looking at a laptop"
      >
        <p>
          There needs to be an overall shift in the mindset of AI engineers.
        </p>
        <ul className="list-disc ps-5 pb-5 text-sm *:pb-5 ">
          <li>
            We must go beyond having the software 'work properly' for the goals
            we set and think about how it will be used in the real world.
          </li>
          <li>
            While I'll be making more on the software side, people do not see
            the direct effects of what I do as easily as someone working on the
            hardware (chips and datacenters). I'll still be thinking about how
            software will be used and how it could hinder equity if not done
            correctly.
          </li>
          <li>
            'll ensure 'testing' a big part of software development includes
            real feedback, input, and decisions from people. Not just a checkbox
            to show I talked with people.
          </li>
        </ul>
      </HalfImageSection>
    </PageSkeleton>
  );
}
