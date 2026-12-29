import { preinit } from "react-dom";
import sectionStyles from "./vivellar-processor-landing.css?url&no-inline";
const ASSETS = "/product-landings/processador/v2";
function ProcessorArt({ name, alt, width }: { name: string; alt: string; width: number }) {
  const file = (w: number) => `${ASSETS}/${name}-${w}.webp`;
  return (
    <img
      src={file(720)}
      srcSet={[480, 720, width].map((w) => `${file(w)} ${w}w`).join(", ")}
      sizes="auto, (min-width: 1024px) min(49vw, 624px), (min-width: 641px) min(100vw - 32px, 720px), calc(100vw - 16px)"
      width={width}
      height={width}
      loading="lazy"
      decoding="async"
      alt={alt}
    />
  );
}
export function VivellarProcessorLanding() {
  preinit(sectionStyles, { as: "style", precedence: "storefront-description" });
  return (
    <article
      className="vivellar-processor-desc"
      data-editorial-section="processador"
      lang="pt-BR"
      aria-labelledby="vivellar-processador-titulo"
    >
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
        <defs>
          <symbol id="processor-v2-i-bolt" viewBox="0 0 24 24">
            <path
              d="M14 1.8 4.6 13.3h6.2l-1 8.9 9.6-12h-6.3L14 1.8Z"
              fill="currentColor"
              fillOpacity=".17"
            />
            <path d="M3 8h2m-1-5 2.5 2M19 16h2m-3.5 3 2.5 2" />
          </symbol>
          <symbol id="processor-v2-i-shield" viewBox="0 0 24 24">
            <path d="M12 2c-2 2-5 3-8 3.5V12c0 5 4 8 8 10 4-2 8-5 8-10V5.5C17 5 14 4 12 2Z" />
            <path d="m8.5 12 2.3 2.4 4.9-5" />
          </symbol>
          <symbol id="processor-v2-i-gauge" viewBox="0 0 24 24">
            <path d="M3.5 19a10 10 0 1 1 17 0H3.5ZM12 4v2m-6 1 1.4 1.4M4 13h1.5m13 0H20m-7 0 4.5-5" />
            <circle cx="12" cy="14" r="1.7" fill="currentColor" />
          </symbol>
          <symbol id="processor-v2-i-layers" viewBox="0 0 24 24">
            <path d="m2 7 10-5 10 5-10 5-10-5Z" fill="currentColor" fillOpacity=".16" />
            <path d="m2 12 10 5 10-5M2 17l10 5 10-5M8 7l4-2" />
          </symbol>
          <symbol id="processor-v2-i-blade" viewBox="0 0 24 24">
            <path
              d="M10.2 9.52Q6.1 2.55 14 1.9Q10.5 5.3 13.8 9.52Q19.16 3.47 22.22 10.78Q17.91 8.5 14.91 12.95Q22.33 16.18 16.32 21.35Q17.15 16.54 12 15.06Q11.22 23.11 4.45 19Q9.28 18.3 9.09 12.95Q1.19 14.69 3.01 6.98Q5.16 11.36 10.2 9.52Z"
              fill="currentColor"
              fillOpacity=".13"
            />
            <circle cx="12" cy="12" r="1.55" />
          </symbol>
          <symbol id="processor-v2-i-clock" viewBox="0 0 24 24">
            <circle cx="12" cy="13.5" r="8.5" />
            <path d="M9 2h6m-3 0v3m6 2 2-2M12 8.5v5l3 2" />
          </symbol>
          <symbol id="processor-v2-i-sparkle" viewBox="0 0 24 24">
            <path d="M9 4q1 8 8 9-7 1-8 9-1-8-7-9 6-1 7-9Z" fill="currentColor" fillOpacity=".15" />
            <path d="M18 2q0 4 4 4-4 0-4 4 0-4-4-4 4 0 4-4Zm1 14v5m-2.5-2.5h5" />
          </symbol>
          <symbol id="processor-v2-i-leaf" viewBox="0 0 24 24">
            <path d="M6 18C0 8 11 5 21 3c0 10-4 20-15 15ZM3 22 16 9M9 16v-5M12 13h4" />
          </symbol>
          <symbol id="processor-v2-i-chef" viewBox="0 0 24 24">
            <path d="M6 14a4.5 4.5 0 1 1 1-9 5.6 5.6 0 0 1 10 0 4.5 4.5 0 1 1 1 9v6q-6 2-12 0Z" />
            <path d="M6 17q6 1.5 12 0m-8-3-1-3m5 3 1-3M7 5a4 4 0 0 1 1.8.8M17 5l-1 .5" />
          </symbol>
          <symbol id="processor-v2-i-drop" viewBox="0 0 24 24">
            <path d="M9 3S2 11 2 15a7 7 0 0 0 14 0C16 11 9 3 9 3Z" />
            <path d="M5.5 15a3.5 3.5 0 0 0 3.5 3.5M18 2q.5 4 4 4-3.5.5-4 4-.5-3.5-4-4 3.5 0 4-4Zm2 11v4m-2-2h4" />
          </symbol>
          <symbol id="processor-v2-i-meat" viewBox="0 0 24 24">
            <path
              d="M3 14c2-7 7-11 12-11a6 6 0 0 1 6 6c0 4-3.5 6-7 6-4 0-5 5-9 3-2-1-2.5-2-2-4Z"
              fill="currentColor"
              fillOpacity=".14"
            />
            <path d="M3 15v3c1 4 6 4 9 .7 3-2.2 6.5 0 9-5V9M7 13l2-3" />
            <circle cx="15.2" cy="8.7" r="2.1" />
          </symbol>
          <symbol id="processor-v2-i-apple" viewBox="0 0 24 24">
            <path d="M12 8C6 4 1 9 4 16c1.2 3 3 6 6 5l2-.6 2 .6c3 1 5-2 6-5 3-7-2-12-8-8Zm0 0q0-4-3-6m3 5q1-6 6-5-1 5-6 5Z" />
            <path d="M7 11q-1 1.5 0 4" />
          </symbol>
          <symbol id="processor-v2-i-garlic" viewBox="0 0 24 24">
            <path d="M11 7q.8-2-1-5h3q2 2.5 1 5c7 4 8 7 6 11-1.2 2.8-5.5 3.6-8 2.7-2.5.9-7 .1-8-2.7C1.8 13.7 4.8 9.5 11 7Z" />
            <path d="M10 10q-5 9 2 10.7 7-2 1.5-10.7M4 3v4M2 5h4" />
          </symbol>
          <symbol id="processor-v2-i-box" viewBox="0 0 24 24">
            <path d="m3 7 9-4 9 4v11l-9 4-9-4V7Zm0 0 9 4 9-4M12 11v11M7.5 5l9 4v4" />
          </symbol>
          <symbol id="processor-v2-i-check" viewBox="0 0 24 24">
            <path d="m5 12 4.5 4.5L20 7" />
          </symbol>
          <symbol id="processor-v2-i-x" viewBox="0 0 24 24">
            <path d="M6.5 6.5 17.5 17.5m0-11-11 11" />
          </symbol>
          <symbol id="processor-v2-i-chopper" viewBox="0 0 72 54">
            <path d="M24 28 26 9q0-3 3-3h11q3 0 3 3l2 19Zm5-22V3h11v3m-5.5-3v3M26 10h17M25 24h19M43 10c14-2 14 17 2 15m-1-11c6 0 6 8 .7 8" />
            <path
              d="M24 28h21l11 4v2H13v-2l11-4ZM18 34l3 13q.5 2 3 2h21q2.5 0 3-2l3-13"
              fill="currentColor"
              fillOpacity=".15"
            />
            <path d="M24 38l1.6 7M14 50h41M30 14l-.4 5m3.3-5-.1 2.2M13 10v9m-4.5-4.5h9M6 22v4m-2-2h4M60 4v6m-3-3h6M61 44q-2-10 8-11 .5 9-8 11Zm-4 4 7-9" />
          </symbol>
          <symbol id="processor-v2-i-steel" viewBox="0 0 24 24">
            <path
              d="M4 9h16l-1.6 10c-.2 1-1 2-2.4 2H8a2.5 2.5 0 0 1-2.4-2Z"
              fill="currentColor"
              fillOpacity=".14"
            />
            <path d="M2 9h20m-14 3 .7 5M15 2q.5 3.5 3.5 3.5Q15 6 15 9q-.5-3.5-3.5-3.5Q15 5 15 2ZM6 3v3m-1.5-1.5h3" />
          </symbol>
        </defs>
      </svg>

      <header className="pdp-hero">
        <div className="pdp-emblem" aria-hidden="true">
          <svg className="ic" aria-hidden="true" focusable="false">
            <use href="#processor-v2-i-chopper" />
          </svg>
        </div>
        <h2 id="vivellar-processador-titulo" className="pdp-title">
          Triture carnes, legumes e temperos com praticidade
        </h2>

        <p className="pdp-lead">
          Chega de perder tempo picando tudo na faca, ficar com cheiro de alho nas mãos ou chorar
          cortando cebola todo dia. Com o{" "}
          <strong>Processador Elétrico 600W em Aço Inox SUS 304</strong>, basta apertar um botão
          para preparar{" "}
          <strong>carne moída fresca, refogados, molhos, vinagretes e receitas caseiras</strong> com
          rapidez e precisão.
        </p>

        <figure className="pdp-media pdp-media--hero">
          <ProcessorArt
            name="01-potencia-600w-3-velocidades"
            alt="Processador Elétrico 600W em Aço Inox com 3 velocidades para carnes, legumes e temperos"
            width={1024}
          />
        </figure>

        <ul className="pdp-trust">
          <li>
            <span className="pdp-trust__ic">
              <svg className="ic" aria-hidden="true" focusable="false">
                <use href="#processor-v2-i-bolt" />
              </svg>
            </span>
            <strong>600 W</strong>
            <small>Alta potência</small>
          </li>
          <li>
            <span className="pdp-trust__ic">
              <svg className="ic" aria-hidden="true" focusable="false">
                <use href="#processor-v2-i-shield" />
              </svg>
            </span>
            <strong>Inox 304</strong>
            <small>Fácil de limpar</small>
          </li>
          <li>
            <span className="pdp-trust__ic">
              <svg className="ic" aria-hidden="true" focusable="false">
                <use href="#processor-v2-i-gauge" />
              </svg>
            </span>
            <strong>3 Veloc.</strong>
            <small>Ajuste da textura</small>
          </li>
          <li>
            <span className="pdp-trust__ic">
              <svg className="ic" aria-hidden="true" focusable="false">
                <use href="#processor-v2-i-layers" />
              </svg>
            </span>
            <strong>2L ou 3L</strong>
            <small>Escolha o seu</small>
          </li>
        </ul>
      </header>

      <section className="pdp-block">
        <div className="pdp-block__head">
          <span className="pdp-badge">
            <svg className="ic" aria-hidden="true" focusable="false">
              <use href="#processor-v2-i-bolt" />
            </svg>
          </span>
          <span className="pdp-eyebrow">Alta performance</span>
        </div>
        <h2>Carne moída fresca em segundos, direto na sua bancada</h2>
        <p>
          Escolha o corte de carne que deseja preparar e aproveite o processador na sua bancada. O{" "}
          <strong>motor potente de 600 W</strong> processa cortes bovinos, suínos e frango sem
          ossos, cortados em pedaços, conforme as instruções do fabricante — pronto para
          hambúrgueres suculentos, almôndegas, recheios e molhos.
        </p>
        <ul className="pdp-chips">
          <li>
            <svg className="ic" aria-hidden="true" focusable="false">
              <use href="#processor-v2-i-clock" />
            </svg>
            Em segundos
          </li>
          <li>
            <svg className="ic" aria-hidden="true" focusable="false">
              <use href="#processor-v2-i-bolt" />
            </svg>
            Motor 600W
          </li>
          <li>
            <svg className="ic" aria-hidden="true" focusable="false">
              <use href="#processor-v2-i-sparkle" />
            </svg>
            Mais frescor
          </li>
        </ul>
        <figure className="pdp-media">
          <ProcessorArt
            name="02-carne-moida-segundos-v3"
            alt="Processador elétrico preparando carne moída fresca em segundos"
            width={900}
          />
        </figure>
      </section>

      <section className="pdp-block">
        <div className="pdp-block__head">
          <span className="pdp-badge">
            <svg className="ic" aria-hidden="true" focusable="false">
              <use href="#processor-v2-i-blade" />
            </svg>
          </span>
          <span className="pdp-eyebrow">Corte 360° em camadas</span>
        </div>
        <h2>5 lâminas para diferentes preparos</h2>
        <p>
          Distribuídas em <strong>alturas diferentes</strong>, as lâminas afiadas permitem picar ou
          triturar os ingredientes conforme a textura desejada.
        </p>
        <ul className="pdp-chips">
          <li>
            <svg className="ic" aria-hidden="true" focusable="false">
              <use href="#processor-v2-i-blade" />
            </svg>
            Aço inox
          </li>
          <li>
            <svg className="ic" aria-hidden="true" focusable="false">
              <use href="#processor-v2-i-sparkle" />
            </svg>
            Corte uniforme
          </li>
          <li>
            <svg className="ic" aria-hidden="true" focusable="false">
              <use href="#processor-v2-i-drop" />
            </svg>
            Fácil de lavar
          </li>
        </ul>
        <figure className="pdp-media">
          <ProcessorArt
            name="03-versatilidade-5-laminas"
            alt="Processador com 5 lâminas em aço inox para carnes, alho, legumes e frutas"
            width={1024}
          />
        </figure>
      </section>

      <section className="pdp-block">
        <div className="pdp-block__head">
          <span className="pdp-badge">
            <svg className="ic" aria-hidden="true" focusable="false">
              <use href="#processor-v2-i-chef" />
            </svg>
          </span>
          <span className="pdp-eyebrow">Praticidade no dia a dia</span>
        </div>
        <h2>Vários preparos em um só aparelho, com mais praticidade</h2>
        <p>
          Organize as marmitas da semana em minutos e reduza a louça na pia. A tigela em aço inox
          permite preparar diferentes porções, respeitando o limite indicado no manual.
        </p>

        <ul className="pdp-uses">
          <li>
            <svg className="ic" aria-hidden="true" focusable="false">
              <use href="#processor-v2-i-meat" />
            </svg>
            <strong>Carnes</strong>
            <small>Boi e frango</small>
          </li>
          <li>
            <svg className="ic" aria-hidden="true" focusable="false">
              <use href="#processor-v2-i-leaf" />
            </svg>
            <strong>Legumes</strong>
            <small>Cenoura e cebola</small>
          </li>
          <li>
            <svg className="ic" aria-hidden="true" focusable="false">
              <use href="#processor-v2-i-apple" />
            </svg>
            <strong>Frutas</strong>
            <small>Geleias e doces</small>
          </li>
          <li>
            <svg className="ic" aria-hidden="true" focusable="false">
              <use href="#processor-v2-i-garlic" />
            </svg>
            <strong>Temperos</strong>
            <small>Alho e ervas</small>
          </li>
        </ul>

        <figure className="pdp-media">
          <ProcessorArt
            name="04-varios-preparos"
            alt="Vários preparos em um só processador: carnes, legumes, frutas e temperos"
            width={1000}
          />
        </figure>
      </section>

      <section className="pdp-block">
        <div className="pdp-block__head">
          <span className="pdp-badge">
            <svg className="ic" aria-hidden="true" focusable="false">
              <use href="#processor-v2-i-gauge" />
            </svg>
          </span>
          <span className="pdp-eyebrow">Controle total</span>
        </div>
        <h2>3 velocidades para acertar o ponto de cada receita</h2>
        <p>
          Use os botões na parte superior para ajustar a velocidade de acordo com o ingrediente e a
          textura que você deseja.
        </p>

        <ul className="pdp-speeds" aria-label="Sugestões de uso por velocidade">
          <li className="pdp-speed">
            <span className="pdp-speed__num">1</span>
            <strong>Baixa</strong>
            <small>Pique ervas e tomate para o vinagrete.</small>
          </li>
          <li className="pdp-speed">
            <span className="pdp-speed__num">2</span>
            <strong>Média</strong>
            <small>Prepare temperos com alho e cebola.</small>
          </li>
          <li className="pdp-speed pdp-speed--strong">
            <span className="pdp-speed__num">3</span>
            <strong>Alta</strong>
            <small>Triture carne sem osso para hambúrgueres.</small>
          </li>
        </ul>

        <figure className="pdp-media">
          <ProcessorArt
            name="05-inumeras-possibilidades"
            alt="Um aparelho, inúmeras possibilidades: frango, carne, legumes, ervilhas, tomate, alho e gengibre"
            width={1024}
          />
        </figure>
      </section>

      <section className="pdp-block">
        <div className="pdp-block__head">
          <span className="pdp-badge">
            <svg className="ic" aria-hidden="true" focusable="false">
              <use href="#processor-v2-i-shield" />
            </svg>
          </span>
          <span className="pdp-eyebrow">Aço Inox SUS 304</span>
        </div>
        <h2>Tigela em inox SUS 304: escolha 2L ou 3L</h2>
        <p>
          O <strong>aço inoxidável grau alimentício SUS 304</strong> é resistente e prático de
          limpar. Ainda acompanha o <strong>acessório descascador de alho</strong> para facilitar
          ainda mais sua rotina!
        </p>

        <div className="pdp-sizes">
          <div className="pdp-size">
            <span className="pdp-size__tag">Compacto</span>
            <strong>2 Litros</strong>
            <small>Ideal para o dia a dia, casais e preparos rápidos</small>
          </div>
          <div className="pdp-size pdp-size--accent">
            <span className="pdp-size__tag">Família</span>
            <strong>3 Litros</strong>
            <small>Ideal para famílias maiores e marmitas da semana</small>
          </div>
        </div>

        <figure className="pdp-media">
          <ProcessorArt
            name="06-inox-sus304-2l-3l-5-laminas"
            alt="Processador em Aço Inox SUS 304 disponível em 2L e 3L com 5 lâminas e descascador de alho"
            width={1024}
          />
        </figure>
      </section>

      <section className="pdp-section">
        <h2 className="pdp-section__title">Por que trocar a faca e os potes de plástico?</h2>
        <div className="pdp-compare">
          <div className="pdp-compare__col pdp-compare__col--bad">
            <h3>Jeito tradicional</h3>
            <ul>
              <li>
                <svg className="ic" aria-hidden="true" focusable="false">
                  <use href="#processor-v2-i-x" />
                </svg>
                Demora picando tudo na faca
              </li>
              <li>
                <svg className="ic" aria-hidden="true" focusable="false">
                  <use href="#processor-v2-i-x" />
                </svg>
                Cheiro de alho e cebola nas mãos
              </li>
              <li>
                <svg className="ic" aria-hidden="true" focusable="false">
                  <use href="#processor-v2-i-x" />
                </svg>
                Potes de plástico podem manchar
              </li>
            </ul>
          </div>
          <div className="pdp-compare__col pdp-compare__col--good">
            <h3>Processador Inox 600W</h3>
            <ul>
              <li>
                <svg className="ic" aria-hidden="true" focusable="false">
                  <use href="#processor-v2-i-check" />
                </svg>
                Pique ou triture com praticidade
              </li>
              <li>
                <svg className="ic" aria-hidden="true" focusable="false">
                  <use href="#processor-v2-i-check" />
                </svg>
                Acessório descascador de alho
              </li>
              <li>
                <svg className="ic" aria-hidden="true" focusable="false">
                  <use href="#processor-v2-i-check" />
                </svg>
                Inox SUS 304 higiênico e durável
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="pdp-section">
        <h2 className="pdp-section__title">Principais benefícios</h2>
        <div className="pdp-benefits">
          <div className="pdp-benefit">
            <span className="pdp-benefit__ic">
              <svg className="ic" aria-hidden="true" focusable="false">
                <use href="#processor-v2-i-bolt" />
              </svg>
            </span>
            <div>
              <strong>600 W</strong>
              <small>Processa até carnes</small>
            </div>
          </div>
          <div className="pdp-benefit">
            <span className="pdp-benefit__ic">
              <svg className="ic" aria-hidden="true" focusable="false">
                <use href="#processor-v2-i-blade" />
              </svg>
            </span>
            <div>
              <strong>5 Lâminas</strong>
              <small>Corte rápido 360°</small>
            </div>
          </div>
          <div className="pdp-benefit">
            <span className="pdp-benefit__ic">
              <svg className="ic" aria-hidden="true" focusable="false">
                <use href="#processor-v2-i-shield" />
              </svg>
            </span>
            <div>
              <strong>Inox SUS 304</strong>
              <small>Fácil de limpar</small>
            </div>
          </div>
          <div className="pdp-benefit">
            <span className="pdp-benefit__ic">
              <svg className="ic" aria-hidden="true" focusable="false">
                <use href="#processor-v2-i-gauge" />
              </svg>
            </span>
            <div>
              <strong>3 Velocidades</strong>
              <small>Ajuste de textura</small>
            </div>
          </div>
          <div className="pdp-benefit">
            <span className="pdp-benefit__ic">
              <svg className="ic" aria-hidden="true" focusable="false">
                <use href="#processor-v2-i-garlic" />
              </svg>
            </span>
            <div>
              <strong>Descascador</strong>
              <small>Praticidade no preparo</small>
            </div>
          </div>
          <div className="pdp-benefit">
            <span className="pdp-benefit__ic">
              <svg className="ic" aria-hidden="true" focusable="false">
                <use href="#processor-v2-i-drop" />
              </svg>
            </span>
            <div>
              <strong>Fácil lavar</strong>
              <small>Desmonta rápido</small>
            </div>
          </div>
        </div>
      </section>

      <section className="pdp-section">
        <h2 className="pdp-section__title">Especificações técnicas</h2>
        <dl className="pdp-specs">
          <div>
            <dt>
              <svg className="ic" aria-hidden="true" focusable="false">
                <use href="#processor-v2-i-bolt" />
              </svg>
              Potência
            </dt>
            <dd>600 W</dd>
          </div>
          <div>
            <dt>
              <svg className="ic" aria-hidden="true" focusable="false">
                <use href="#processor-v2-i-layers" />
              </svg>
              Capacidade
            </dt>
            <dd>2L ou 3L (selecione acima)</dd>
          </div>
          <div>
            <dt>
              <svg className="ic" aria-hidden="true" focusable="false">
                <use href="#processor-v2-i-gauge" />
              </svg>
              Velocidades
            </dt>
            <dd>3 níveis de controle</dd>
          </div>
          <div>
            <dt>
              <svg className="ic" aria-hidden="true" focusable="false">
                <use href="#processor-v2-i-blade" />
              </svg>
              Lâminas
            </dt>
            <dd>5 lâminas em aço inox</dd>
          </div>
          <div>
            <dt>
              <svg className="ic" aria-hidden="true" focusable="false">
                <use href="#processor-v2-i-steel" />
              </svg>
              Tigela
            </dt>
            <dd>Aço inoxidável SUS 304</dd>
          </div>
        </dl>
      </section>

      <section className="pdp-section pdp-section--soft">
        <h2 className="pdp-section__title">
          <svg className="ic ic--title" aria-hidden="true" focusable="false">
            <use href="#processor-v2-i-box" />
          </svg>
          Itens apresentados com o produto
        </h2>
        <ul className="pdp-box-list">
          <li>
            <svg className="ic" aria-hidden="true" focusable="false">
              <use href="#processor-v2-i-check" />
            </svg>
            1x Motor 600W em aço inox com alça ergonômica e 3 velocidades
          </li>
          <li>
            <svg className="ic" aria-hidden="true" focusable="false">
              <use href="#processor-v2-i-check" />
            </svg>
            1x Tigela em aço inoxidável SUS 304 (2L ou 3L conforme escolha)
          </li>
          <li>
            <svg className="ic" aria-hidden="true" focusable="false">
              <use href="#processor-v2-i-check" />
            </svg>
            1x Tampa transparente com travas laterais
          </li>
          <li>
            <svg className="ic" aria-hidden="true" focusable="false">
              <use href="#processor-v2-i-check" />
            </svg>
            1x Conjunto de 5 lâminas afiadas em aço inox
          </li>
          <li>
            <svg className="ic" aria-hidden="true" focusable="false">
              <use href="#processor-v2-i-check" />
            </svg>
            1x Acessório descascador de alho
          </li>
        </ul>
      </section>

      <section className="pdp-section">
        <h2 className="pdp-section__title">Dúvidas frequentes</h2>

        <div className="pdp-faq">
          <span className="pdp-faq__ic">
            <svg className="ic" aria-hidden="true" focusable="false">
              <use href="#processor-v2-i-meat" />
            </svg>
          </span>
          <div>
            <h3>Ele tritura carne crua de verdade?</h3>
            <p>
              O processador permite triturar carnes bovinas, suínas e frango sem ossos, além de
              legumes, frutas e temperos. Corte os ingredientes em pedaços e siga o manual.
            </p>
          </div>
        </div>

        <div className="pdp-faq">
          <span className="pdp-faq__ic">
            <svg className="ic" aria-hidden="true" focusable="false">
              <use href="#processor-v2-i-layers" />
            </svg>
          </span>
          <div>
            <h3>Qual tamanho devo escolher: 2L ou 3L?</h3>
            <p>
              O de <strong>2 litros</strong> é ótimo para o dia a dia, casais e temperos. Já o de{" "}
              <strong>3 litros</strong> é ideal para famílias maiores ou para quem gosta de adiantar
              marmitas e carnes em porções.
            </p>
          </div>
        </div>

        <div className="pdp-faq">
          <span className="pdp-faq__ic">
            <svg className="ic" aria-hidden="true" focusable="false">
              <use href="#processor-v2-i-drop" />
            </svg>
          </span>
          <div>
            <h3>É fácil de limpar? Fica com cheiro de alho?</h3>
            <p>
              Desligue o aparelho da tomada antes de desmontar. Limpe a tigela, a tampa e as lâminas
              de acordo com o manual, tomando cuidado ao manusear as lâminas. Não mergulhe o motor
              em água.
            </p>
          </div>
        </div>
      </section>

      <footer className="pdp-closing">
        <span className="pdp-closing__ic">
          <svg className="ic" aria-hidden="true" focusable="false">
            <use href="#processor-v2-i-chef" />
          </svg>
        </span>
        <p className="pdp-closing__title">Ganhe tempo todos os dias na sua cozinha.</p>
        <p>
          Escolha a capacidade ideal (<strong>2L ou 3L</strong>) nas opções acima e garanta agora o
          seu <strong>Processador Elétrico 600W em Aço Inox SUS 304</strong>!
        </p>
      </footer>
    </article>
  );
}
