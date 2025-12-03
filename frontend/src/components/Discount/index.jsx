import "./style.css";
import bannerDiscount from "../../../src/assets/images/bannerDiscount.svg"

export default function DiscountBanner() {
  return (
    <section className="discount-banner">
      <img src={bannerDiscount} alt="Banner de Desconto" className="banner-img" />
    </section>
  );
}