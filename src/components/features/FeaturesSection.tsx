import FeaturesAccordion from "./FeaturesAccordion";
import FeaturesIllustration from "./FeaturesIllustration";

export default function FeaturesSection() {
  return (
    <section className="pt-xl pb-xl module-comp">
      <div className="container">
        <div className="stack--md">

          {/* Section heading — spans left 7 columns */}
          <div className="dark-mode titleBlock">
            <div className="grid-x grid-margin-x">
              <div className="cell small-12 medium-7">
                <div>
                  <h2 className="h2">Built for AI. Ready for superintelligence.</h2>
                  <div className="content noContent" />
                </div>
              </div>
            </div>
          </div>

          {/* Two-column grid: accordion left, illustration right */}
          <div className="grid-x grid-margin-x">

            {/* Accordion */}
            <div className="cell small-12 medium-7">
              <FeaturesAccordion />
            </div>

            {/* Illustration */}
            <div className="cell small-12 medium-5">
              <div className="_animationContainer_1wr90_9">
                <FeaturesIllustration />
              </div>
            </div>

          </div>
        </div>
      </div>
      <div className="sectionBorder" />
    </section>
  );
}
