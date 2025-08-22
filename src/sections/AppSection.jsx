import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import ResponsiveImage from "../components/ResponsiveImage";
import { useRef } from "react";
import { useGsapTextPop } from "../animations/useGsapTextPop";

gsap.registerPlugin(ScrollTrigger);

function AppSection() {
  const text1Ref = useRef(null);
  const text2Ref = useRef(null);

  useGsapTextPop(text1Ref, {delay: 0.5})
  useGsapTextPop(text2Ref, {delay: 0.8})

  return (
    <section
      className="bg-black xl:px-10 px-4"
      id="spending-at-fingertips"
      aria-labelledby="spending-at-fingertips-title"
      aria-describedby="spending-at-fingertips-explanation"
    >
      <div className="bg-lightBlack flex flex-col xl:flex-row items-center xl:items-start rounded-[24px] overflow-hidden h-[722px] xl:h-[640px]">
        <div className="flex flex-col xl:gap-12 xl:p-16 pt-8 px-5 gap-x-8 gap-8 ">
          <h2
            className="text-left xl:max-w-[530px]"
            id="spending-at-fingertips-title"
          >
            Spending insights <span className="text-text">at your fingertips</span>
          </h2>
          <p
            className="body-m text-text xl:max-w-[510px] xl:tracking-[0.03em] tracking-wide"
            id="spending-at-fingertips-explanation"
          >
            Crafted to enhance your day-to-day spending with a focus on
            transparency and efficiency. Instant transfers, virtual cards, and
            heads-up displays offer reassurance and peace of mind when it comes
            to managing your finances.
          </p>
        </div>
        <div className="relative h-full">
          <ResponsiveImage
            id="phone-screen-image"
            alt="Image of phone screen with Wivo app"
            imgName="images/app/phone/phone-screen"
            className="relative bottom-[-20%] left-[0%] xl:bottom-[-10%] xl:left-[30%]"
          />
          <ResponsiveImage
            ref={text1Ref}
            id="screen-text-1-image"
            alt="Improve visibility of transactions"
            imgName="images/app/text1/screen-text-1"
            className="absolute bottom-[62%] left-[-25%] xl:bottom-[55%] xl:left-[-10%]"
          />
          <ResponsiveImage
            ref={text2Ref}
            id="screen-text-2-image"
            alt="Make payments in a few minutes"
            imgName="images/app/text2/screen-text-2"
            className="absolute bottom-[21%] right-[-28%] xl:bottom-[15%] xl:right-[-63%]"
          />
        </div>
      </div>
    </section>
  );
}

export default AppSection;
