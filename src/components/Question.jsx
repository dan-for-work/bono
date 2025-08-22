import { useEffect, useId, useState } from "react";
import ArrowIcon from "./Icons/ArrowIcon";

export default function Question({
  title,
  children,
  open = false,
  setOpen,
}) {
  const [isOpen, setIsOpen] = useState(open ?? false);
  const contentId = useId();

  useEffect(() => {
    setIsOpen(open ?? false);
  }, [open]);

  return (
    <div className="w-full rounded-[24px] bg-lightBlack overflow-hidden">
      {/* Заголовок */}
      <button
        type="button"
        onClick={() => {
          const _o = !open;
          setOpen(_o);
          setIsOpen(_o);
        }}
        aria-expanded={isOpen}
        aria-controls={contentId}
        className="w-full flex items-center justify-between xl:p-10 p-5 h-[68px] xl:h-[111px] text-left focus:outline-none "
      >
        <h3 className="tracking-wide">{title}</h3>
        <ArrowIcon
          className={`w-6 h-6 xl:w-8 xl:h-8 p-1 xl:p-2 stroke-white hover:stroke-gray transition-transform duration-300 ease-out ${
            isOpen ? "" : "rotate-180"
          }`}
        />
      </button>

      {/* Контент без прыжка: grid-rows от 0fr → 1fr */}
      <div
        id={contentId}
        role="region"
        className={`grid overflow-hidden motion-safe:transition-[grid-template-rows,opacity] duration-300 ease-out
          ${
            isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
          }`}
      >
        {/* Внутренняя обёртка нужна, чтобы скрывать реальную высоту */}
        <div className="min-h-0">
          <div className="px-5 pb-6 xl:px-10 xl:pb-10 max-w-[75%]">
            <p className="body-m text-text">{children}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
