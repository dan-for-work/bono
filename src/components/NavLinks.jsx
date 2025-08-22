import { links } from "./links";

export default function NavLinks({small}) {
  return (
    <div className={`xl:flex flex-row hidden ${small ? "gap-6" : "gap-8"}`}>
      {links.map((link, ind) => (
        <a
          href={"#" + link.id}
          key={ind}
          // Кастомный onClick чтобы не засорять историю переходами по секциям
          onClick={(e) => {
            e.preventDefault();
            const section = document.getElementById(link.id);
            section?.scrollIntoView({ behavior: "smooth" });
            // убираем hash из url
            history.replaceState(null, "", " ");
          }}
        >
          {link.title}
        </a>
      ))}
    </div>
  );
}
