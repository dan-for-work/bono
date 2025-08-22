import RunningLine from "../components/RunningLine";

function RunningLineSection() {
  return (
    <section
      className="bg-black flex items-center justify-center flex-col"
      id="used-by-companies"
      aria-labelledby="used-by-companies-title"
    >
      <p
        className="caption text-center text-text mt-14 xl:mt-[88px] mb-8 xl:mb-[55px] w-[224px] xl:w-full tracking-wide"
        id="used-by-companies-title"
      >
        Used by the world's most amazing companies
      </p>

      <RunningLine />
    </section>
  );
}

export default RunningLineSection;
