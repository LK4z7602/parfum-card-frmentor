import perfumeMobile from "/imgs/image-mobile.png";
import perfumeDesktop from "/imgs/image-desktop.png";
import cartIcon from "/imgs/icon-cart.svg";
import { useMediaQuery } from "react-responsive";

export const Card = () => {

  const isDesktop = useMediaQuery({ minWidth: 640 });

  return (
    <main className="w-dvw h-dvh flex flex-col  items-center justify-center bg-bg">
      <section className="bg-white mx-3 rounded-xl sm:max-w-[60%]">
        <div className="flex flex-col sm:flex-row sm:justify-center sm:items-center ">
          <img
            src={isDesktop ? perfumeDesktop : perfumeMobile}
            alt="perfume image"
            className="rounded-t-xl sm:rounded-l-xl sm:rounded-t-none sm:max-h-135"
          />
          <div className="p-8 flex flex-col gap-5 sm:max-w-90">
            <h3 className="text-meucinza tracking-[0.35rem] text-xs">
              PERFUME
            </h3>
            <div className="flex flex-col gap-5">
              <h1 className="font-fraunces font-bold text-3xl text-meublack">
                Lab 8 Effervescent Eau De Parfum
              </h1>
              <p className="text-meucinza">
                A citric, floral and effervescent, composed with high-quality
                ingredients and unique style, by the house of Lab 8.
              </p>
            </div>

            <div className="text-meugreen-500 font-fraunces text-3xl font-bold flex gap-6 items-center">
              $149.99{" "}
              <span className="text-meucinza text-sm font-normal line-through font-montserrat">
                $169.99
              </span>
            </div>

            <button className="bg-meugreen-500 flex items-center justify-center gap-3 text-white font-bold py-4 rounded-xl transition ease-in-out hover:bg-meugreen-700 hover:cursor-pointer">
              <img src={cartIcon} alt="cartIcon" />
              Add to Cart
            </button>
          </div>
        </div>
      </section>
    </main>
  );
};
