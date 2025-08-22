import Header from "../components/Header";
import ResponsiveImage from "../components/ResponsiveImage";

/**
 * Главная секция
 */
function MainSection() {
  return (
    <section
      id="revolutionary-banking"
      aria-labelledby="revolutionary-banking-title"
      aria-describedby="revolutionary-banking-explanation-mobile"
      className={`w-full bg-gradient-to-t to-[#85888F] from-[#9DA3AB] relative xl:h-screen xl:flex xl:flex-col overflow-hidden`}
    >
      {/* Хедер */}
      <Header />

      {/* Адаптивный рендеринг, на мобильном col, на десктопе row */}
      <div className="xl:flex-row xl:flex xl:justify-start xl:h-full">
        {/* Слова и кнопки */}
        <div className="pl-4 pt-5 flex flex-col gap-y-8 xl:pt-12 xl:pl-10 xl:pb-10 xl:mb-12 xl:flex-1">
          <h1 id="revolutionary-banking-title" className="max-w-[80%] mb-auto">
            Your future revolutionary banking
          </h1>
          <p id="revolutionary-banking-explanation" className="block xl:hidden w-[95%] tracking-[0.04em]">
            Introducing our innovative website featuring customized banking
            solutions that we can tailor to your unique needs
          </p>
          <p
            aria-hidden={true}
            className="hidden xl:block xl:max-w-[78%]"
          >
            Introducing our innovative banking website that we can design for
            your unique needs. Offering both physical and virtual debit cards in
            addition to a user-friendly banking app. Create your personalized
            site with customized functionalities today.
          </p>
          <div className="flex flex-row items-center gap-3">
            <button
              type="button"
              className="btn-primary-black btn-primary"
              id="get-started-button"
              aria-label="Get started with Wivo banking app"
            >
              <p className="link-m tracking-wider">Get started</p>
            </button>
            <button
              type="button"
              className="btn-secondary"
              id="find-out-more-button"
              aria-label="Find out more about Wivo banking app"
            >
              <p className="link-m tracking-wider">Find out more</p>
            </button>
          </div>
        </div>

        {/* Мобильная секция с картинками */}
        <div className="relative h-[530px] xl:h-full xl:flex-1">
          <ResponsiveImage
            id="hand-promo-image"
            imgName="images/main/hand/hand-promo"
            alt="Illustration of a hand holding a phone with Wivo banking app"
            className="relative max-w-none bottom-[-7%] left-[-17%] xl:w-[80%] xl:bottom-[-3%] xl:left-[-11%] z-10"
            priority
          />
          <ResponsiveImage
            id="glass-promo-image"
            imgName="images/main/glass/glass-promo"
            alt=""
            priority
            role="presentation"
            className="absolute max-w-none bottom-[-48%] left-[-76%] xl:w-[160%] xl:bottom-[-42%] xl:left-[-42%] z-0"
          />
        </div>
      </div>
    </section>
  );
}

export default MainSection;
