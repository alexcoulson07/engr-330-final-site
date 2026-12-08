import PageSkeleton from "./PageSkeleton";

export default function Home() {
  return (
    <PageSkeleton>
      <div className="flex flex-col text-white text-center items-center bg-[url('https://raw.githubusercontent.com/alexcoulson07/engr-330-final-site/main/public/Brain3.jpg')] bg-cover bg-center bg-black bg-no-repeat min-h-screen ">
        <div className="bg-black/70 min-h-screen *:mb-10 flex items-center justify-center px-30 flex-col text-cente">
          <div className="flex flex-col items-center">
            <h1 className="font-bold text-5xl mb-5">
              An Ethical Approach to AI
            </h1>
            <h2 className="text-2xl mb-15">ENGR330 Final</h2>
          </div>
          <p>
            In this site I will explain the inequities within artificial
            intelligence; the ways these inequities are created, and the steps
            engineers can take to combat these inequities.
          </p>
          <p>
            I choose this topic for a few reasons. One, I want to major in the
            artificial intelligence computer science option, and hopefully work
            with AI in my career. Secondly, because I will be interacting with
            it a lot, it’s important I know the equity issues surrounding it.
            Third, artificial intelligence is one of the most impactful
            technologies, because of its wide reaching impacts it’s important
            that its design, functionality, and use are equitable and ethical.
          </p>
          <div>
            <p>To navigate the site, use the header above (or footer below).</p>
            <p>This site is best viewed on a non-mobile device at 100% zoom.</p>
          </div>
        </div>
      </div>
    </PageSkeleton>
  );
}
