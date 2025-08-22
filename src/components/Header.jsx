import WivoLogo from "./Icons/WivoLogo";
import WivoLogoBig from "./Icons/WivoLogoBig";
import Menu from "./Menu";
import NavLinks from "./NavLinks";

function Header() {
  return (
    <div className="h-[64px] xl:h-[76px] flex items-center flex-row px-4 xl:px-10 py-6">
      <div className="flex flex-1 items-center justify-start z-50">
        <WivoLogo className="block xl:hidden fill-white w-[80px] h-auto"/>
        <WivoLogoBig className="hidden xl:block fill-white w-[135px] h-auto"/>
      </div>
      <div className="flex flex-1 items-center justify-center xl:hidden">
        <Menu />
      </div>
      <div className="flex flex-1 items-center justify-end z-50 xl:gap-12">
        <NavLinks />
        <button className="btn-tertiary">
          <p className="link-s tracking-wider block xl:hidden">Get started</p>
          <p className="link-m hidden xl:block">Get started</p>
        </button>
      </div>
    </div>
  );
}

export default Header;
