import HalfImageSection from "../General/HalfImageSection";
import PageHeader from "../General/PageHeader";
import PageSkeleton from "./PageSkeleton";

export default function PBB4() {
  return (
    <PageSkeleton>
      <PageHeader
        title="Intersectional Analysis"
        subtitle="AI systems have been incorporating in many aspects of society. However, they have clear performance issues when it comes to race and gender, and especially their intersection.
"
        className="text-black bg-taupe-200"
      />
      <HalfImageSection
        className="text-white bg-taupe-800"
        title="Human Bias = AI Bias"
        imageRight={true}
        image="/Brain3.jpg"
        altText="Model of a human showing AI as the brain"
      >
        <p>
          Human biases in data collection and labeling lead to bias in AI
          recognition software.
        </p>
        <ul className="ps-5 list-disc *:pb-5 text-sm">
          <li>
            The primary method modern AI's use to "learn" is supervised
            learning.
          </li>
          <li>
            Instead of giving an AI a set of rules and features to follow,
            humans try to teach it to find these for itself. As (Leslie 2020)
            explains in Understanding bias in facial recognition technologies,
            supervised learning models find patterns in large, labeled datasets.
            It starts out by randomly guessing and checks its guess against the
            labeled data. Based on what it got correct or wrong, it changes its
            method of prediction.
          </li>
          <li>
            <p>
              Leslie goes on to point out two problems with this method of
              training.
            </p>
            <ul className="ps-5 list-disc *:pb-2 font-light">
              <li>
                First datasets often have more data of the dominant group,
                leading to models being very good at pattern recognition for the
                dominant group, but failing to do the same for marginalized
                groups (Leslie 2020).
              </li>
              <li>
                Secondly, labeling features "can be intensely political and
                fraught endeavors" (Leslie 2020). He notes that in a popular
                face dataset, the labels are poorly categorized. "Race is
                treated as falling under four categories: White, Black, Asian,
                Indian, or “Others” ... [and] gender into the 0(male)/1(female)
                binary".
              </li>
            </ul>
          </li>
        </ul>
      </HalfImageSection>
      <HalfImageSection
        className="text-black bg-slate-300"
        title="Inequitable training leads to inequitable results"
        imageRight={false}
        image="/FaceDataSet.png"
        altText="Image of face dataset"
      >
        <p>
          The improper training of the models leads to failure to successfully
          recognize intersecting marginalized groups
        </p>
        <ul className="ps-5 list-disc *:pb-5 text-sm">
          <li>
            Buolamwini and Gebru conducted a study in their paper, Gender
            Shades: Intersectional Accuracy Disparities in Commercial Gender
            Classification on three commercial facial recognition gender
            classifiers. In this study, they "created a new dataset with more
            balanced skin type and gender representations" (Buolamwini and Gebru
            2018).{" "}
          </li>

          <li>
            <p>What they found was that</p>
            <ul className="ps-5 list-[upper-alpha] *:pb-2 font-light">
              <li>
                "All classifiers perform better on male faces than female faces"
              </li>
              <li>
                "All classifiers perform better on lighter faces than darker
                faces"
              </li>
              <li> "All classifiers perform worst on darker female faces"</li>
              <li>
                "The maximum difference in error rate between the best and worst
                classified groups is 34.4%"
              </li>
            </ul>
          </li>
          <li>
            This showed the clear effects that bad labeling and training can
            have on software. This affects real people, as they go onto explain
            a company might justify that a classifier is ready by general
            performance results, but ignore the glaring issues when it comes to
            the performance of intersecting unrepresented groups (Buolamwini and
            Gebru 2018).
          </li>
        </ul>
      </HalfImageSection>
      <HalfImageSection
        className="text-white bg-stone-700"
        title="Popular AI models struggle with Intersectionality"
        imageRight={true}
        image="/Speaking.jpg"
        altText="Woman Speaking"
      >
        <p>
          Popular AI models struggle with voice recognition of underrepresented
          groups.
        </p>
        <ul className="ps-5 list-disc *:pb-5 text-sm">
          <li>
            Chen et al. In their paper Exploring racial and gender disparities
            in voice biometrics conduct a study on " Microsoft Azure... and five
            open-source research products on voice biometrics." (Chen et al.
            2022) on their accuracy of voice recognition for different groups of
            people (i.e., race and gender).
          </li>
          <li>
            Using voice snippets of equal sized groups of white, black, south
            Asian, and Hispanic men and women they tested the software.
          </li>
          <li>
            <p>They found that :</p>
            <ul className="ps-5 list-[upper-alpha] *:pb-2 font-light">
              <li>
                Ffor "Microsoft Azure accuracy for male speakers are 73.33% and
                for female speakers are 58.33%" (Chen et al. 2022) and for the
                open-source research products "the performance of female
                speakers is better than male speakers".{" "}
              </li>
              <li>
                They point out that racial disparities are a result of improper
                feature extraction, and gender disparities come from voice
                inherent characteristic differences and improper feature
                extraction.{" "}
              </li>
              <li>The group that had it the worst was Latino men.</li>
            </ul>
          </li>
        </ul>
        <p>
          This is another example of the intersection of race and gender being
          improperly treated in AI recognition models.
        </p>
      </HalfImageSection>
      <HalfImageSection
        className="text-black bg-gray-200"
        title="Stakeholder profile"
        imageRight={false}
        image="/Intersection.jpg"
        altText="Intersection"
      >
        <div className="*:pb-5">
          <p>
            This stakeholder profile will follow a young adult black female.
            While she does not directly interact with AI in her life, it has
            been affecting her life.
          </p>
          <p>
            AI plays a role in "who is hired, fired, granted a loan, or how long
            an individual spends in prison" (Buolamwini and Gebru 2018). During
            her lifetime she is more likely to be searched by an officer. As
            (Buolamwini and Gebru 2018) paraphrase, "False positives and
            unwarranted searches pose a threat to civil liberties." Some face
            recognition systems have been shown to misidentify people of color,
            women, and young people at high rates (Klare et al., 2012)."
          </p>
          <p>
            {" "}
            When she is stopped by this officer, she also has a higher chance of
            being arrested. Leslie found that AI facial recognition software has
            led to false arrest and imprisonments of black people (Leslie 2020).
          </p>
          <p>
            {" "}
            Because of this software being created and adapted without the
            consideration of her and people like her, an already discriminatory
            system is now hurting her even more.
          </p>
        </div>
      </HalfImageSection>
    </PageSkeleton>
  );
}
