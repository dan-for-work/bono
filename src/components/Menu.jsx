import { useEffect, useState } from "react";
import MenuButton from "./MenuButton";
import { links } from "./links";

function Menu() {
  const [open, setOpen] = useState(false);
  const [wasOpen, setWasOpen] = useState(false);

  useEffect(() => {
    if (open) {
      setWasOpen(true);
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
  }, [open]);
  return (
    <div>
      <MenuButton
        className="z-50"
        isOpen={open}
        onClick={() => setOpen(!open)}
      />
      {/* Overlay */}
      <div
        onClick={() => setOpen(false)}
        className={`fixed inset-0 bg-black transition-opacity duration-300 z-20 ${
          open
            ? "opacity-70 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      />
      {/* Menu */}
      <div
        className={`fixed top-0 left-0 bg-black w-full z-40 h-[667px] p-4 rounded-lg block ${
          open ? "animate-slide-down" : wasOpen ? "animate-slide-up" : "hidden"
        }`}
      >
        <div className="flex flex-col space-y-4 text-xl text-whit mt-[240px] mb-14">
          {links.map((item, index) => (
            <nav
              key={item}
              href={"#" + item.id}
              className={`${
                open
                  ? "opacity-0 animate-fade-in"
                  : "opacity-0 animate-fade-out"
              }`}
              style={{
                animationDelay: open
                  ? `${0.4 - 0.1 * index}s`
                  : `${0.1 * index}s`,
                animationFillMode: "both",
                marginBottom: index < 3 ? "8px" : "0",
              }}
              onClick={(e) => {
                //Логика та же, что и для navLinks, но с таймаутом для корректного завершения анимации закрытия меню
                e.preventDefault();
                setOpen(false);
                setTimeout(() => {
                    const section = document.getElementById(item.id);
                    section?.scrollIntoView({ behavior: "smooth" });
                    history.replaceState(null, "", " ");
                }, 500);
              }}
            >
              {item.title}
            </nav>
          ))}
        </div>

        <p className="link-s text-[#303236]">
          Ⓒ 2025 WIVO Finance Inc. All rights reserved.
        </p>
      </div>
    </div>
  );
}
export default Menu;
