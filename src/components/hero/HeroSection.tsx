import HeroBackground from "./HeroBackground";
import HeroHeading from "./HeroHeading";
import HeroButtons from "./HeroButtons";

export default function HeroSection() {
  return (
    <section
      className="pt-xl pb-xl _homeHero_m4xpb_1 module-comp"
      id="section-home-hero"
    >
      <HeroBackground />
      <p className="_eyebrow_m4xpb_37">
        Supercomputers for training and inference
      </p>
      <HeroHeading />
      <HeroButtons />
    </section>
  );
}
