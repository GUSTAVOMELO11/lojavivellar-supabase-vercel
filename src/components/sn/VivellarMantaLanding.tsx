import { preinit } from "react-dom";
import sectionStyles from "./vivellar-manta-landing.css?url&no-inline";

const AVIF_ASSETS = "/assets/product-pages/manta-v1";
const ASSETS = "/product-landings/manta-sofa/protetora";

// Explicit widths also work for hidden fabric tabs and offscreen frames,
// where sizes="auto" may re-request a larger image once the layout box disappears.
const COMPARISON_SIZES =
  "(min-width: 1280px) 624px, (min-width: 1024px) calc(54.55vw - 74px), (min-width: 853px) calc(60vw - 19px), calc(100vw - 32px)";
const PHOTO_SIZES =
  "(min-width: 1280px) 557px, (min-width: 1024px) calc(48.66vw - 66px), (min-width: 853px) calc(49.06vw - 15px), calc(89.2vw - 28px)";

// Keep the frame painted once loaded, including cached images ready before hydration.
function markLoaded(image: HTMLImageElement | null) {
  if (image?.complete) image.dataset["loaded"] = "";
}

function MantaPhoto({ name, alt, thumb = false }: { name: string; alt: string; thumb?: boolean }) {
  const path = ASSETS + "/" + name;
  const square = name === "03-dupla-face" || name === "07-patinha";
  if (thumb) {
    return (
      <img
        src={path + "-160.webp"}
        width={160}
        height={square ? 160 : 107}
        alt={alt}
        loading="lazy"
        decoding="async"
        fetchPriority="low"
      />
    );
  }
  const comparison = name === "01-antes-e-depois";
  const widths = comparison
    ? [480, 640, 720, 800, 960, 1080, 1200]
    : [480, 640, 720, 960, 1080, 1200];
  const sizes = comparison ? COMPARISON_SIZES : PHOTO_SIZES;
  return (
    <picture>
      <source
        type="image/avif"
        srcSet={widths.map((w) => `${AVIF_ASSETS}/${name}-${w}.avif ${w}w`).join(", ")}
        sizes={sizes}
      />
      <img
        src={path + "-720.webp"}
        srcSet={[480, 720, 1200].map((w) => `${path}-${w}.webp ${w}w`).join(", ")}
        sizes={sizes}
        width={720}
        height={square ? 720 : 480}
        alt={alt}
        loading="lazy"
        decoding="async"
        fetchPriority="low"
        ref={markLoaded}
        onLoad={(event) => markLoaded(event.currentTarget)}
      />
    </picture>
  );
}

const fabricViews = [
  {
    name: "04-sofa-cinza",
    alt: "Manta cinza e cru cobrindo os braços, o encosto e o assento de um sofá visto de frente.",
    tab: "No sofá",
    caption: "O desenho em cinza sobre o fundo cru combina com os tons claros da sala.",
  },
  {
    name: "05-toque-macio",
    alt: "Manta cinza com almofadas claras e uma xícara sobre o assento.",
    tab: "Toque",
    caption: "O relevo suave da trama deixa o assento mais aconchegante.",
  },
  {
    name: "06-trama-e-franjas",
    alt: "Detalhe dos fios cinza e cru e das franjas curtas da manta.",
    tab: "Franjas",
    caption: "Os fios cinza e cru se misturam na borda e acompanham o caimento da peça.",
  },
  {
    name: "07-patinha",
    alt: "Patinha de gato apoiada na trama espessa da manta cinza e cru.",
    tab: "Trama",
    caption: "Uma camada grossa entre as patinhas e o tecido do sofá ajuda a reduzir o atrito.",
  },
];
const questions = [
  [
    "O que vem no pedido?",
    "Você recebe uma Manta para Sofá Protetora. As imagens ilustram o uso da peça. As almofadas e os objetos de decoração não acompanham a manta.",
  ],
  [
    "Como colocar a manta sem elásticos?",
    "Centralize a manta no encosto e distribua o tecido pelos braços. Alise o assento, encaixe um pouco de tecido nas dobras e alinhe as franjas na frente.",
  ],
  [
    "A manta resiste às unhas dos pets?",
    "A trama grossa ajuda a proteger o estofado de arranhões leves quando o pet sobe ou se acomoda. Unhas afiadas e o hábito de arranhar podem puxar os fios.",
  ],
  [
    "Ela é impermeável?",
    "A manta ajuda a proteger contra pelos, poeira e atrito. Líquidos podem atravessar a trama. Se algo derramar, retire a manta e seque o estofado logo em seguida.",
  ],
  [
    "Posso usar em sofá de canto ou em L?",
    "Sim. Meça cada módulo separadamente, incluindo a parte mais comprida da chaise. Dependendo do tamanho, você pode precisar de uma manta para cada módulo.",
  ],
];

