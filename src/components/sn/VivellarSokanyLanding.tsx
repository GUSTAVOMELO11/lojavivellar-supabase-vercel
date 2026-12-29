import { preinit } from "react-dom";
import sectionStyles from "./vivellar-sokany-landing.css?url&no-inline";

const ASSETS = "/product-landings/moedor-sokany-1500w";

function SokanyArt({ name, alt }: { name: string; alt: string }) {
  return (
    <img
      src={`${ASSETS}/${name}-720.webp`}
      srcSet={[480, 720, 1024]
        .map((width) => `${ASSETS}/${name}-${width}.webp ${width}w`)
        .join(", ")}
      sizes="auto, (min-width: 1024px) min(49vw, 624px), (min-width: 641px) min(100vw - 32px, 720px), calc(100vw - 16px)"
      alt={alt}
      width={1024}
      height={1024}
      loading="lazy"
      decoding="async"
    />
  );
}

export function VivellarSokanyLanding() {
  preinit(sectionStyles, { as: "style", precedence: "storefront-description" });
  return (
    <article
      className="sokany-desc"
      data-editorial-section=""
      lang="pt-BR"
      aria-labelledby="sokany-headline"
    >
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
        <defs>
          <symbol id="sokany-i-grinder" viewBox="0 0 72 48">
            <path d="M18 4h29l-5 6H23zM28 10v11m8-11v5M21 22h13v10H21M15 21h6v12h-6a3 6 0 0 1 0-12Z" />
            <ellipse cx="15" cy="27" rx="3" ry="6" />
            <path d="M34 32v-9q0-6 6-6h11q6 0 7 8l2 15H29v-3l5-5ZM29 37h30M33 40v3m22-3v3M8 44h56" />
            <path d="M38 18c8 8 1 15-2 19M48 25h5a1.8 1.8 0 0 1 0 3.6h-5a1.8 1.8 0 0 1 0-3.6ZM15 25v.2m0 3v.2" />
            <path d="M59 5v8m-4-4h8M66 15v4m-2-2h4M6 12v4m-2-2h4" />
          </symbol>
          <symbol id="sokany-i-bolt" viewBox="0 0 24 24">
            <path
              d="M14 1.8 4.6 13.3h6.2l-1 8.9 9.6-12h-6.3L14 1.8Z"
              fill="currentColor"
              fillOpacity=".17"
            />
            <path d="M3 8h2m-1-5 2.5 2M19 16h2m-3.5 3 2.5 2" />
          </symbol>
          <symbol id="sokany-i-shield" viewBox="0 0 24 24">
            <path d="M12 2c-2 2-5 3-8 3.5V12c0 5 4 8 8 10 4-2 8-5 8-10V5.5C17 5 14 4 12 2Z" />
            <path d="m8.5 12 2.3 2.4 4.9-5" />
          </symbol>
          <symbol id="sokany-i-rotate" viewBox="0 0 24 24">
            <path d="M3 4v5h5m-5 0a9.3 9.3 0 0 1 18 1M21 20v-5h-5m5 0a9.3 9.3 0 0 1-18-1" />
            <path d="m11 10-2 2 2 2m4-4-2 2 2 2" />
          </symbol>
          <symbol id="sokany-i-plug" viewBox="0 0 24 24">
            <path d="M7 2v5m6-5v5M4 10h12v2a6 6 0 0 1-12 0ZM4 7h12a1.5 1.5 0 1 1 0 3H4a1.5 1.5 0 0 1 0-3Z" />
            <path d="M10 18c0 5 10 5 10 0v-5m-13-1q0 2 2 2.8" />
          </symbol>
          <symbol id="sokany-i-gear" viewBox="0 0 24 24">
            <path d="M10 2h4l.6 2.5 2 .8L19 4l2 2.5L20 9l.6 1.2 2 .5v3l-2 .5L20 16l1 2-2.5 2.4-2-1.2-2 .8-.5 2h-4l-.5-2-2-.8-2 1.2L3 18l1-2-.6-1.8-2-.5v-3l2-.5L4 9 3 6.5 5 4l2.4 1.3 2-.8Z" />
            <circle cx="12" cy="12" r="3.75" fill="currentColor" fillOpacity=".15" />
          </symbol>
          <symbol id="sokany-i-blade" viewBox="0 0 24 24">
            <g transform="rotate(35 12 12)">
              <path
                d="M9 9V4l5-2v7h6l2 5h-7v6l-6 2v-7H4l-2-6Z"
                fill="currentColor"
                fillOpacity=".14"
              />
              <rect x="10.5" y="10.5" width="3" height="3" rx=".4" />
            </g>
          </symbol>
          <symbol id="sokany-i-disc" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="10" />
            <circle cx="12" cy="12" r="2.25" />
            <path
              d="M12 6h.01M18 12h.01M12 18h.01M6 12h.01M7.8 7.8h.01M16.2 7.8h.01M7.8 16.2h.01M16.2 16.2h.01"
              strokeWidth="2.4"
            />
          </symbol>
          <symbol id="sokany-i-assembly" viewBox="0 0 24 24">
            <path d="m2 7 10-5 10 5-10 5-10-5Z" fill="currentColor" fillOpacity=".16" />
            <path d="m2 12 10 5 10-5M2 17l10 5 10-5M8 7l4-2" />
          </symbol>
          <symbol id="sokany-i-drop" viewBox="0 0 24 24">
            <path d="M9 3S2 11 2 15a7 7 0 0 0 14 0C16 11 9 3 9 3Z" />
            <path d="M5.5 15a3.5 3.5 0 0 0 3.5 3.5M18 2q.5 4 4 4-3.5.5-4 4-.5-3.5-4-4 3.5 0 4-4Zm2 11v4m-2-2h4" />
          </symbol>
          <symbol id="sokany-i-chef" viewBox="0 0 24 24">
            <path d="M6 14a4.5 4.5 0 1 1 1-9 5.6 5.6 0 0 1 10 0 4.5 4.5 0 1 1 1 9v6q-6 2-12 0Z" />
            <path d="M6 17q6 1.5 12 0m-8-3-1-3m5 3 1-3M7 5a4 4 0 0 1 1.8.8M17 5l-1 .5" />
          </symbol>
          <symbol id="sokany-i-sausage" viewBox="0 0 24 24">
            <path
              d="M5 9a3.4 3.4 0 0 1 6.6-1q.6 3.7 4.5 4.5a3.4 3.4 0 0 1-1 6.7Q6 18 5 9Z"
              fill="currentColor"
              fillOpacity=".13"
            />
            <path d="M8 5 5 2h5ZM19 16l3-2v5Zm-11-6 3-1m-1 5 2-2m2 4 1-3" />
          </symbol>
          <symbol id="sokany-i-leaf" viewBox="0 0 24 24">
            <path d="M6 18C0 8 11 5 21 3c0 10-4 20-15 15ZM3 22 16 9M9 16v-5M12 13h4" />
          </symbol>
          <symbol id="sokany-i-clock" viewBox="0 0 24 24">
            <circle cx="12" cy="13.5" r="8.5" />
            <path d="M9 2h6m-3 0v3m6 2 2-2M12 8.5v5l3 2" />
          </symbol>
          <symbol id="sokany-i-sparkle" viewBox="0 0 24 24">
            <path d="M9 4q1 8 8 9-7 1-8 9-1-8-7-9 6-1 7-9Z" fill="currentColor" fillOpacity=".15" />
            <path d="M18 2q0 4 4 4-4 0-4 4 0-4-4-4 4 0 4-4Zm1 14v5m-2.5-2.5h5" />
          </symbol>
          <symbol id="sokany-i-box" viewBox="0 0 24 24">
            <path d="m3 7 9-4 9 4v11l-9 4-9-4V7Zm0 0 9 4 9-4M12 11v11M7.5 5l9 4v4" />
          </symbol>
          <symbol id="sokany-i-check" viewBox="0 0 24 24">
            <path d="m5 12 4.5 4.5L20 7" />
          </symbol>
          <symbol id="sokany-i-x" viewBox="0 0 24 24">
            <path d="M6.5 6.5 17.5 17.5m0-11-11 11" />
          </symbol>
          <symbol id="sokany-i-steel" viewBox="0 0 24 24">
            <path d="M3 5h10M3 5v14h16v-8M3 19l9-9m-3 9 4-4" />
            <path
              d="M18 1q.7 5 5 5-4.3.5-5 5-.5-4.5-5-5 4.5 0 5-5Z"
              fill="currentColor"
              fillOpacity=".23"
            />
          </symbol>
          <symbol id="sokany-i-steady" viewBox="0 0 24 24">
            <path d="M2 21h20M5 16l2-7h10l2 7H5ZM8 16v2m8-2v2M12 2v4m-2-2 2 2 2-2M4 3v3m16-3v3" />
          </symbol>
          <symbol id="sokany-i-steps" viewBox="0 0 24 24">
            <path d="M11 5h10M11 12h10M11 19h10M2 5l2 2 4-4M2 12l2 2 4-4M2 19l2 2 4-4" />
          </symbol>
          <symbol id="sokany-i-control" viewBox="0 0 24 24">
            <path d="M2 5h3m5 0h12M2 12h12m5 0h3M2 19h5m5 0h10" />
            <circle cx="7.5" cy="5" r="2.5" />
            <circle cx="16.5" cy="12" r="2.5" />
            <circle cx="9.5" cy="19" r="2.5" />
          </symbol>
        </defs>
      </svg>

      <header className="sokany-hero">
        <div className="sokany-emblem" aria-hidden="true">
          <svg aria-hidden="true" focusable="false" className="sokany-ic">
            <use href="#sokany-i-grinder" />
          </svg>
        </div>
        <h2 id="sokany-headline" className="sokany-title">
          Prepare carnes frescas, peixes e receitas caseiras com mais praticidade e controle dos
          ingredientes na sua cozinha.
        </h2>

        <p className="sokany-lead">
          Escolha o corte e os temperos, sem depender da carne moída pronta. Com o{" "}
          <strong>Moedor Elétrico SOKANY 1500W em aço inox</strong>, prepare carnes, peixes e
          receitas caseiras em casa, com mais praticidade.
        </p>

        <figure className="sokany-media sokany-media--hero">
          <SokanyArt
            name="01-diferentes-ingredientes-v2"
            alt="Moedor Elétrico SOKANY em Aço Inox — Para diferentes ingredientes: Carne, Peixe e Preparações caseiras"
          />
        </figure>

        <ul className="sokany-trust">
          <li>
            <span className="sokany-trust__ic">
              <svg aria-hidden="true" focusable="false" className="sokany-ic">
                <use href="#sokany-i-bolt" />
              </svg>
            </span>
            <strong>1500 W</strong>
            <small>Alta potência</small>
          </li>
          <li>
            <span className="sokany-trust__ic">
              <svg aria-hidden="true" focusable="false" className="sokany-ic">
                <use href="#sokany-i-steel" />
              </svg>
            </span>
            <strong>Aço Inox</strong>
            <small>Resistente</small>
          </li>
          <li>
            <span className="sokany-trust__ic">
              <svg aria-hidden="true" focusable="false" className="sokany-ic">
                <use href="#sokany-i-rotate" />
              </svg>
            </span>
            <strong>Reverso</strong>
            <small>Auxilia na moagem</small>
          </li>
          <li>
            <span className="sokany-trust__ic">
              <svg aria-hidden="true" focusable="false" className="sokany-ic">
                <use href="#sokany-i-plug" />
              </svg>
            </span>
            <strong>110V / 220V</strong>
            <small>Escolha a sua</small>
          </li>
        </ul>
      </header>

      <section className="sokany-block">
        <div className="sokany-block__head">
          <span className="sokany-badge">
            <svg aria-hidden="true" focusable="false" className="sokany-ic">
              <use href="#sokany-i-bolt" />
            </svg>
          </span>
          <span className="sokany-eyebrow">Potência e controle</span>
        </div>
        <h2>Alta potência de 1500 W para facilitar o preparo</h2>
        <p>
          O <strong>motor de 1500 W</strong> ajuda a agilizar a moagem. O comando lateral{" "}
          <strong>ON / OFF / R (Reverso)</strong> auxilia a liberar ingredientes que possam prender
          durante o uso, seguindo as instruções do fabricante.
        </p>
        <ul className="sokany-chips">
          <li>
            <svg aria-hidden="true" focusable="false" className="sokany-ic">
              <use href="#sokany-i-gear" />
            </svg>
            Alto torque
          </li>
          <li>
            <svg aria-hidden="true" focusable="false" className="sokany-ic">
              <use href="#sokany-i-clock" />
            </svg>
            Moagem prática
          </li>
          <li>
            <svg aria-hidden="true" focusable="false" className="sokany-ic">
              <use href="#sokany-i-rotate" />
            </svg>
            Função Reverso
          </li>
        </ul>
        <figure className="sokany-media">
          <SokanyArt
            name="03-alta-potencia-1500w"
            alt="Motor interno estável de alto torque com alta potência de 1500 W"
          />
        </figure>
      </section>

      <section className="sokany-block">
        <div className="sokany-block__head">
          <span className="sokany-badge">
            <svg aria-hidden="true" focusable="false" className="sokany-ic">
              <use href="#sokany-i-sparkle" />
            </svg>
          </span>
          <span className="sokany-eyebrow">Design moderno</span>
        </div>
        <h2>Acabamento em aço inox que deixa sua bancada mais bonita</h2>
        <p>
          Com acabamento em <strong>aço inoxidável</strong>, base firme e comando lateral, o SOKANY
          combina um visual elegante com praticidade para a sua cozinha.
        </p>
        <ul className="sokany-chips">
          <li>
            <svg aria-hidden="true" focusable="false" className="sokany-ic">
              <use href="#sokany-i-steel" />
            </svg>
            Inox escovado
          </li>
          <li>
            <svg aria-hidden="true" focusable="false" className="sokany-ic">
              <use href="#sokany-i-steady" />
            </svg>
            Base firme
          </li>
          <li>
            <svg aria-hidden="true" focusable="false" className="sokany-ic">
              <use href="#sokany-i-sparkle" />
            </svg>
            Visual elegante
          </li>
        </ul>
        <figure className="sokany-media">
          <SokanyArt
            name="02-detalhes-aco-inox-v2"
            alt="Moedor SOKANY com detalhes em aço inoxidável de alta qualidade e design moderno"
          />
        </figure>
      </section>

      <section className="sokany-block">
        <div className="sokany-block__head">
          <span className="sokany-badge">
            <svg aria-hidden="true" focusable="false" className="sokany-ic">
              <use href="#sokany-i-blade" />
            </svg>
          </span>
          <span className="sokany-eyebrow">Corte preciso</span>
        </div>
        <h2>Lâmina em aço inoxidável para preparar suas receitas</h2>
        <p>
          O conjunto de corte em <strong>aço inoxidável</strong> ajuda a preparar carnes moídas para
          hambúrgueres, molhos e outras receitas caseiras.
        </p>
        <ul className="sokany-chips">
          <li>
            <svg aria-hidden="true" focusable="false" className="sokany-ic">
              <use href="#sokany-i-disc" />
            </svg>
            3 discos de moagem
          </li>
          <li>
            <svg aria-hidden="true" focusable="false" className="sokany-ic">
              <use href="#sokany-i-blade" />
            </svg>
            Fio afiado
          </li>
          <li>
            <svg aria-hidden="true" focusable="false" className="sokany-ic">
              <use href="#sokany-i-shield" />
            </svg>
            Conjunto em inox
          </li>
        </ul>
        <figure className="sokany-media">
          <SokanyArt name="05-aco-inoxidavel" alt="Cabeçote e disco em aço inoxidável" />
        </figure>
      </section>

      <section className="sokany-block">
        <div className="sokany-block__head">
          <span className="sokany-badge">
            <svg aria-hidden="true" focusable="false" className="sokany-ic">
              <use href="#sokany-i-assembly" />
            </svg>
          </span>
          <span className="sokany-eyebrow">Montagem lógica</span>
        </div>
        <h2>Montagem prática e peças removíveis para limpeza</h2>
        <p>
          O conjunto de peças com <strong>encaixe intuitivo</strong> inclui parafuso, lâmina, disco
          e anel de fixação. Desligue o aparelho e retire da tomada antes de desmontar para
          higienizar, conforme o manual.
        </p>
        <ul className="sokany-chips">
          <li>
            <svg aria-hidden="true" focusable="false" className="sokany-ic">
              <use href="#sokany-i-assembly" />
            </svg>
            Encaixe intuitivo
          </li>
          <li>
            <svg aria-hidden="true" focusable="false" className="sokany-ic">
              <use href="#sokany-i-steady" />
            </svg>
            Base firme
          </li>
          <li>
            <svg aria-hidden="true" focusable="false" className="sokany-ic">
              <use href="#sokany-i-drop" />
            </svg>
            Fácil de lavar
          </li>
        </ul>
        <figure className="sokany-media">
          <SokanyArt
            name="04-montagem-logica"
            alt="Montagem lógica das peças em aço: anel de fixação, disco, faca e parafuso"
          />
        </figure>
      </section>

      <section className="sokany-block">
        <div className="sokany-block__head">
          <span className="sokany-badge">
            <svg aria-hidden="true" focusable="false" className="sokany-ic">
              <use href="#sokany-i-chef" />
            </svg>
          </span>
          <span className="sokany-eyebrow">Receitas artesanais</span>
        </div>
        <h2>Crie linguiças artesanais e receitas caseiras do seu jeito</h2>
        <p>
          Imagine servir no churrasco linguiças frescas temperadas por você. Com o{" "}
          <strong>acessório para enchidos</strong>, é possível preparar receitas artesanais e
          escolher seus próprios ingredientes.
        </p>
        <ul className="sokany-chips">
          <li>
            <svg aria-hidden="true" focusable="false" className="sokany-ic">
              <use href="#sokany-i-sausage" />
            </svg>
            Linguiças caseiras
          </li>
          <li>
            <svg aria-hidden="true" focusable="false" className="sokany-ic">
              <use href="#sokany-i-leaf" />
            </svg>
            Temperos à escolha
          </li>
          <li>
            <svg aria-hidden="true" focusable="false" className="sokany-ic">
              <use href="#sokany-i-control" />
            </svg>
            Do seu jeito
          </li>
        </ul>
        <figure className="sokany-media">
          <SokanyArt
            name="07-acessorio-enchidos"
            alt="Moedor SOKANY com acessório para enchidos preparando linguiça caseira artesanal"
          />
        </figure>
      </section>

      <section className="sokany-block">
        <div className="sokany-block__head">
          <span className="sokany-badge">
            <svg aria-hidden="true" focusable="false" className="sokany-ic">
              <use href="#sokany-i-steps" />
            </svg>
          </span>
          <span className="sokany-eyebrow">Uso prático</span>
        </div>
        <h2>Praticidade real no dia a dia em apenas 3 passos</h2>

        <ol className="sokany-steps">
          <li>
            <span className="sokany-steps__num">1</span>
            <div>
              <strong>Montar</strong>
              <small>Encaixe o disco ou acessório desejado</small>
            </div>
          </li>
          <li>
            <span className="sokany-steps__num">2</span>
            <div>
              <strong>Preparar</strong>
              <small>Coloque seus ingredientes frescos</small>
            </div>
          </li>
          <li>
            <span className="sokany-steps__num">3</span>
            <div>
              <strong>Cozinhar</strong>
              <small>Prepare suas receitas favoritas</small>
            </div>
          </li>
        </ol>

        <figure className="sokany-media">
          <SokanyArt
            name="06-uso-pratico-sokany"
            alt="Uso prático no dia a dia em 3 passos: Montar, Preparar e Cozinhar"
          />
        </figure>
      </section>

      <section className="sokany-section">
        <h2 className="sokany-section__title">Por que moer em casa faz tanta diferença?</h2>
        <div className="sokany-compare">
          <div className="sokany-compare__col sokany-compare__col--bad">
            <h3>Carne moída pronta</h3>
            <ul>
              <li>
                <svg aria-hidden="true" focusable="false" className="sokany-ic">
                  <use href="#sokany-i-x" />
                </svg>
                Menos controle sobre o corte escolhido
              </li>
              <li>
                <svg aria-hidden="true" focusable="false" className="sokany-ic">
                  <use href="#sokany-i-x" />
                </svg>
                Você depende da moagem disponível
              </li>
              <li>
                <svg aria-hidden="true" focusable="false" className="sokany-ic">
                  <use href="#sokany-i-x" />
                </svg>
                A textura depende das opções do mercado
              </li>
            </ul>
          </div>
          <div className="sokany-compare__col sokany-compare__col--good">
            <h3>Com o Moedor SOKANY</h3>
            <ul>
              <li>
                <svg aria-hidden="true" focusable="false" className="sokany-ic">
                  <use href="#sokany-i-check" />
                </svg>
                Escolha o corte e os temperos
              </li>
              <li>
                <svg aria-hidden="true" focusable="false" className="sokany-ic">
                  <use href="#sokany-i-check" />
                </svg>
                Moa na hora do preparo
              </li>
              <li>
                <svg aria-hidden="true" focusable="false" className="sokany-ic">
                  <use href="#sokany-i-check" />
                </svg>
                3 espessuras + linguiças caseiras
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="sokany-section">
        <h2 className="sokany-section__title">Principais benefícios</h2>
        <div className="sokany-benefits">
          <div className="sokany-benefit">
            <span className="sokany-benefit__ic">
              <svg aria-hidden="true" focusable="false" className="sokany-ic">
                <use href="#sokany-i-bolt" />
              </svg>
            </span>
            <div>
              <strong>1500 W de potência</strong>
              <small>Moagem rápida e uniforme</small>
            </div>
          </div>
          <div className="sokany-benefit">
            <span className="sokany-benefit__ic">
              <svg aria-hidden="true" focusable="false" className="sokany-ic">
                <use href="#sokany-i-rotate" />
              </svg>
            </span>
            <div>
              <strong>Função Reverso</strong>
              <small>Auxilia a liberar ingredientes</small>
            </div>
          </div>
          <div className="sokany-benefit">
            <span className="sokany-benefit__ic">
              <svg aria-hidden="true" focusable="false" className="sokany-ic">
                <use href="#sokany-i-control" />
              </svg>
            </span>
            <div>
              <strong>Mais controle</strong>
              <small>Escolha os ingredientes</small>
            </div>
          </div>
          <div className="sokany-benefit">
            <span className="sokany-benefit__ic">
              <svg aria-hidden="true" focusable="false" className="sokany-ic">
                <use href="#sokany-i-blade" />
              </svg>
            </span>
            <div>
              <strong>Lâmina inox</strong>
              <small>Conjunto de corte em inox</small>
            </div>
          </div>
          <div className="sokany-benefit">
            <span className="sokany-benefit__ic">
              <svg aria-hidden="true" focusable="false" className="sokany-ic">
                <use href="#sokany-i-drop" />
              </svg>
            </span>
            <div>
              <strong>Fácil limpeza</strong>
              <small>Peças removíveis</small>
            </div>
          </div>
          <div className="sokany-benefit">
            <span className="sokany-benefit__ic">
              <svg aria-hidden="true" focusable="false" className="sokany-ic">
                <use href="#sokany-i-chef" />
              </svg>
            </span>
            <div>
              <strong>Multifuncional</strong>
              <small>Carnes, peixes e linguiças</small>
            </div>
          </div>
        </div>
      </section>

      <section className="sokany-section">
        <h2 className="sokany-section__title">Especificações técnicas</h2>
        <dl className="sokany-specs">
          <div>
            <dt>
              <svg aria-hidden="true" focusable="false" className="sokany-ic">
                <use href="#sokany-i-sparkle" />
              </svg>
              Marca
            </dt>
            <dd>SOKANY</dd>
          </div>
          <div>
            <dt>
              <svg aria-hidden="true" focusable="false" className="sokany-ic">
                <use href="#sokany-i-bolt" />
              </svg>
              Potência
            </dt>
            <dd>1500 W</dd>
          </div>
          <div>
            <dt>
              <svg aria-hidden="true" focusable="false" className="sokany-ic">
                <use href="#sokany-i-plug" />
              </svg>
              Voltagem
            </dt>
            <dd>110V ou 220V</dd>
          </div>
          <div>
            <dt>
              <svg aria-hidden="true" focusable="false" className="sokany-ic">
                <use href="#sokany-i-rotate" />
              </svg>
              Comandos
            </dt>
            <dd>ON / OFF / R (Reverso)</dd>
          </div>
          <div>
            <dt>
              <svg aria-hidden="true" focusable="false" className="sokany-ic">
                <use href="#sokany-i-steel" />
              </svg>
              Material
            </dt>
            <dd>Aço inoxidável</dd>
          </div>
        </dl>
      </section>

      <section className="sokany-section sokany-section--soft">
        <h2 className="sokany-section__title">
          <svg aria-hidden="true" focusable="false" className="sokany-ic sokany-ic--title">
            <use href="#sokany-i-box" />
          </svg>
          Itens apresentados com o produto
        </h2>
        <ul className="sokany-box-list">
          <li>
            <svg aria-hidden="true" focusable="false" className="sokany-ic">
              <use href="#sokany-i-check" />
            </svg>
            1x Moedor de Carne Elétrico SOKANY 1500W
          </li>
          <li>
            <svg aria-hidden="true" focusable="false" className="sokany-ic">
              <use href="#sokany-i-check" />
            </svg>
            3x Discos de moagem em aço inox
          </li>
          <li>
            <svg aria-hidden="true" focusable="false" className="sokany-ic">
              <use href="#sokany-i-check" />
            </svg>
            1x Lâmina + parafuso + anel de fixação
          </li>
          <li>
            <svg aria-hidden="true" focusable="false" className="sokany-ic">
              <use href="#sokany-i-check" />
            </svg>
            Acessório para enchidos
          </li>
          <li>
            <svg aria-hidden="true" focusable="false" className="sokany-ic">
              <use href="#sokany-i-check" />
            </svg>
            1x Pilão empurrador de alimentos
          </li>
        </ul>
      </section>

      <section className="sokany-section">
        <h2 className="sokany-section__title">Dúvidas frequentes</h2>

        <div className="sokany-faq">
          <span className="sokany-faq__ic">
            <svg aria-hidden="true" focusable="false" className="sokany-ic">
              <use href="#sokany-i-drop" />
            </svg>
          </span>
          <div>
            <h3>É difícil de montar e limpar?</h3>
            <p>
              As peças podem ser removidas para a limpeza. Desligue da tomada, siga o manual e nunca
              mergulhe a unidade do motor em água.
            </p>
          </div>
        </div>

        <div className="sokany-faq">
          <span className="sokany-faq__ic">
            <svg aria-hidden="true" focusable="false" className="sokany-ic">
              <use href="#sokany-i-rotate" />
            </svg>
          </span>
          <div>
            <h3>O que fazer se um ingrediente prender?</h3>
            <p>
              A função <strong>R (Reverso)</strong> auxilia a liberar ingredientes presos. Siga o
              manual e respeite os limites de uso do aparelho.
            </p>
          </div>
        </div>

        <div className="sokany-faq">
          <span className="sokany-faq__ic">
            <svg aria-hidden="true" focusable="false" className="sokany-ic">
              <use href="#sokany-i-plug" />
            </svg>
          </span>
          <div>
            <h3>Funciona em 110V ou 220V?</h3>
            <p>
              Disponível nas duas versões. Basta selecionar a voltagem da sua casa nas opções acima
              antes de finalizar o pedido.
            </p>
          </div>
        </div>
      </section>

      <footer className="sokany-closing">
        <span className="sokany-closing__ic">
          <svg aria-hidden="true" focusable="false" className="sokany-ic">
            <use href="#sokany-i-chef" />
          </svg>
        </span>
        <p className="sokany-closing__title">
          Transforme o sabor das suas receitas a partir de hoje.
        </p>
        <p>
          Selecione a voltagem desejada acima e garanta agora o seu{" "}
          <strong>Moedor Elétrico SOKANY 1500W em Aço Inox</strong>!
        </p>
      </footer>
    </article>
  );
}
