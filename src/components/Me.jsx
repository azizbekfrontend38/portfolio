import Social from "./Social";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { buttonVariants } from "./ui/button";
import Link from "next/link";
import CustomCursor from "./CustomCursor";

export default function Me() {
  return (
    <section className="py-5 flex sm:items-center h-full">
      {/* Custom cursor */}
      <CustomCursor /> 

      <div className="container max-w-screen-lg mx-auto px-5">
        <div>
          {/* Profil rasmi va ism */}
          <div className="flex flex-col items-center mb-5 gap-3 sm:gap-6 sm:flex-row">
            <Avatar className="w-[150px] h-[150px] aspect-square object-cover sm:w-[220px] sm:h-[220px] sm:shadow-md animate-slide-top">
              <AvatarImage src="/men.jpg" alt="Azizbek Rahimberdiyev" />
              <AvatarFallback className="text-5xl">A</AvatarFallback>
            </Avatar>

            <div className="flex flex-col text-center items-center sm:text-left sm:items-start animate-slide-top delay-300">
              <h2 className="text-2xl font-medium mb-1 sm:text-4xl">
                Azizbek Rahimberdiyev
              </h2>
              <p className="text-slate-500 text-lg font-medium mb-2 sm:text-2xl">
                Frontend dasturchi
              </p>
              <Social />
            </div>
          </div>

          {/* Matn va tugmalar */}
          <div className="flex flex-col items-center text-center sm:text-left sm:items-start sm:max-w-96">
            <p className="mb-5 sm:text-lg animate-slide-top delay-600">
              Yillar davomida men uchun katta to‘siq bo‘lib kelgan{" "}
              <span className="underline font-medium">muammoni</span> atigi bir necha qator kod bilan{" "}
              <span className="underline font-medium">hal qilishim </span>{" "}
              —mehnat va sabrning haqiqiy mevasidir.
            </p>

            <div className="flex gap-5">
              <Link
                className={`${buttonVariants({
                  variant: "default",
                })} animate-slide-top delay-900`}
                href="/projects/"
              >
                Yechimlar
              </Link>

              <a
                className={`${buttonVariants({
                  variant: "outline",
                })} animate-slide-top delay-1200`}
                target="_blank"
                href="https://t.me/+hy5zdxHJlSg5ZWEy/"
              >
                Haqimda
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
