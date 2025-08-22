import QuestionList from "../components/QuestionList";

function FAQsSection() {
  return (
    <section
      className="bg-black flex flex-col xl:flex-row items-left py-[120px] xl:py-[240px] px-4 xl:px-10"
      id="frequently-asked-questions"
    >
      <div className="flex flex-col items-start xl:flex-[2] ">
        <h2 className="tracking-tighter">FAQs</h2>
        <p className="body-m text-text mt-8 xl:mt-12">
          Don’t see your question here?{" "}
        </p>
        <a href="https://www.google.com/" target="_blank">Get in touch →</a>
      </div>

      <div className="my-10 xl:my-0 flex flex-col xl:flex-[4.35] items-stretch">
        <QuestionList />
        <button className="btn-primary btn-primary-white w-fit xl:mt-14 mt-10">
          Get started
        </button>
      </div>
    </section>
  );
}

export default FAQsSection;
