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
      sizes="auto, (min-width: 1024px) 580px, calc(100vw - 32px)"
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
          <symbol id="sokany-i-bolt" viewBox="0 0 24 24">
            <path d="m13.8 2-9 12h6l-1 8 9.4-12h-6.3l.9-8Z" />
          </symbol>
          <symbol id="sokany-i-shield" viewBox="0 0 24 24">
            <path d="M12 2.5 4 6v6c0 4.8 3 7.1 8 9.5 5-2.4 8-4.7 8-9.5V6l-8-3.5Z" />
            <path d="m8.5 12 2.3 2.4 4.9-5" />
          </symbol>
          <symbol id="sokany-i-rotate" viewBox="0 0 24 24">
            <path d="M20 10a8.2 8.2 0 0 0-14-4L3.5 8.5M3.5 3.5v5h5M4 14a8.2 8.2 0 0 0 14 4l2.5-2.5M20.5 20.5v-5h-5" />
            <path d="M9.5 12h5" />
          </symbol>
          <symbol id="sokany-i-plug" viewBox="0 0 24 24">
            <path d="M9 3v5M15 3v5M7 8h10v5a5 5 0 0 1-10 0V8ZM12 18v3" />
            <path d="M7 11h10M12 21h4" />
          </symbol>
          <symbol id="sokany-i-gear" viewBox="0 0 24 24">
            <path d="m10 2 4 0 .6 3 2 .8 2.6-1.6 2.8 2.8-1.6 2.6.8 2 3 .6v3.6l-3 .6-.8 2 1.6 2.6-2.8 2.8-2.6-1.6-2 .8-.6 3h-4l-.6-3-2-.8-2.6 1.6L2 21l1.6-2.6-.8-2-3-.6v-3.6l3-.6.8-2L2 7l2.8-2.8 2.6 1.6 2-.8L10 2Z" transform="translate(2.5 .5) scale(.79)" />
            <circle cx="12" cy="12" r="3.1" />
          </symbol>
          <symbol id="sokany-i-blade" viewBox="0 0 24 24">
            <path d="M10 3h4l-.7 6 6-1.2 1.7 3.6-6 1.2 2.1 6-3.7 1.8-2.1-6-5.8 2.2L4 13l5.8-2.2L10 3Z" />
            <rect x="10.4" y="10.4" width="3.2" height="3.2" rx=".5" />
          </symbol>
          <symbol id="sokany-i-disc" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="9.5" />
            <circle cx="12" cy="12" r="1.7" />
            <circle cx="12" cy="6.5" r=".95" /><circle cx="17.5" cy="12" r=".95" />
            <circle cx="12" cy="17.5" r=".95" /><circle cx="6.5" cy="12" r=".95" />
            <circle cx="8.2" cy="8.2" r=".8" /><circle cx="15.8" cy="8.2" r=".8" />
            <circle cx="8.2" cy="15.8" r=".8" /><circle cx="15.8" cy="15.8" r=".8" />
          </symbol>
          <symbol id="sokany-i-assembly" viewBox="0 0 24 24">
            <ellipse cx="5" cy="12" rx="2.5" ry="6.5" />
            <path d="M8 12h7m-6-4 4 8m0-8 4 8M18 7h2a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2h-2M18 7v10" />
          </symbol>
          <symbol id="sokany-i-drop" viewBox="0 0 24 24">
            <path d="M9 2.8s6.4 7 6.4 11.2A6.4 6.4 0 1 1 2.6 14C2.6 9.8 9 2.8 9 2.8Z" />
            <path d="M6 14.2c0 1.6 1 2.8 2.6 3M19 5v6m-3-3h6M19 15v4m-2-2h4" />
          </symbol>
          <symbol id="sokany-i-chef" viewBox="0 0 24 24">
            <path d="M6 13.9A4 4 0 0 1 7.2 6a5 5 0 0 1 9.6 0A4 4 0 0 1 18 13.9V20H6zM6 16.5h12M10 11v3M14 11v3" />
          </symbol>
          <symbol id="sokany-i-sausage" viewBox="0 0 24 24">
            <path d="M4 8c2.4-3.8 5.7-3.2 7.6.3l1.2 2.1c1 1.8 2.7 2 4.4.4l1.7-1.7c2-2 4.3.8 2.7 3l-2.7 3.6c-3.2 4-7.5 4.4-10.5-.7l-1.8-3C5.2 9.7 4.2 11.8 3 11.3c-1.1-.5.2-2.1 1-3.3Z" />
            <path d="M3.5 7 1.5 5.5l.6 4M20 10l2.5-2.2-.2 3.9M9 13l2-1M15 17l.8-2M17 14l1.6-1.3" />
          </symbol>
          <symbol id="sokany-i-leaf" viewBox="0 0 24 24">
            <path d="M4 20C4 9 12 3 21 3c0 9-4.8 17-14 17M4 21 17 8M9 15l-1-5M12 12l5 1" />
          </symbol>
          <symbol id="sokany-i-clock" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="9" />
            <path d="M12 6v6l4 2M12 3v1M21 12h-1M12 21v-1M3 12h1" />
          </symbol>
          <symbol id="sokany-i-sparkle" viewBox="0 0 24 24">
            <path d="M11 3c.7 4.8 2.2 6.3 7 7-4.8.7-6.3 2.2-7 7-.7-4.8-2.2-6.3-7-7 4.8-.7 6.3-2.2 7-7ZM19 3v5m-2.5-2.5h5M19 16v5m-2.5-2.5h5" />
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
          <symbol id="sokany-i-help" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="9" />
            <path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14M12 17h.01" />
          </symbol>
          <symbol id="sokany-i-steel" viewBox="0 0 24 24">
            <rect x="4" y="4" width="16" height="16" rx="2" />
            <path d="m6 15 9-9M6 19 19 6m-4 13 4-4M6 10l4-4" />
          </symbol>
          <symbol id="sokany-i-grinder" viewBox="0 0 24 24">
            <path d="M13 9h4a4 4 0 0 1 4 4v7H9v-4M10 4h7l-1.5 3h-4L10 4ZM12 7v5M5 11h7v5H5M9 20v2M20 20v2" />
            <ellipse cx="5" cy="13.5" rx="2.5" ry="3.8" />
            <path d="M4.5 12h.1M5 14h.1M5.8 13h.1M16 13h2" />
          </symbol>
          <symbol id="sokany-i-steady" viewBox="0 0 24 24">
            <path d="M4 20h16M6 17l1-9h10l1 9H6ZM8 17v2M16 17v2M10 8V5h4v3" />
          </symbol>
          <symbol id="sokany-i-steps" viewBox="0 0 24 24">
            <rect x="3" y="3" width="4" height="4" rx="1" /><rect x="3" y="10" width="4" height="4" rx="1" /><rect x="3" y="17" width="4" height="4" rx="1" />
            <path d="M10 5h11M10 12h11M10 19h11" />
          </symbol>
          <symbol id="sokany-i-control" viewBox="0 0 24 24">
            <path d="M4 5h16M4 12h16M4 19h16" />
            <circle cx="8" cy="5" r="2.4" fill="var(--icon-surface, #f6f4f0)" /><circle cx="15" cy="12" r="2.4" fill="var(--icon-surface, #f6f4f0)" /><circle cx="10" cy="19" r="2.4" fill="var(--icon-surface, #f6f4f0)" />
          </symbol>
        </defs>
      </svg>

      <header className="sokany-hero">
        <span className="sokany-kicker">
          <svg aria-hidden="true" focusable="false" className="sokany-ic">
            <use href="#sokany-i-grinder" />
          </svg>
          Moedor elétrico SOKANY · Aço inox
        </span>

        <h2 id="sokany-headline" className="sokany-title">
          Prepare carnes frescas, peixes e receitas caseiras com mais praticidade e controle dos ingredientes na sua cozinha.
        </h2>

        <p className="sokany-lead">
          Escolha o corte e os temperos, sem depender da carne moída pronta. Com o{" "}
          <strong>Moedor Elétrico SOKANY 1500W em aço inox</strong>, prepare carnes, peixes e
          receitas caseiras em casa, com mais praticidade.
        </p>

        <figure className="sokany-media sokany-media--hero">
          <SokanyArt
            name="01-diferentes-ingredientes"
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
            name="02-detalhes-aco-inox"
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
              <use href="#sokany-i-help" />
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
              <use href="#sokany-i-help" />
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
              <use href="#sokany-i-help" />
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
