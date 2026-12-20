import "./GrinderGiftOffer.css";

export function GrinderGiftOffer() {
  return (
    <label className="grinder-gift">
      <img
        className="grinder-gift__ribbon"
        src="/product-landings/moedor/fita-natal.webp"
        width="1130"
        height="110"
        alt="Brinde de Natal"
      />
      <input type="radio" checked readOnly />
      <span className="grinder-gift__copy">
        Na compra do moedor,{" "}
        <strong>ganhe 1 faca de churrasco</strong>{" "}
        <strong className="grinder-gift__free">GRÁTIS</strong>
      </span>
      <img
        className="grinder-gift__knife"
        src="/product-landings/moedor/faca-churrasco.webp"
        width="384"
        height="128"
        alt=""
        decoding="async"
      />
    </label>
  );
}
