import { buttonVariants } from "@/components/ui/button";
import { Link } from "lucide-react";

const projectList = [
  {
    title: "Healthy",
    href: "https://healty-3g4lcwmi5-rahimberdiyevazizbek68s-projects.vercel.app/",
    description: "Sog‘lom taom retseptlarini qidirish, ko‘rish va qo‘shish imkonini beruvchi React va Tailwind CSS, Framer Motion, dasturi.",
  },
  {
    title: "Yaqin Kunlarda..",
    href: "https://",
    description: "",
  },
  {
    title: "Yaqin Kunlarda...",
    href: "https://",
    description: "",
  },
  {
    title: "Yaqin Kunlarda....",
    href: "https://",
    description: "",
  },
];

export default function page() {
  return (
    <div className="py-10">
      <div className="container max-w-screen-lg mx-auto px-5">
        <ul className="flex flex-col gap-10">
          {projectList.map(({ description, href, title }) => {
            return (
              <li key={title}>
                <h3 className="font-medium text-xl mb-3">{title}</h3>
                <p className="mb-4">{description}</p>
                <a
                  className={buttonVariants({ variant: "secondary" })}
                  href={href}
                  target="_blank"
                >
                  <Link />
                  Ko'rish
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
