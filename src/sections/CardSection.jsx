import { useRef } from "react";
import ResponsiveImage from "../components/ResponsiveImage";
import { useGsapHandAppear } from "../animations/useGsapHandAppear";

function CardSection() {
  const handRef = useRef();
  useGsapHandAppear(handRef, {delay: 0.3});
  return (
    <section
      className="bg-black flex flex-col xl:flex-row-reverse items-center"
      id="physical-debit-card"
      aria-labelledby="physical-debit-card-title"
      aria-describedby="physical-debit-card-explanation"
    >
      <div className="flex flex-col pt-[110px] gap-8 xl:py-[240px] xl:pr-[80px] xl:mt-1 xl:gap-12 xl:items-start items-center">
        <h2
          className="text-center xl:text-left max-w-[540px]"
          id="physical-debit-card-title"
        >
          Spend anywhere with a <span className="text-text">physical debit card</span>
        </h2>
        <p
          className="body-m xl:text-left text-text px-4 xl:w-[510px] w-[343px] xl:px-0 max-w-[510px] text-center"
          id="physical-debit-card-explanation"
        >
          Experience the ease of using WIVO, a digital bank that offers a
          physical debit card tailored for effortless daily transactions. This
          card comes equipped with an integrated RFID transponder to enable
          fast, contactless payments.
        </p>
      </div>

      <div className="xl:flex-1 xl:flex h-full pb-4">
        <ResponsiveImage
          ref={handRef}
          id="hand-with-card-image"
          imgName="images/card/hand-with-card"
          alt="Hand holding Wivo debit card"
          className="relative w-[160%] left-[-67%] mt-[-14%] top-[-50%] xl:top-[0] xl:left-[-38%] xl:w-[130%] max-w-none"
        />
      </div>
    </section>
  );
}

export default CardSection;
