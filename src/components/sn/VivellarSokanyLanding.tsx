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
      aria-label="Descrição do moedor SOKANY 1500W"
    >
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
        <defs>
          <symbol id="sokany-i-bolt" viewBox="0 0 24 24">
            <path d="M13 2 4 14h7l-1 8 9-12h-7l1-8z" />
          </symbol>
          <symbol id="sokany-i-shield" viewBox="0 0 24 24">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            <path d="m9 12 2 2 4-4" />
          </symbol>
          <symbol id="sokany-i-rotate" viewBox="0 0 24 24">
            <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
            <path d="M3 3v5h5" />
          </symbol>
          <symbol id="sokany-i-plug" viewBox="0 0 24 24">
            <path d="M9 2v6M15 2v6" />
            <path d="M6 8h12v4a6 6 0 0 1-12 0V8z" />
            <path d="M12 18v4" />
          </symbol>
          <symbol id="sokany-i-gear" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="3" />
            <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z" />
          </symbol>
          <symbol id="sokany-i-blade" viewBox="0 0 24 24">
            <path d="M14.5 3 21 9.5 9 21.5 2.5 15z" />
            <path d="m7 13 4 4" />
          </symbol>
          <symbol id="sokany-i-flame" viewBox="0 0 24 24">
            <path d="M12 22c4 0 7-3 7-7 0-4-3-6-4-10-2 2-3 4-3 6-1-1-2-2-2-4-2 2-5 5-5 8 0 4 3 7 7 7z" />
          </symbol>
          <symbol id="sokany-i-puzzle" viewBox="0 0 24 24">
            <path d="M4 7h3a2 2 0 1 1 4 0h3v3a2 2 0 1 1 0 4v3h-3a2 2 0 1 0-4 0H4v-3a2 2 0 1 0 0-4V7z" />
          </symbol>
          <symbol id="sokany-i-drop" viewBox="0 0 24 24">
            <path d="M12 2.7s7 7.3 7 12.3a7 7 0 0 1-14 0c0-5 7-12.3 7-12.3z" />
          </symbol>
          <symbol id="sokany-i-chef" viewBox="0 0 24 24">
            <path d="M6 13.9A4 4 0 0 1 7.2 6a5 5 0 0 1 9.6 0A4 4 0 0 1 18 13.9V20H6z" />
            <path d="M6 17h12" />
          </symbol>
          <symbol id="sokany-i-leaf" viewBox="0 0 24 24">
            <path d="M11 20A7 7 0 0 1 4 13c0-6 6-9 16-9 0 10-3 16-9 16z" />
            <path d="M4 21c3-6 7-9 11-11" />
          </symbol>
          <symbol id="sokany-i-clock" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="9" />
            <path d="M12 7v5l3 2" />
          </symbol>
          <symbol id="sokany-i-sparkle" viewBox="0 0 24 24">
            <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6" />
          </symbol>
          <symbol id="sokany-i-box" viewBox="0 0 24 24">
            <path d="M21 8 12 3 3 8v8l9 5 9-5V8z" />
            <path d="m3 8 9 5 9-5M12 13v8" />
          </symbol>
          <symbol id="sokany-i-check" viewBox="0 0 24 24">
            <path d="m5 12 5 5L20 7" />
          </symbol>
          <symbol id="sokany-i-x" viewBox="0 0 24 24">
            <path d="M6 6l12 12M18 6 6 18" />
          </symbol>
          <symbol id="sokany-i-help" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="9" />
            <path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14" />
            <path d="M12 17h.01" />
          </symbol>
          <symbol id="sokany-i-steel" viewBox="0 0 24 24">
            <path d="M3 15 7 9h14l-4 6z" />
            <path d="M3 15v3h14v-3M17 18l4-6v3" />
          </symbol>
          <symbol id="sokany-i-steady" viewBox="0 0 24 24">
            <path d="M3 20h18" />
            <rect x="6" y="9" width="12" height="8" rx="2" />
            <path d="M9 9V6h6v3" />
          </symbol>
          <symbol id="sokany-i-steps" viewBox="0 0 24 24">
            <path d="M4 20h4v-4h4v-4h4V8h4" />
          </symbol>
          <symbol id="sokany-i-heart" viewBox="0 0 24 24">
            <path d="M12 21s-8-5-8-11a5 5 0 0 1 8-3.9A5 5 0 0 1 20 10c0 6-8 11-8 11z" />
          </symbol>
        </defs>
      </svg>

      <header className="sokany-hero">
        <span className="sokany-kicker">
          <svg aria-hidden="true" className="sokany-ic">
            <use href="#sokany-i-sparkle" />
          </svg>
          MOEDOR ELÉTRICO SOKANY • AÇO INOX
        </span>

        <h2 className="sokany-title">
          Prepare carnes frescas, peixes e receitas caseiras{" "}
          <span className="sokany-hl">com mais praticidade</span> — e controle os ingredientes na
          sua cozinha!
        </h2>

        <p className="sokany-lead">
          Já comprou carne moída pronta e quis ter mais controle sobre o corte e os ingredientes?
          Com o <strong>Moedor Elétrico SOKANY 1500W em Aço Inox</strong>, você prepara{" "}
          <strong>carnes, peixes e receitas caseiras</strong> do seu jeito, com praticidade na
          cozinha.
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
              <svg aria-hidden="true" className="sokany-ic">
                <use href="#sokany-i-bolt" />
              </svg>
            </span>
            <strong>1500 W</strong>
            <small>Alta potência</small>
          </li>
          <li>
            <span className="sokany-trust__ic">
              <svg aria-hidden="true" className="sokany-ic">
                <use href="#sokany-i-shield" />
              </svg>
            </span>
            <strong>Aço Inox</strong>
            <small>Resistente</small>
          </li>
          <li>
            <span className="sokany-trust__ic">
              <svg aria-hidden="true" className="sokany-ic">
                <use href="#sokany-i-rotate" />
              </svg>
            </span>
            <strong>Reverso</strong>
            <small>Auxilia na moagem</small>
          </li>
          <li>
            <span className="sokany-trust__ic">
              <svg aria-hidden="true" className="sokany-ic">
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
            <svg aria-hidden="true" className="sokany-ic">
              <use href="#sokany-i-bolt" />
            </svg>
          </span>
          <span className="sokany-eyebrow">Potência de verdade</span>
        </div>
        <h2>Alta potência de 1500 W para facilitar o preparo</h2>
        <p>
          O <strong>motor de 1500 W</strong> ajuda a agilizar a moagem. O comando lateral{" "}
          <strong>ON / OFF / R (Reverso)</strong> auxilia a liberar ingredientes que possam prender
          durante o uso, seguindo as instruções do fabricante.
        </p>
        <ul className="sokany-chips">
          <li>
            <svg aria-hidden="true" className="sokany-ic">
              <use href="#sokany-i-gear" />
            </svg>
            Alto torque
          </li>
          <li>
            <svg aria-hidden="true" className="sokany-ic">
              <use href="#sokany-i-clock" />
            </svg>
            Menos passagens
          </li>
          <li>
            <svg aria-hidden="true" className="sokany-ic">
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
            <svg aria-hidden="true" className="sokany-ic">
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
            <svg aria-hidden="true" className="sokany-ic">
              <use href="#sokany-i-steel" />
            </svg>
            Inox escovado
          </li>
          <li>
            <svg aria-hidden="true" className="sokany-ic">
              <use href="#sokany-i-steady" />
            </svg>
            Base firme
          </li>
          <li>
            <svg aria-hidden="true" className="sokany-ic">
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
            <svg aria-hidden="true" className="sokany-ic">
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
            <svg aria-hidden="true" className="sokany-ic">
              <use href="#sokany-i-flame" />
            </svg>
            Resistente ao calor
          </li>
          <li>
            <svg aria-hidden="true" className="sokany-ic">
              <use href="#sokany-i-blade" />
            </svg>
            Fio afiado
          </li>
          <li>
            <svg aria-hidden="true" className="sokany-ic">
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
            <svg aria-hidden="true" className="sokany-ic">
              <use href="#sokany-i-puzzle" />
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
            <svg aria-hidden="true" className="sokany-ic">
              <use href="#sokany-i-puzzle" />
            </svg>
            Encaixe intuitivo
          </li>
          <li>
            <svg aria-hidden="true" className="sokany-ic">
              <use href="#sokany-i-steady" />
            </svg>
            Base firme
          </li>
          <li>
            <svg aria-hidden="true" className="sokany-ic">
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
            <svg aria-hidden="true" className="sokany-ic">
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
            <svg aria-hidden="true" className="sokany-ic">
              <use href="#sokany-i-chef" />
            </svg>
            Linguiças caseiras
          </li>
          <li>
            <svg aria-hidden="true" className="sokany-ic">
              <use href="#sokany-i-leaf" />
            </svg>
            Temperos à escolha
          </li>
          <li>
            <svg aria-hidden="true" className="sokany-ic">
              <use href="#sokany-i-heart" />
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
            <svg aria-hidden="true" className="sokany-ic">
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
                <svg aria-hidden="true" className="sokany-ic">
                  <use href="#sokany-i-x" />
                </svg>
                Menos controle sobre o corte escolhido
              </li>
              <li>
                <svg aria-hidden="true" className="sokany-ic">
                  <use href="#sokany-i-x" />
                </svg>
                Você depende da moagem disponível
              </li>
              <li>
                <svg aria-hidden="true" className="sokany-ic">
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
                <svg aria-hidden="true" className="sokany-ic">
                  <use href="#sokany-i-check" />
                </svg>
                Escolha o corte e os temperos
              </li>
              <li>
                <svg aria-hidden="true" className="sokany-ic">
                  <use href="#sokany-i-check" />
                </svg>
                Moa na hora do preparo
              </li>
              <li>
                <svg aria-hidden="true" className="sokany-ic">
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
              <svg aria-hidden="true" className="sokany-ic">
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
              <svg aria-hidden="true" className="sokany-ic">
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
              <svg aria-hidden="true" className="sokany-ic">
                <use href="#sokany-i-heart" />
              </svg>
            </span>
            <div>
              <strong>Mais controle</strong>
              <small>Escolha os ingredientes</small>
            </div>
          </div>
          <div className="sokany-benefit">
            <span className="sokany-benefit__ic">
              <svg aria-hidden="true" className="sokany-ic">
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
              <svg aria-hidden="true" className="sokany-ic">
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
              <svg aria-hidden="true" className="sokany-ic">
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
              <svg aria-hidden="true" className="sokany-ic">
                <use href="#sokany-i-sparkle" />
              </svg>
              Marca
            </dt>
            <dd>SOKANY</dd>
          </div>
          <div>
            <dt>
              <svg aria-hidden="true" className="sokany-ic">
                <use href="#sokany-i-bolt" />
              </svg>
              Potência
            </dt>
            <dd>1500 W</dd>
          </div>
          <div>
            <dt>
              <svg aria-hidden="true" className="sokany-ic">
                <use href="#sokany-i-plug" />
              </svg>
              Voltagem
            </dt>
            <dd>110V ou 220V</dd>
          </div>
          <div>
            <dt>
              <svg aria-hidden="true" className="sokany-ic">
                <use href="#sokany-i-rotate" />
              </svg>
              Comandos
            </dt>
            <dd>ON / OFF / R (Reverso)</dd>
          </div>
          <div>
            <dt>
              <svg aria-hidden="true" className="sokany-ic">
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
          <svg aria-hidden="true" className="sokany-ic sokany-ic--title">
            <use href="#sokany-i-box" />
          </svg>
          Itens apresentados com o produto
        </h2>
        <ul className="sokany-box-list">
          <li>
            <svg aria-hidden="true" className="sokany-ic">
              <use href="#sokany-i-check" />
            </svg>
            1x Moedor de Carne Elétrico SOKANY 1500W
          </li>
          <li>
            <svg aria-hidden="true" className="sokany-ic">
              <use href="#sokany-i-check" />
            </svg>
            3x Discos de moagem em aço inox
          </li>
          <li>
            <svg aria-hidden="true" className="sokany-ic">
              <use href="#sokany-i-check" />
            </svg>
            1x Lâmina + parafuso + anel de fixação
          </li>
          <li>
            <svg aria-hidden="true" className="sokany-ic">
              <use href="#sokany-i-check" />
            </svg>
            Acessório para enchidos
          </li>
          <li>
            <svg aria-hidden="true" className="sokany-ic">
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
            <svg aria-hidden="true" className="sokany-ic">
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
            <svg aria-hidden="true" className="sokany-ic">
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
            <svg aria-hidden="true" className="sokany-ic">
              <use href="#sokany-i-help" />
            </svg>
          </span>
          <div>
            <h3>Funciona em 110V ou 220V?</h3>
            <p>
              Disponível nas duas versões — basta selecionar a voltagem da sua casa nas opções acima
              antes de finalizar o pedido.
            </p>
          </div>
        </div>
      </section>

      <footer className="sokany-closing">
        <span className="sokany-closing__ic">
          <svg aria-hidden="true" className="sokany-ic">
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
