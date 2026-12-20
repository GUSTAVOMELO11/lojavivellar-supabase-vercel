import "./GrinderGiftOffer.css";

export function GrinderGiftOffer() {
  return (
    <label className="grinder-gift">
      <span className="grinder-gift__badge">Oferta de Natal da Vivellar</span>
      <input type="radio" checked readOnly />
      <span className="grinder-gift__copy">
        <strong>Compre o moedor e leve</strong>{" "}
        uma faca de churrasco <strong>de brinde</strong>
      </span>
      <img
        src="/product-landings/moedor/faca-churrasco.webp"
        width="384"
        height="128"
        alt=""
        decoding="async"
      />
    </label>
  );
}