function FabricGallery() {
  return (
    <section className="kc-detail" id="kc-tecido" aria-labelledby="kc-det-title">
      <div className="kc-dtitle">
        <div className="kc-kicker">A versão cinza</div>
        <h2 id="kc-det-title">
          Conforto que se sente <em>no toque.</em>
        </h2>
      </div>
      <fieldset className="kc-tabs">
        <legend className="kc-reader">Escolha uma foto para ver os detalhes da manta</legend>
        {fabricViews.map(({ name, tab }, index) => (
          <label key={name}>
            <input type="radio" name="kc-foto" value={name} defaultChecked={index === 0} />
            <span>
              <MantaPhoto name={name} alt="" thumb />
            </span>
            {tab}
          </label>
        ))}
      </fieldset>
      {fabricViews.map(({ name, alt, caption }) => (
        <figure key={name} className="kc-view" data-photo={name}>
          <div>
            <MantaPhoto name={name} alt={alt} />
          </div>
          <figcaption>
            <p>{caption}</p>
          </figcaption>
        </figure>
      ))}
    </section>
  );
}

export function VivellarMantaLanding({ showSmallSize = false }: { showSmallSize?: boolean }) {
  preinit(sectionStyles, { as: "style", precedence: "storefront-description" });
  return (
    <article
      lang="pt-BR"
      className="kc-manta vivellar-manta-desc"
      aria-labelledby="vivellar-manta-titulo"
      data-editorial-section=""
    >
      <section className="kc-hero" aria-labelledby="vivellar-manta-titulo">
        <div className="kc-title">
          <span className="kc-leaf">
            <Leaf />
          </span>
          <h2 id="vivellar-manta-titulo">
            Renove seu sofá <em>em minutos.</em>
          </h2>
        </div>
        <figure className="kc-compare">
          <MantaPhoto
            name="01-antes-e-depois"
            alt="O mesmo sofá visto de frente. À esquerda, o estofado bege à mostra. À direita, a manta em cru e marrom com franjas cobrindo o encosto, o assento e o braço."
          />
          <figcaption>
            <span>Antes</span>
            <span>Depois</span>
          </figcaption>
        </figure>
        <div className="kc-intro">
          <p>
            Com a <strong>Manta para Sofá Protetora</strong>, você muda o visual da sala e protege o
            estofado. A trama é grossa, macia e resistente.
          </p>
        </div>
      </section>
      <section id="kc-pets" className="kc-pets" aria-labelledby="kc-pet-title">
        <div className="kc-pair">
          <div className="kc-copy">
            <div className="kc-kicker">Para quem tem pets</div>
            <h2 id="kc-pet-title">
              Seu pet pode <em>subir, sim.</em>
            </h2>
            <p>
              Acabou de aspirar o sofá e já tem pelos de novo? A manta ajuda a reter os pelos e a
              sujeira que vêm nas patinhas.
            </p>
            <p>
              A trama encorpada ajuda a proteger o sofá de arranhões leves. A base antiderrapante dá
              mais firmeza à manta quando seu pet sobe e desce.
            </p>
          </div>
          <figure className="kc-photo">
            <MantaPhoto
              name="02-pets"
              alt="Cachorro dourado e gato descansando no sofá coberto pela manta marrom e cru."
            />
          </figure>
        </div>
        <ul className="kc-benefits" aria-label="Benefícios da manta">
          <li>
            <PawShield />
            <span>Proteção contra arranhões leves</span>
            <span className="kc-short">
              Contra
              <br />
              arranhões
            </span>
          </li>
          <li>
            <Grip />
            <span>Base antiderrapante</span>
            <span className="kc-short">
              Base
              <br />
              antiderrapante
            </span>
          </li>
          <li>
            <Soft />
            <span>Macia e durável</span>
            <span className="kc-short">
              Macia
              <br />e durável
            </span>
          </li>
          <li>
            <Washer />
            <span>Lavável à máquina</span>
            <span className="kc-short">
              Lavável à<br />
              máquina
            </span>
          </li>
        </ul>
      </section>
      <section className="kc-faces" id="kc-faces" aria-labelledby="kc-faces-title">
        <div className="kc-kicker">Dupla face</div>
        <h2 id="kc-faces-title">
          É só virar a manta <em>para mudar a sala.</em>
        </h2>
        <div className="kc-twins">
          <figure>
            <div>
              <MantaPhoto
                name="03-dupla-face"
                alt="Sala com a face clara da manta marrom sobre o sofá."
              />
            </div>
            <figcaption>
              <b>Fundo claro</b>
              <span>O tom cru deixa a sala mais leve.</span>
            </figcaption>
          </figure>
          <figure>
            <div>
              <MantaPhoto
                name="03-dupla-face"
                alt="A mesma sala com a manta virada para o lado marrom e o desenho em cru."
              />
            </div>
            <figcaption>
              <b>Fundo escuro</b>
              <span>O marrom realça o contraste da estampa.</span>
            </figcaption>
          </figure>
        </div>
      </section>
      <FabricGallery />
      <section id="kc-cuidado" className="kc-wash kc-pair" aria-labelledby="kc-wash-title">
        <div className="kc-copy">
          <div className="kc-kicker">Cuidados com a manta</div>
          <h2 id="kc-wash-title">
            Sujou? <em>É só tirar e lavar na máquina.</em>
          </h2>
          <p>
            Migalhas de pipoca depois do filme? Sacuda a manta para soltá-las. Quando precisar
            lavar, retire a peça do sofá e use o ciclo suave.
          </p>
          <p className="kc-note">
            <Washer />
            <span>
              Confira as instruções da etiqueta e a capacidade da sua máquina antes de lavar.
            </span>
          </p>
        </div>
        <figure className="kc-photo">
          <MantaPhoto
            name="08-lavagem"
            alt="Mãos colocando a manta cinza na abertura de uma máquina de lavar."
          />
        </figure>
      </section>
      <section className="kc-guia" id="kc-medidas" aria-labelledby="kc-guia-title">
        <div className="kc-kicker">Guia de medidas</div>
        <h2 id="kc-guia-title">
          Qual tamanho <em>escolher?</em>
        </h2>
        <div className="kc-guia-roteiro">
          <p>
            <b>A</b>
            <span>
              <strong>Largura</strong>
              <br />
              Passe a fita de um lado ao outro do sofá, acompanhando os braços e o assento.
            </span>
          </p>
          <p>
            <b>B</b>
            <span>
              <strong>Profundidade</strong>
              <br />
              Comece atrás do encosto, passe pelo assento e desça até onde quer que a franja caia.
            </span>
          </p>
        </div>
        <div className="kc-guia-tipos">
          <figure>
            <img
              src="/product-landings/manta-sofa/protetora/medir-bracos.svg"
              width="280"
              height="156"
              loading="lazy"
              decoding="async"
              alt="Passe a fita por cima dos dois braços e pelo assento."
            />
            <figcaption>
              Com braços<small>Inclua a parte de fora dos dois braços.</small>
            </figcaption>
          </figure>
          <figure>
            <img
              src="/product-landings/manta-sofa/protetora/medir-sem-bracos.svg"
              width="280"
              height="156"
              loading="lazy"
              decoding="async"
              alt="Passe a fita pelo assento e deixe a manta cair nas laterais."
            />
            <figcaption>
              Sem braços<small>Deixe uma sobra de cada lado.</small>
            </figcaption>
          </figure>
          <figure>
            <img
              src="/product-landings/manta-sofa/protetora/medir-retratil.svg"
              width="280"
              height="156"
              loading="lazy"
              decoding="async"
              alt="A fita acompanha o encosto e toda a extensão do assento aberto."
            />
            <figcaption>
              Retrátil<small>Meça com o assento aberto.</small>
            </figcaption>
          </figure>
          <figure>
            <img
              src="/product-landings/manta-sofa/protetora/medir-chaise.svg"
              width="280"
              height="156"
              loading="lazy"
              decoding="async"
              alt="Meça o módulo maior e a chaise em separado. Na chaise, inclua a parte que avança para a frente."
            />
            <figcaption>
              Com chaise<small>Meça um módulo de cada vez.</small>
            </figcaption>
          </figure>
        </div>
        <div className="kc-guia-oferta">
          <strong>Medida da manta · Profundidade × largura</strong>
          <div className="kc-guia-medidas">
            {showSmallSize && <span>180 × 230 cm</span>}
            <span>180 × 300 cm</span>
          </div>
          <p>
            Se a largura (A) for de 260 cm, a manta de 300 cm deixa 20 cm de sobra de cada lado.
            Confira também se os 180 cm cobrem a profundidade (B).
          </p>
        </div>
      </section>
      <section className="kc-faq" id="kc-faq" aria-labelledby="kc-faq-title">
        <div>
          <div className="kc-kicker">Sobre a manta</div>
          <h2 id="kc-faq-title">
            Dúvidas <em>frequentes</em>
          </h2>
        </div>
        <div className="kc-list">
          {questions.map(([question, answer]) => (
            <details key={question}>
              <summary>
                {question}
                <span aria-hidden="true" />
              </summary>
              <p>{answer}</p>
            </details>
          ))}
        </div>
      </section>
    </article>
  );
}

