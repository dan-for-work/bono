import ResponsiveImage from "../components/ResponsiveImage";

function CardsSection() {
  return (
    <section
      className="bg-black flex flex-col items-center relative overflow-hidden h-full"
      id="custom-card"
      aria-labelledby="custom-card-title"
      aria-describedby="custom-card-explanation"
    >
      <h1
        className="text-center xl:mt-[240px] mb-8 xl:mb-12 z-10 max-w-[710px] hidden xl:block"
        id="custom-card-title"
      >
        Get noticed with a custom card to <span className="text-text">fit your style</span>
      </h1>
      <h2
        className="text-center mt-[120px] mx-4 mb-8 z-10 block xl:hidden w-[335px]"
        id="custom-card-title-mobile"
      >
        Get noticed with a custom card to <span className="text-text">fit your style</span>
      </h2>
      <p
        className="body-m text-center text-text mx-4 mb-16 z-10 max-w-[626px] tracking-wide"
        id="custom-card-explanation"
      >
        Stand out from the crowd by not settling for a boring bank card. Choose
        a card color that reflects your style, and the app will adapt to
        match it.
      </p>

      <ResponsiveImage 
        imgName="images/cards/cards/cards"
        id="cards-image"
        alt="Image of two stylish Wivo cards"
        className="z-10 relative ml-[7%] mt-[7%]"
      />
      <ResponsiveImage 
        imgName="images/cards/glass-cards/glass-cards"
        id="glass-cards-image"
        alt=""
        role="presentation"
        className="absolute bottom-[8%] left-[-0%] w-[100%] h-auto z-0"
      />
    </section>
  );
}

export default CardsSection;
