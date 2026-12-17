import Carousel from "react-bootstrap/Carousel";
import "./OfferSlider.css";

export default function OfferSlider() {
  return (
    <section className="sh-offers" aria-label="Offers">
      <Carousel interval={5000} pause="hover" touch>
        {/* Slide 1: 20% off poster */}
        <Carousel.Item>
          <div className="sh-slide sh-slide-sale">
            <div className="sh-slide-text">
              <span className="sh-tag">Winter drop · Selected pairs</span>
              <h2 className="sh-sale-big">
                20<span>%</span>
              </h2>
              <p className="sh-sale-off">OFF</p>
              <p className="sh-slide-sub">Fresh pairs. Lower prices. Only while stocks last.</p>
            </div>
            <div className="sh-slide-photo">
              <img src="/offer-sale.jpg" alt="" />
            </div>
            <span className="sh-sticker" aria-hidden="true">Limited<br />time</span>
            <p className="sh-strip" aria-hidden="true">
              SALE · SALE · SALE · SALE · SALE · SALE · SALE · SALE · SALE · SALE · SALE · SALE
            </p>
          </div>
        </Carousel.Item>

        {/* Slide 2: sell your old shoes */}
        <Carousel.Item>
          <div className="sh-slide sh-slide-sell">
            <div className="sh-slide-text">
              <span className="sh-tag">Coming soon</span>
              <h2 className="sh-sell-title">
                Sell your<br /><em>old</em> shoes
              </h2>
              <p className="sh-slide-sub">Give your pairs a second run. Someone out there wants them.</p>
              <ol className="sh-steps">
                <li><b>1</b> Snap</li>
                <li><b>2</b> List</li>
                <li><b>3</b> Cash in</li>
              </ol>
            </div>
            <div className="sh-slide-photo">
              <img src="/offer-sell.jpg" alt="" />
            </div>
          </div>
        </Carousel.Item>
      </Carousel>
    </section>
  );
}