function Leaf() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      fill="none"
      stroke="#633923"
      strokeWidth="1.9"
      strokeLinejoin="round"
      strokeLinecap="round"
      viewBox="0 0 39 24"
    >
      <g stroke="currentColor" strokeWidth="1.3">
        <path d="M1 22C10 18 21 17 38 1M11 18C5 15 5 11 6 7q7 5 5 11Zm8-4Q14 7 18 2q5 6 1 12ZM26 10q-1-7 4-9 1 5-4 9Zm-4 3q7-2 12 1-6 5-12-1ZM13 18q7-2 12 2-5 4-12-2Z" />
      </g>
    </svg>
  );
}

function PawShield() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      viewBox="0 0 64 64"
      stroke="#603721"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    >
      <path
        fill="#fbecd9"
        d="M32 4C25 9 16 12 7 12c0 26 5 37 25 48 20-11 25-22 25-48-9 0-18-3-25-8Z"
      />
      <path
        fill="#fffdf7"
        stroke="#a3512e"
        strokeWidth="1.25"
        d="M32 9C24 14 16 16 12 16 13 38 17 45 32 54 47 45 51 38 52 16 48 16 40 14 32 9Z"
      />
      <g fill="#edb789" strokeWidth="1.55" stroke="#8a4824">
        <ellipse cx="26.9" cy="23" rx="2.75" ry="4.2" transform="rotate(-16 26.9 23)" />
        <ellipse cx="37.1" cy="23" rx="2.75" ry="4.2" transform="rotate(16 37.1 23)" />
        <ellipse cx="19.9" cy="29" rx="2.6" ry="3.8" transform="rotate(-30 19.9 29)" />
        <ellipse cx="44.1" cy="29" rx="2.6" ry="3.8" transform="rotate(30 44.1 29)" />
        <path d="M32 29.2c-4.1 0-6 4.1-8.1 6.7-3.5 4.6-.3 9.1 4.4 7l3.7-1.1 3.7 1.1c4.7 2.1 7.9-2.4 4.4-7-2.1-2.6-4-6.7-8.1-6.7Z" />
      </g>
    </svg>
  );
}

