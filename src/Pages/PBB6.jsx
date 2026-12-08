import PageHeader from "../General/PageHeader";
import PageSkeleton from "./PageSkeleton";
import HalfImageSection from "../General/HalfImageSection";
import DoubleTextSection from "../General/DoubleTextSection";

export default function PBB6() {
  return (
    <PageSkeleton>
      <PageHeader
        title="Workplace Equity"
        subtitle="I will go over how I see culture fit in my specific field, barriers to inclusion within firing, hiring, and workplaces related to AI, and the changes I would make to help combat these issues.
"
        className="text-black bg-olive-200"
      />
      <HalfImageSection
        className="text-white bg-indigo-950"
        title="Culture in my field"
        imageRight={false}
        image="Layoff.jpg"
        altText="A man leaving the office after being fired"
      >
        <p>
          An aspect of computer science culture that I've seen growing in recent
          years is the idea of "every person for themselves".
        </p>
        <ul className="list-disc ps-5 text-sm pb-5">
          <li>
            This culture started because of the recent tech layoffs and fear of
            AI replacement.
          </li>
          <li>
            It formed the collective idea that helping someone else is hurting
            your own chances at getting a job.
          </li>
          <li>
            It also formed the idea that being competitive and exclusive in this
            field is something you must do to succeed.
          </li>
        </ul>
        <p>
          This makes everyone feel excluded, but especially those who don't
          already have some sort of support network.{" "}
        </p>
        <ul className="list-disc ps-5 text-sm">
          <li>
            Those who don't have a support network usually don't fit in with the
            'norm' (e.g., white neurotypical male, those in the 'culture fit')
            of the society.
          </li>
          <li>
            This mindset makes discrimination in networking in computer science
            even more amplified.
          </li>
        </ul>
      </HalfImageSection>
      <HalfImageSection
        className="text-black bg-slate-200"
        title="AI firing's at Meta have a discriminatory bias"
        imageRight={true}
        image="Meta.jpg"
        altText="Meta logo"
      >
        <p>
          Meta is being sued for discriminatory layoffs assisted by AI (Does 1
          through 26 v. Meta Platforms, Inc.).
        </p>
        <ul className="list-disc  ps-5 pb-5 text-sm">
          <li>
            The former meta employees allege that the AI software used to help
            decide layoffs were disproportionally discriminatory to those on
            medical leave, pregnancy related leave, and those with
            disabilities.{" "}
          </li>
          <li>
            They allege the software didn't consider why these people were
            taking time off work or why they performed less when scoring
            employees based on performance.
          </li>
        </ul>
        <p>Misuse of AI firing tools can easily become discriminatory.</p>
        <ul className="list-disc ps-5 pb-5  text-sm">
          <li>
            In the firings, the AI tool usd led to discrimination against people
            with disabilities, pregnancies, and medical leave.
          </li>
          <li>
            As I've discussed in previous project building block pages, AI
            decision making tools copy the biases of its data and trainers.
          </li>
          <li>
            When using these tools for important decisions like hiring and
            firing, if the user is not extremely cautious, it will lead to
            discrimination.
          </li>
        </ul>
      </HalfImageSection>
      <DoubleTextSection
        className="text-white bg-stone-950"
        title="Connection to general discrimination in the Engineering field."
      >
        <div>
          <p className="pb-2 font-medium">
            Peart, N. (2021, March 17). In How Diversity And Innovation Drive
            Great Cultures In The Future Of Work talks about how diversity is
            ignored in workplace cultures.
          </p>
          <p>
            Similar to the trend I've seen within computer science academia and
            recent graduates, Natalia talks about how people tend to make groups
            with people who are similar to themselves. Once these graduates do
            end up finding a job, the field will still be discriminatory.
            Natalia mentions that discrimination doesn't stop after being hired,
            and there's a lack of effort of preventing discrimination to
            employees throughout their career.
          </p>
        </div>
        <div>
          <p className="pb-2 font-medium">
            Boykin, D. (2017, May) in Bias in the Engineering Workplace writes
            about how biases in hiring and in culture within STEM fields.
          </p>
          <p>
            Danielee talks about "prove it again bias", where those outside of
            the 'norm' of what an engineer looks like need more proof that they
            belong in a role than those who fit the norm. With AI biases in
            hiring and firing as discussed earlier, "prove it again bias" will
            get worse.
          </p>
        </div>
      </DoubleTextSection>
      <HalfImageSection
        className="bg-amber-50 text-black"
        title="Strategies for Change"
        imageRight={false}
        image="DiverseTeam.jpg"
        altText="An image of a diverse team"
      >
        <p>
          My solution is to have a more active approach towards diversity.
          Instead of just trying to not be discriminatory, we should also strive
          to be inclusive.{" "}
        </p>
        <ul className="list-disc ps-5 *:pb-5  text-sm">
          <li>
            <p>
              Those two are similar, but not the same. As I make my way through
              college and the workforce, I will be actively inclusive.
            </p>
            <ul className="list-[circle] ps-5 text-xs">
              <li>
                By actively inclusive, I mean giving time for diverse voices to
                speak.
              </li>
            </ul>
          </li>
          <li>
            If I overhear a discriminatory conversation I will call them out,
            ensuring the technology I use and work on doesn't have biases.
          </li>
          <li>
            Leaders in these fields like HR and project managers should also
            follow this practice because bad leadership sets a bad example.
          </li>
          <li>
            Danielee mentions that businesses don't see diversity as an
            important factor to focus on; however the Korn Ferry Institute study
            shown in the slides displays that diverse teams will perform better
            then homogenous teams.
          </li>
        </ul>
      </HalfImageSection>
    </PageSkeleton>
  );
}
