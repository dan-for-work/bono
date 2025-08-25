import AppStoreIcon from "../components/Icons/AppStoreIcon";
import FacebookIcon from "../components/Icons/FacebookIcon";
import GooglePlayIcon from "../components/Icons/GooglePlayIcon";
import InstagramIcon from "../components/Icons/InstagramIcon";
import LinkedInIcon from "../components/Icons/LinkedInIcon";
import TelegramIcon from "../components/Icons/TelegramIcon";
import WivoLogo from "../components/Icons/WivoLogo";
import XIcon from "../components/Icons/XIcon";
import LensEffect from "../components/LensEffect/LensEffect";
import NavLinks from "../components/NavLinks";
import Social from "../components/Social";

function FooterSection() {
  const handleSubmit = (e) => {
    e.preventDefault(); // отключаем reload страницы
    console.log("Subscribe clicked");
    // сюда потом можно добавить логику отправки email
  };

  return (
    <footer className="bg-text flex flex-col items-start p-4 xl:p-10 xl:h-screen">
      <div className="flex flex-col xl:flex-row gap-6 mb-14 xl:mb-0 justify-between z-10 items-start xl:items-center w-full">
        <NavLinks small />
        <WivoLogo className="fill-white block xl:hidden" />
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="link-m"
        >
          Back to Top
        </a>
      </div>

      {/* <div className="xl:flex hidden flex-1 items-center justify-center w-full">
        <WivoLogo className="fill-white h-[45%] w-auto" />
      </div> */}

      <div className="relative hidden xl:flex flex-1 w-full">
                <LensEffect className="h-full w-full absolute z-0"/>
            </div>

      <div className="flex xl:flex-row-reverse flex-col xl:justify-between z-10 items-start w-full gap-[52px]">
        <div className="flex flex-col items-start gap-6 xl:gap-4">
          <p className="link-m">Follow us</p>
          <div className="flex flex-row items-center gap-[14px] xl:gap-4">
            <Social>
              <FacebookIcon className="icon" />
            </Social>
            <Social>
              <LinkedInIcon className="icon" />
            </Social>
            <Social>
              <InstagramIcon className="icon" />
            </Social>
            <Social>
              <TelegramIcon className="icon" />
            </Social>
            <Social>
              <XIcon className="icon" />
            </Social>
          </div>
        </div>
        <form onSubmit={handleSubmit}>
          <p className="link-m mb-6 xl:mb-4">
            Join our newsletter to stay up to date on features and releases
          </p>
          <div className="xl:flex xl:flex-row xl:gap-4 xl:items-center">
            <label htmlFor="newsletter-email-input" className="sr-only">
              Email address
            </label>
            <input
              type="email"
              id="newsletter-email-input"
              className="w-[343px] xl:w-[430px] placeholder-white xl:placeholder-[#EDF5FF99] rounded-[80px] border border-[#E3ECFF4D] xl:border-[#EDF5FF4D] py-[13px] px-[24px] xl:py-[17px] xl:px-[28px] bg-transparent h-[51px] xl:h-[59px]"
              placeholder="Enter your email"
            />

            <button type="submit" className="btn-secondary hidden xl:block">
              Subscribe
            </button>
          </div>
          <p className="disclaimer mt-3 xl:mt-4 xl:max-w-[60%] tracking-wide">
            By subscribing you agree to with our Privacy Policy and provide
            consent to receive updates from our company.
          </p>
          <button
            type="submit"
            className="btn-secondary mt-4 mb-14 block xl:hidden"
          >
            Subscribe
          </button>
        </form>
      </div>

      <div className="flex flex-col xl:flex-row-reverse xl:justify-between items-start xl:items-end justify-start xl:w-full gap-5">
        <div className="flex flex-row items-start xl:items-center gap-4 ">
          <GooglePlayIcon className="h-[42px] xl:h-12 w-auto" />
          <AppStoreIcon className="h-[42px] xl:h-12 w-auto" />
        </div>
        <div className="flex flex-wrap items-center gap-4 gap-y-3 xl:gap-6 max-w-[90%]">
          <p className="link-s tracking-wide">
            Ⓒ 2025 WIVO Finance Inc. All rights reserved.
          </p>
          <p className="link-s text-white60 tracking-wide">Privacy Policy</p>
          <p className="link-s text-white60 tracking-wider">Terms of Service</p>
          <p className="link-s text-white60 tracking-wide">Cookies Settings</p>
        </div>
      </div>
    </footer>
  );
}

export default FooterSection;
