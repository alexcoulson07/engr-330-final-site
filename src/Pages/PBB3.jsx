import DoubleTextSection from "../General/DoubleTextSection";
import PageHeader from "../General/PageHeader";
import PageSkeleton from "./PageSkeleton";

export default function PBB3() {
  return (
    <PageSkeleton>
      <PageHeader
        title="Historical Context"
        subtitle="This section covers the timeline of major AI developments and their impacts."
        className="text-black bg-olive-200"
      />

      <DoubleTextSection
        title="Foundations of AI"
        className="text-white bg-slate-900"
      >
        <div className="*:pb-2">
          <h5 className="text-base font-bold">1950 - Intimidation game</h5>
          <p>
            <span className="font-bold">What it did:</span> Alan Turing asks the
            question “can machines think”, foundation of AI.
          </p>
          <p>
            <span className="font-bold">Who benefited:</span> Academia
          </p>
        </div>
        <div className="*:pb-2">
          <h5 className="text-base font-bold">
            1956 - Dartmouth summer research project
          </h5>
          <p>
            <span className="font-bold">What it did:</span> Established AI as a
            reach field.
          </p>
          <p>
            <span className="font-bold">Who benefited:</span> Academia got more
            funding for AI because of this project.
          </p>
        </div>
      </DoubleTextSection>

      <DoubleTextSection
        title="Early AI Systems"
        className="text-black bg-neutral-200"
      >
        <div className="*:pb-2">
          <h5 className="text-base font-bold">Late 1950s - Rule based AI</h5>
          <p>
            <span className="font-bold">What it did:</span> Machines followed
            hardcoded rules that would act differently based on what was input.
            Narrow AI.
          </p>
          <p>
            <span className="font-bold">Who benefited:</span> Academia
          </p>
        </div>
        <div className="*:pb-2">
          <h5 className="text-base font-bold">1980s - Expert Systems</h5>
          <p>
            <span className="font-bold">What it did:</span> Narrow AI meant to
            act as a human expert on a specific task.
          </p>
          <p>
            <span className="font-bold">Who benefited:</span> At first
            corporations using them benefited.
          </p>
          <p>
            <span className="font-bold">Who was excluded:</span> However they
            were costly to maintain and ended up failing so bad that it led to
            an AI winter where there was a lack of AI interest or improvements.
          </p>
        </div>
      </DoubleTextSection>

      <DoubleTextSection
        title="Neural Networks and the Web"
        className="text-white bg-teal-950"
      >
        <div className="*:pb-2">
          <h5 className="text-base font-bold">1986 - Backpropagation</h5>
          <p>
            <span className="font-bold">What it did:</span> At a high level, it
            allowed AI’s to “learn”. It allowed AI’s to get smarter with
            training.
          </p>
          <p>
            <span className="font-bold">Who benefited:</span> Neural-network
            researchers which lead to modern day deep learning.
          </p>
          <p>
            <span className="font-bold">Who was excluded:</span> While no one
            was harmed yet, this is one of the key discoveries that shaped
            modern AI.
          </p>
        </div>
        <div className="*:pb-2">
          <h5 className="text-base font-bold">2000 - AI on the WWW</h5>
          <p>
            <span className="font-bold">What it did:</span> For example, page
            ranking and spam filters on the web.
          </p>
          <p>
            <span className="font-bold">Who benefited:</span> Google, Amazon,
            browser companies.
          </p>
          <p>
            <span className="font-bold">Who was excluded:</span> This was the
            start of AI being used to track behavioral data. This gave those who
            found behavioral patterns power over their users.
          </p>
        </div>
      </DoubleTextSection>

      <DoubleTextSection
        title="Voice Assistants and Generative AI"
        className="text-black bg-amber-100"
      >
        <div className="*:pb-2">
          <h5 className="text-base font-bold">2011 - Siri</h5>
          <p>
            <span className="font-bold">What it did:</span> While siri itself
            isn’t a crazy AI discovery, it did show the public what a voice
            assistant could do. It put the idea of something like Siri in
            people's minds.
          </p>
          <p>
            <span className="font-bold">Who benefited:</span> Apple
          </p>
          <p>
            <span className="font-bold">Who was harmed:</span> First major
            example of AI replacing human knowledge.
          </p>
        </div>
        <div className="*:pb-2">
          <h5 className="text-base font-bold">2017 - Transformers</h5>
          <p>
            <span className="font-bold">What it did:</span> At a high level, it
            improved the memory and context AI had
          </p>
        </div>
      </DoubleTextSection>

      <DoubleTextSection
        title="Large Language Models"
        className="text-white bg-zinc-900"
      >
        <div className="*:pb-2">
          <h5 className="text-base font-bold">2028 - GPT-1</h5>
          <p>
            <span className="font-bold">What it did:</span> A pretrained model
            on tons of unrelated data was shown to have basic general language
            skills.
          </p>
          <p>
            <span className="font-bold">Who benefited:</span> OpenAI, those with
            access to GTP-1.
          </p>
          <p>
            <span className="font-bold">Who was excluded:</span> Artists and
            writers whose work was used to train GPT-1 without attribution.
          </p>
        </div>
        <div className="*:pb-2">
          <h5 className="text-base font-bold">2021 - Github Copilot</h5>
          <p>
            <span className="font-bold">What it did:</span> AI suggested code
            inside the #1 code editor.
          </p>
          <p>
            <span className="font-bold">Who benefited:</span> Developers,
            Github/Microsoft, OpenAI
          </p>
          <p>
            <span className="font-bold">Who was excluded:</span> Open-source
            developers who had their work stolen to create github copilot.
          </p>
        </div>
      </DoubleTextSection>

      <DoubleTextSection
        title="Public Adoption and Recent Advances"
        className="text-black bg-neutral-200"
      >
        <div className="*:pb-2">
          <h5 className="text-base font-bold">
            2022 - ChatGPT & AI image generators
          </h5>
          <p>
            <span className="font-bold">What it did:</span> First public widely
            adopted conversational AI. 100M users joined within the first few
            months.
          </p>
          <p>
            <span className="font-bold">Who benefited:</span> OpenAI, Microsoft,
            users
          </p>
          <p>
            <span className="font-bold">Who was excluded:</span> Artists and
            writers did not just have their work stolen from them, but it was
            now replacing them.
          </p>
        </div>
        <div className="*:pb-2">
          <h5 className="text-base font-bold">2023 - Live Web Search</h5>
          <p>
            <span className="font-bold">What it did:</span> Allowed AI to search
            the web and find information not within its dataset.
          </p>

          <h5 className="mt-5 text-base font-bold">2024 - Reasoning Models</h5>
          <p>
            <span className="font-bold">What it did:</span> Models would spend
            extra time reasoning before responding.
          </p>
        </div>
      </DoubleTextSection>
    </PageSkeleton>
  );
}