function Grip() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      viewBox="0 0 64 64"
      stroke="#603721"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    >
      <path d="m5 40 28-13 26 13-26 14Z" fill="#f2c8a4" />
      <path d="M5 40v5l28 14 26-14v-5M33 54v5" />
      <path stroke="#9a4824" d="m6 33 27 13 26-13" />
      <path stroke="#9a4824" d="m6 34 27 13 26-13" strokeWidth="4.1" strokeDasharray=".25 6" />
      <path d="m5 27 27-13 27 13-26 13Z" fill="#fff4e5" />
      <path stroke="#b45e34" strokeWidth="1.45" d="m12 27 20-9 20 9-19 9Z" strokeDasharray="2 3" />
      <path
        d="m15 11 7 3-7 3m-9-3h16m27-3-7 3 7 3m9-3H42M32 3v6m-4-3 4 4 4-4"
        stroke="#aa4c24"
        strokeWidth="2.35"
      />
    </svg>
  );
}

function Soft() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      fill="none"
      stroke="#633923"
      strokeWidth="1.9"
      strokeLinejoin="round"
      strokeLinecap="round"
      viewBox="0 0 64 64"
    >
      <path
        d="m6 48 16-7.5 30.5-.5q6 0 6.2 5c.1 3.3-2.4 5.6-6 5.6H12Q6 51 6 46.1q0-4.7 5.8-4.7h12"
        fill="#f1c9a4"
      />
      <path d="M47 33.4h5.4a4.4 4.4 0 0 1 0 8.8H14a4.4 4.4 0 0 1-.4-8.8h3.2" fill="#fff6ea" />
      <path
        d="M49 37.9h4m-41 8.5h9m5 0h25M12 54v2m4-2v3m4-3v2m4-2v3m4-3v2m4-2v3"
        strokeWidth="1.35"
      />
      <path
        d="M15 37C13 24 18 16 29 11l-1 6 6-8c5-2 11-2 18-3-1 9-4 17-10 22l-8 1 5 2C33 36 26 38 15 37Z"
        fill="#fffbf4"
      />
      <path d="M10 41 45 13m-19 15 1-7m4 4 6-2M20 33l.5-6" stroke="#ac502b" />
      <path
        transform="translate(9 14) scale(0.73)"
        stroke="#ac502b"
        fill="#f7dfbd"
        d="M0-7Q.7-.7 6 0Q.7.7 0 7Q-.7.7-6 0Q-.7-.7 0-7Z"
      />
      <path
        transform="translate(54 24) scale(0.66)"
        stroke="#ac502b"
        fill="#f7dfbd"
        d="M0-7Q.7-.7 6 0Q.7.7 0 7Q-.7.7-6 0Q-.7-.7 0-7Z"
      />
    </svg>
  );
}

