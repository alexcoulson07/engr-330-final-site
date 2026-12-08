import DoubleTextSection from "../General/DoubleTextSection";
import HalfImageSection from "../General/HalfImageSection";
import PageHeader from "../General/PageHeader";
import PageSkeleton from "./PageSkeleton";

export default function PBB9() {
  return (
    <PageSkeleton>
      <PageHeader
        className="bg-mist-300 text-black"
        title="Action Strategy Using an Alternative Framework 
"
        subtitle="The limitations of the traditional framework, and my new proposal."
      />
      <HalfImageSection
        className="bg-slate-950 text-white"
        title="Framework Selection & Explanation"
        image="DesignJustice.jpg"
      >
        <p>
          The framework I will be using is Design Justice. To my understanding
          from my reading of Design Justice by Constanza-Chock, these are its
          key principles:
        </p>
        <ul className="list-disc ps-5 pb-5 text-sm *:pb-5 ">
          <li>No engineer nor engineering decision is neutral.</li>
          <li>
            The importance of understanding the collective power engineers have
            in a business.
          </li>
          <li>
            The importance of not just being told to be ethical but learning
            critical thinking and empathy for marginalized groups is important.
          </li>
          <li>
            The importance of having a stage for marginalized communities to
            speak and give the power to those communities to implement real
            designs where they have knowledge and experience.
          </li>
          <li>
            When measuring how successful a product or design is; the criteria
            should include who was included in the design process, who
            benefited, and who was harmed.
          </li>
        </ul>
      </HalfImageSection>
      <DoubleTextSection
        title="Limitations of traditional approach"
        className="bg-olive-200 text-black"
      >
        <div>
          <p className="font-medium">
            When I took a few business and economics related classes, what was
            shown to be important was profit, efficiency, and optimization.
          </p>
          <ul className="list-disc ps-5 pb-5 text-sm *:pb-5 ">
            <li>
              Inclusivity was barely mentioned in these at all. The engineering
              field has these issues, where how 'good' something is only
              determined by easily measurable non-social aspects.
            </li>
            <li>
              Inclusivity is seen as a goal to strive towards, but not something
              that a design should be measured on.
            </li>
            <li>
              Equity and inclusivity are seen as something that can be cut if
              resources need to be optimized.
            </li>
          </ul>
        </div>
        <div>
          <p className="font-medium">
            Artificial Intelligence training and testing are harmed by these
            outdated frameworks. The view of engineering being neutral and the
            lack of focus on equity leads to bad training data and bad testing
            on AI models.
          </p>
          <p>
            To give an example of facial recognition software based on my
            reading of Understanding Bias (David Leslie 2020)
          </p>
          <ul className="list-disc ps-5 pb-5 text-sm  ">
            <li>
              First, I need to give some background on how datasets are used in
              AI training. Some subset of a dataset will be used for the AI to
              find patterns and train on. Another subset will be used to test
              the AI and see if it can correctly identify whatever aspect of the
              face is being tested.
            </li>
            <li>
              Because inclusivity and equity are not considered under the
              traditional engineering frameworks; datasets are often white and
              predominately male. Due to this the model being trained will get
              very good at finding patterns about white males.
            </li>
            <li>
              When this model is tested, its accuracy comes back high because
              its test data is also mostly white males. It has passed the
              measurements the traditional engineering framework has set for it.
            </li>
            <li>
              However, these models still often fail when it comes to detecting
              faces and features that are from minority groups. Because the
              Design Justice values are not considered, the engineers never
              challenge that their datasets might not be neutral, and that
              accuracy should consider accuracy of many different groups.
            </li>
          </ul>
        </div>
      </DoubleTextSection>
      <HalfImageSection
        className="bg-teal-950 text-white"
        title="Actionable Strategies for More Equitable Engineering"
        imageRight={true}
        image="Planning.jpg"
        alt="People looking at data"
      >
        <p>
          This issue can benefit from anti-racist design principles and
          justice-orientated evaluation metrics.{" "}
        </p>
        <ul className="list-disc ps-5 pb-5 text-sm *:pb-5 ">
          <li>
            <p>
              Datasets should be designed in an anti-racist way that does not
              favor one race, so that it does not lead to racist outcomes (e.g.,
              falsely identifying people of color, much higher accuracy on white
              males).
            </p>
            <ul className="list-[circle] ps-5 *:pb-2 text-xs">
              <li>
                Datasets used in AI training/testing sould be required to be
                diverse and well labeled.
              </li>
              <li>
                Traditional non-diverse datasets must be avoided by engineers.
              </li>
            </ul>
          </li>
          <li>
            <p>
              The models should have their accuracy tested on a wide variety of
              intersecting groups. How 'accurate' a model should consider
              justice-orientated metrics.
            </p>
            <ul className="list-[circle] ps-5 *:pb-2  text-xs">
              <li>
                Evaluation metrics must define accuracy as being accurate for
                any user, not just the 'average assumed user'.
              </li>
              <li>
                If accuracy is disproportionately bad for minority groups, the
                methods used in training should be investigated and the model
                should not be published/used.
              </li>
            </ul>
          </li>
        </ul>
      </HalfImageSection>
      <HalfImageSection
        className="bg-neutral-200 text-black"
        title="Implications for CS/AI"
        image="Cyberspace.jpg"
        altText="Silhouette's in a futuristic looking plane"
      >
        <p>
          The EECS and specifically AI engineering industry needs some changes
          in mindset and actions to allow for more inclusive and equitable
          design and results.
        </p>
        <ul className="list-disc ps-5 pb-5 text-sm *:pb-5 ">
          <li>
            AI engineers must think about not just filling out some accuracy
            quota based on traditional metrics but also thinking about being
            accurate to justice-oriented metrics.
          </li>
          <li>
            Engineers should understand the real-world harms ignoring
            justice-oriented metrics (e.g., false arrests to people of color
            based on AI facial recognition software).
          </li>
          <li>
            As a future engineer, I will follow the advice I am giving. I will
            rethink the way I go about deciding if a dataset is good and if a
            model is accurate.
          </li>
        </ul>
      </HalfImageSection>
    </PageSkeleton>
  );
}
