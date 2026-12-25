import { preinit } from "react-dom";
import sectionStyles from "./vivellar-processor-landing.css?url&no-inline";
const ASSETS = "/product-landings/processador/v2";
function ProcessorArt({ name, alt, width }: { name: string; alt: string; width: number }) {
  const file = (w: number) => `${ASSETS}/${name}-${w}.webp`;
  return (
    <img
      src={file(720)}
      srcSet={[480, 720, width].map((w) => `${file(w)} ${w}w`).join(", ")}
      sizes="auto, (min-width: 1024px) 580px, calc(100vw - 32px)"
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
            <path d="M13 2 4 14h7l-1 8 9-12h-7l1-8z" />
          </symbol>
          <symbol id="processor-v2-i-shield" viewBox="0 0 24 24">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            <path d="m9 12 2 2 4-4" />
          </symbol>
          <symbol id="processor-v2-i-gauge" viewBox="0 0 24 24">
            <path d="M12 14l4-4" />
            <path d="M3.34 19a10 10 0 1 1 17.32 0" />
          </symbol>
          <symbol id="processor-v2-i-layers" viewBox="0 0 24 24">
            <path d="m12 2 9 5-9 5-9-5 9-5z" />
            <path d="m3 12 9 5 9-5M3 17l9 5 9-5" />
          </symbol>
          <symbol id="processor-v2-i-blade" viewBox="0 0 24 24">
            <path d="M10 3h4v18h-4z" />
            <path d="M10 7H5C3.3 7 2 5.7 2 4v5c0 2.2 1.8 4 4 4h4M14 17h5c1.7 0 3 1.3 3 3v-5c0-2.2-1.8-4-4-4h-4" />
          </symbol>
          <symbol id="processor-v2-i-clock" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="9" />
            <path d="M12 7v5l3 2" />
          </symbol>
          <symbol id="processor-v2-i-sparkle" viewBox="0 0 24 24">
            <path d="M12 3c.9 5.2 2.8 7.1 8 8-5.2.9-7.1 2.8-8 8-.9-5.2-2.8-7.1-8-8 5.2-.9 7.1-2.8 8-8Z" />
            <path d="M19 2v4M17 4h4M5 17v4M3 19h4" />
          </symbol>
          <symbol id="processor-v2-i-leaf" viewBox="0 0 24 24">
            <path d="M11 20A7 7 0 0 1 4 13c0-6 6-9 16-9 0 10-3 16-9 16z" />
            <path d="M4 21c3-6 7-9 11-11" />
          </symbol>
          <symbol id="processor-v2-i-chef" viewBox="0 0 24 24">
            <path d="M6 13.9A4 4 0 0 1 7.2 6a5 5 0 0 1 9.6 0A4 4 0 0 1 18 13.9V20H6z" />
            <path d="M6 17h12" />
          </symbol>
          <symbol id="processor-v2-i-drop" viewBox="0 0 24 24">
            <path d="M12 2.7s7 7.3 7 12.3a7 7 0 0 1-14 0c0-5 7-12.3 7-12.3z" />
          </symbol>
          <symbol id="processor-v2-i-meat" viewBox="0 0 24 24">
            <path d="M4 14c0-5 5-10 10-10 4 0 7 3 7 7 0 3-2 6-5 6h-3c-2 0-3 3-6 3-2 0-3-2-3-6Z" />
            <path d="M9 12c1-3 4-5 7-5 2 0 3 2 2 4-.7 1.3-2 2-4 2s-3 3-5 2c-.9-.5-1-1.5 0-3Z" />
          </symbol>
          <symbol id="processor-v2-i-apple" viewBox="0 0 24 24">
            <path d="M12 7c-3-3-8-1-8 4 0 5 3 8 5 9 1 .5 2-.5 3-.5s2 1 3 .5c2-1 5-4 5-9 0-5-5-7-8-4Z" />
            <path d="M12 7c0-3 1-5 4-5M12 5c-1-2-2-3-4-3" />
          </symbol>
          <symbol id="processor-v2-i-garlic" viewBox="0 0 24 24">
            <path d="M10 3h4v5c3 2 6 4 6 8 0 4-4 5-8 5s-8-1-8-5c0-4 3-6 6-8V3Z" />
            <path d="M10 10c-3 4-3 8 0 10M14 10c3 4 3 8 0 10M12 10v11" />
          </symbol>
          <symbol id="processor-v2-i-box" viewBox="0 0 24 24">
            <path d="M21 8 12 3 3 8v8l9 5 9-5V8z" />
            <path d="m3 8 9 5 9-5M12 13v8" />
          </symbol>
          <symbol id="processor-v2-i-check" viewBox="0 0 24 24">
            <path d="m5 12 5 5L20 7" />
          </symbol>
          <symbol id="processor-v2-i-x" viewBox="0 0 24 24">
            <path d="M6 6l12 12M18 6 6 18" />
          </symbol>
          <symbol id="processor-v2-i-help" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="9" />
            <path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14" />
            <path d="M12 17h.01" />
          </symbol>
          <symbol id="processor-v2-i-steel" viewBox="0 0 24 24">
            <path d="M3 15 7 9h14l-4 6z" />
            <path d="M3 15v3h14v-3M17 18l4-6v3" />
          </symbol>
        </defs>
      </svg>

      <header className="pdp-hero">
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
            name="01-potencia-600w"
            alt="Processador Elétrico 600W em Aço Inox com 2 velocidades para carnes, legumes e temperos"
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
            <strong>2 Veloc.</strong>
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
            name="02-carne-moida-segundos"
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
        <h2>4 lâminas em aço inox para diferentes preparos</h2>
        <p>
          O conjunto de <strong>4 lâminas afiadas em alturas diferentes</strong> permite picar ou
          triturar ingredientes conforme a textura desejada.
        </p>
        <ul className="pdp-chips">
          <li>
            <svg className="ic" aria-hidden="true" focusable="false">
              <use href="#processor-v2-i-blade" />
            </svg>
            4 Lâminas inox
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
            name="03-versatilidade-laminas"
            alt="Versatilidade sem limites com 4 lâminas em aço inox para carnes, alho, legumes e frutas"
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
        <h2>2 velocidades no topo para acertar o ponto de cada receita</h2>
        <p>
          Com botões práticos de acionamento rápido na parte superior, você pode escolher a textura,
          desde um picado rústico para vinagrete até patês, purês e carnes bem moídas.
        </p>

        <div className="pdp-speeds">
          <div className="pdp-speed">
            <span className="pdp-speed__num">1</span>
            <strong>Velocidade 1</strong>
            <small>Alimentos macios: alho, cebola, ervas, frutas e tomate</small>
          </div>
          <div className="pdp-speed pdp-speed--strong">
            <span className="pdp-speed__num">2</span>
            <strong>Velocidade 2</strong>
            <small>Alimentos firmes: carnes, cenoura, gengibre e castanhas</small>
          </div>
        </div>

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
            name="06-inox-sus304-2l-3l"
            alt="Processador em Aço Inox SUS 304 disponível em 2L e 3L com 4 lâminas e descascador de alho"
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
              <strong>4 Lâminas</strong>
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
              <strong>2 Velocidades</strong>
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
            <dd>2 níveis de controle</dd>
          </div>
          <div>
            <dt>
              <svg className="ic" aria-hidden="true" focusable="false">
                <use href="#processor-v2-i-blade" />
              </svg>
              Lâminas
            </dt>
            <dd>4 lâminas em aço inox</dd>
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
            1x Motor 600W em aço inox com alça ergonômica e 2 velocidades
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
            1x Conjunto de 4 lâminas afiadas em aço inox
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
              <use href="#processor-v2-i-help" />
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
              <use href="#processor-v2-i-help" />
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
              <use href="#processor-v2-i-help" />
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
