import DoubleTextSection from "../General/DoubleTextSection";
import HalfImageSection from "../General/HalfImageSection";
import PageHeader from "../General/PageHeader";
import PageSkeleton from "./PageSkeleton";

export default function PBB7() {
  return (
    <PageSkeleton>
      <PageHeader
        title="Ethical Framework Application & Justice-Oriented Evaluation"
        subtitle="I cover code of ethics within the computer science field, how it connects to my topic of article intelligence, where they succeed, where they fail, and how they can be improved.
"
        className="bg-mist-300 text-black"
      />
      <HalfImageSection
        title="I am covering the ACM code of ethics"
        image="ACM.jpg"
        altText="Image of ACM logo"
        className="text-white bg-mist-800"
      >
        <p>The ethical framework I chose was the ACM code of ethics.</p>
        <ul className="list-disc  ps-5 pb-5 text-sm ">
          <li>
            The reason I chose this was because it's a computer science focused
            code of ethics, so it will be more relevant to my project on
            artificial intelligence than other general engineering codes of
            ethics.
          </li>
          <li>
            Secondly, I go to OSU's ACM chapters club, so I'm familiar with the
            organization.
          </li>
        </ul>
        <p>
          Some big ideas in this code are security and public input and benefit,
          which are very relevant to the AI conversation.
        </p>
      </HalfImageSection>
      <DoubleTextSection title="Summary of the Code" className="bg-olive-200">
        <div>
          <p className="font-medium">
            The ACM code of ethics provides a general guideline to act ethical
            in the computing field.
          </p>
          <ul className="list-disc  ps-5 pb-5 text-sm">
            <li>
              The responsibilities the engineers should follow according to the
              ACM include; "avoid harm, be honest and trustworthy, work only
              where you are asked to, allowed to, and competent in, be cautious
              when creating software" (ACM 2018).
            </li>
          </ul>
        </div>
        <div>
          <p className="font-medium">
            The ACM explicitly states ethical guidelines related to harm
            prevention, fairness, transparency, stakeholder welfare, or public
            accountability.
          </p>
          <ul className="list-disc  ps-5 pb-5 text-sm">
            <li>
              It states that an engineer should “Contribute to society and to
              human well-being, acknowledge that all people are stakeholders in
              computing, Avoid Harm, be honest and trustworthy, foster public
              awareness of decisions, and ensure the public good". (ACM 2018).
            </li>
          </ul>
        </div>
      </DoubleTextSection>
      <DoubleTextSection
        title="Relevance to AI"
        className="text-white bg-slate-950"
      >
        <div className="*:pb-2">
          <p className="font-medium">
            The ACM is relevant to my topic of AI for many reasons
          </p>
          <p>
            One of its ethical principles is "Respect the work required to
            produce new ideas, inventions, creative works, and computing
            artifacts" (ACM 2018).
          </p>
          <p>
            However, the developers using and designing AI systems ignore this.
            For example, stackoverflow, a forum where developers asked other
            developers for help, was one of the main ways people got coding
            knowledge on specific tasks. Whenever you would copy anything on the
            website, it would even come with a comment stating which user the
            information came from.
          </p>
          <p>
            OpenAI trained on this data, and later officially partnered with
            stackoverflow to buy this data. When OpenAI used this data to train
            their models, credit of work was lost in model training.
          </p>
        </div>
        <div>
          <p className="font-medium pb-2">
            Some other reasons the ACM are relevant to my topic are its
            principles of "respecting privacy, confidentiality, and providing
            professional review" (ACM 2018).
          </p>
          <ul className="list-disc  ps-5 *:pb-5 text-sm ">
            <li>
              Firstly there is a big worry about AI surveillance, and the lack
              of a choice people get for opting-out of having things related to
              them involved in AI training.
            </li>
            <li>
              Secondly, with advancements in AI coding, lots of AI code is being
              created and more software is being pushed out. But more does not
              necessarily mean better. Because of how much code is being
              generated, there isn't time for professional code review which
              used to be standard. This leads to poorly written code entering
              codebases and overall negative experience for anyone on that dev
              team.
            </li>
          </ul>
        </div>
      </DoubleTextSection>
      <HalfImageSection
        title="How would an ethical practitioner use this code"
        image="Thinking.jpg"
        altText="Woman thinking at a office"
        className="text-black bg-lime-100"
      >
        <p>
          An ethical practitioner would evaluate engineering decisions based on
          these three main questions derived from the core ideas of the code of
          ethics I discussed above;
        </p>
        <ul className="list-disc  ps-5 pb-5 text-sm">
          <li>
            {" "}
            'Does the engineer put their company and wealth first or the
            public?'.
          </li>
          <li>
            'Does the engineer take proper steps to ensure data isn't being
            collected without permission, and the data that is collected is
            private?'
          </li>
          <li>
            {" "}
            'Does the engineer take work they can't handle/aren't good enough
            at?'.{" "}
          </li>
        </ul>
        <p>
          If they find any engineer failing to make ethical decisions here, as
          par four of the code says, they should "express their concern to the
          person or persons thought to be violating the Code" (ACM 2018).
        </p>
      </HalfImageSection>

      <DoubleTextSection
        title="Where the code is and isn't followed"
        className="bg-teal-950 text-white"
      >
        <div>
          <p className="font-medium">
            Some current computing-related practices align with these standards.
          </p>
          <ul className="list-disc  ps-5 pb-5 text-sm">
            <li>
              Often when you go on a website or program, there will be a privacy
              policy and a way to opt out of invasive data collection.
            </li>
            <li>
              This respects ACM's "privacy" principle. But often this is only
              followed due to a legal requirement of where this software is
              being used or hosted.
            </li>
            <li>
              The principle of "fostering public awareness" is followed well by
              the computer science community as there is lots of openly sourced
              software and education in relation to this field and its
              services.{" "}
            </li>
          </ul>
        </div>
        <div>
          <p className="font-medium">
            The computing field falls short, especially regarding equity when it
            comes to AI infrastructure and software{" "}
          </p>
          <ul className="list-disc  ps-5 pb-5 text-sm">
            <li>
              I discussed a few issues earlier related to privacy, stolen ideas
              with lack of credit, and poorly written code, but there are also
              infrastructure level inequities.
            </li>
            <li>
              AI Datacenters are "disproportionately [more likely to be around]
              communities of color and have air pollution levels above the
              national average" (Smith 2026).
            </li>
          </ul>
          <p>
            It's clear that out of any section of computing right now,
            artificial intelligence conflicts with this code the most.
          </p>
          <ul className="list-disc  ps-5 pb-5 text-sm">
            <li>
              AI investors want to see the next big return; the government wants
              to have the most powerful new models; everything related to AI
              wants to be fast and big. However, being fast and big often means
              these AI engineers spend less time taking ethical decision making
              into account
            </li>
          </ul>
        </div>
      </DoubleTextSection>
      <HalfImageSection
        title="How I would rework the code"
        imageRight={true}
        image="Whiteboard.jpg"
        altText="People writing on a whiteboard in a office"
        className="text-black bg-amber-200"
      >
        <p>
          The main way I think this code needs to be updated is to be less
          vague.
        </p>
        <ul className="list-disc  ps-5 pb-5 text-sm">
          <li>
            By that I mean properly defining what words like "harm" and "public"
            mean.
          </li>
          <li>
            These leave room for reader interpretation, which often implies that
            'public' is talking about the "standard user" of a cis neurotypical
            man, and 'harm' means harm this "standard user" would face.
          </li>
        </ul>
        <p>The way ACM goes about being equitable isn't enough.</p>
        <ul className="list-disc  ps-5 pb-5 text-sm">
          <li>
            The ACM uses a general approach that boils down to "don't be
            discriminatory, foster a safe equitable environment"
          </li>
          <li>
            Ballie and Levine point out though, that this thinking of
            individually "treating equity" isn't enough to solve real issues
            (Baillie & Levine 2013).
          </li>
          <li>
            I think that when redesigning the code of ethics, the engineers
            should now just keep in mind how to deal with existing inequity, but
            also "how justice can be advanced" (Baillie & Levine 2013).
          </li>
          <li>
            Ballie and Levine explain that engineers should reflect upon their
            actions and think about their implications in many communities if
            they truly want to have equity.
          </li>
        </ul>
        <p>
          When the codes are insufficient to promote justice engineers should
          work with the communities they are affecting.
        </p>
        <ul className="list-disc  ps-5 pb-5 text-sm">
          <li>
            Baillie & Levine talk about how many attempts to work with the
            community often lead into managing a community.Instead, they suggest
            we plan, design, and collaborate with the community throughout
            projects
          </li>
          <li>
            This is especially important when it comes to AI, because it touches
            many different types of communities.
          </li>
          <li>
            Having this community engagement will help remove the facade of the
            "average user" and actually promote equity.
          </li>
        </ul>
      </HalfImageSection>
    </PageSkeleton>
  );
}
