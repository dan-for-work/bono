import { useEffect, useState } from "react";

function MenuButton({ isOpen, onClick, className }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    setOpen(isOpen);
  }, [isOpen]);
  return (
    <button
      id="menu-button"
      aria-label="Mobile menu button"
      onClick={onClick || (() => setOpen(!open))}
      className={"relative w-[53px] h-10 flex flex-col justify-center items-center gap-2 group " + className}
    >
      <span
        className={`block h-0.5 w-[53px] bg-white transition-all duration-300 ease-in-out
        ${open ? "rotate-45 translate-y-1" : ""}`}
      />
      <span
        className={`block h-0.5 w-[53px] bg-white transition-all duration-300 ease-in-out
        ${open ? "-rotate-45 -translate-y-1.5" : ""}`}
      />
    </button>
  );
}

export default MenuButton;