function Washer() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      fill="none"
      stroke="#633923"
      strokeWidth="1.9"
      strokeLinejoin="round"
      strokeLinecap="round"
      viewBox="0 0 64 64"
    >
      <rect x="8" y="6" width="43" height="51" rx="4" fill="#fff6ea" />
      <path d="M8 19h43M14 11h12v3H14Zm-1 46v2h5v-2m23 0v2h5v-2" fill="#ecc19c" strokeWidth="1.6" />
      <circle cx="29.5" cy="37" r="14.2" fill="#f1c9a4" />
      <circle cx="29.5" cy="37" r="10.1" fill="#fff9f0" strokeWidth="1.5" />
      <path
        d="M19.5 36q3-3 6.7 0t6.6 0 6.7 0m-18 5q2-1.7 5 0t6 0 5 0M34 13h.3M38 13h.3"
        stroke="#ac502b"
        strokeWidth="1.7"
      />
      <circle cx="44" cy="12.5" r="2.1" stroke="#ac502b" strokeWidth="1.6" />
      <path
        transform="translate(53 26) scale(0.94)"
        stroke="#ac502b"
        fill="#f7dfbd"
        d="M0-7Q.7-.7 6 0Q.7.7 0 7Q-.7.7-6 0Q-.7-.7 0-7Z"
      />
      <path
        transform="translate(57.5 40) scale(0.49)"
        stroke="#ac502b"
        fill="#f7dfbd"
        d="M0-7Q.7-.7 6 0Q.7.7 0 7Q-.7.7-6 0Q-.7-.7 0-7Z"
      />
    </svg>
  );
}
