import { useEffect, useRef } from "react";
import { preinit } from "react-dom";
import sectionStyles from "./vivellar-juta2-landing.css?url&no-inline";
const ASSETS = "/product-landings/gaveteiro-juta-2";
function JutaArt({ name, alt, width }: { name: string; alt: string; width: number }) {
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
/** The supplied silent demonstration starts only in view, never on page entry.
 * Native controls remain available for slow connections and reduced motion. */
function JutaDemo() {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video = ref.current;
    if (!video || typeof IntersectionObserver !== "function") return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const network = (
      navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }
    ).connection;
    if (motion.matches || network?.saveData || /^(slow-)?2g$/.test(network?.effectiveType ?? ""))
      return;
    let visible = false;
    let manuallyPaused = false;
    let autoPausing = false;
    let disposed = false;
    const sync = () => {
      if (disposed) return;
      if (!visible || document.hidden || motion.matches) {
        if (!video.paused) {
          autoPausing = true;
          video.pause();
        }
      } else if (!manuallyPaused && video.paused) {
        video.muted = true;
        void video.play().catch(() => {
          /* native controls remain available */
        });
      }
    };
    const pause = () => {
      if (!autoPausing && visible && !document.hidden && !motion.matches) manuallyPaused = true;
      autoPausing = false;
    };
    const play = () => {
      manuallyPaused = false;
      autoPausing = false;
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = !!entry?.isIntersecting && entry.intersectionRatio >= 0.25;
        sync();
      },
      { threshold: 0.25 },
    );
    video.addEventListener("pause", pause);
    video.addEventListener("play", play);
    document.addEventListener("visibilitychange", sync);
    motion.addEventListener("change", sync);
    observer.observe(video);
    return () => {
      disposed = true;
      observer.disconnect();
      video.removeEventListener("pause", pause);
      video.removeEventListener("play", play);
      document.removeEventListener("visibilitychange", sync);
      motion.removeEventListener("change", sync);
      video.pause();
    };
  }, []);
  return (
    <video
      ref={ref}
      src={`${ASSETS}/video-demonstracao.mp4`}
      poster={`${ASSETS}/01-gaveteiro-juta-480.webp`}
      width={480}
      height={854}
      preload="none"
      muted
      loop
      playsInline
      controls
      aria-label="Demonstração do gaveteiro organizador sendo preenchido com produtos de higiene e cosméticos"
    />
  );
}
export function VivellarJuta2Landing() {
  preinit(sectionStyles, { as: "style", precedence: "storefront-description" });
  return (
    <article
      className="vivellar-juta2-desc"
      data-editorial-section=""
      lang="pt-BR"
      aria-label="Descrição do gaveteiro Linha Juta"
    >
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
        <defs>
          <symbol id="juta2-i-drawer" viewBox="0 0 24 24">
            <rect x="3" y="3" width="18" height="18" rx="2" />
            <path d="M3 9h18M3 15h18M10 6h4M10 12h4M10 18h4" />
          </symbol>
          <symbol id="juta2-i-puzzle" viewBox="0 0 24 24">
            <path d="M4 7h3a2 2 0 1 1 4 0h3v3a2 2 0 1 1 0 4v3h-3a2 2 0 1 0-4 0H4v-3a2 2 0 1 0 0-4V7z" />
          </symbol>
          <symbol id="juta2-i-shield" viewBox="0 0 24 24">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            <path d="m9 12 2 2 4-4" />
          </symbol>
          <symbol id="juta2-i-sparkle" viewBox="0 0 24 24">
            <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6" />
          </symbol>
          <symbol id="juta2-i-home" viewBox="0 0 24 24">
            <path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1V10z" />
          </symbol>
          <symbol id="juta2-i-drop" viewBox="0 0 24 24">
            <path d="M12 2.7s7 7.3 7 12.3a7 7 0 0 1-14 0c0-5 7-12.3 7-12.3z" />
          </symbol>
          <symbol id="juta2-i-move" viewBox="0 0 24 24">
            <path d="M5 12h14M15 8l4 4-4 4M9 8l-4 4 4 4" />
          </symbol>
          <symbol id="juta2-i-ruler" viewBox="0 0 24 24">
            <path d="M3 15 15 3l6 6L9 21l-6-6z" />
            <path d="m9 9 2 2M12 6l2 2M6 12l2 2" />
          </symbol>
          <symbol id="juta2-i-briefcase" viewBox="0 0 24 24">
            <rect x="3" y="7" width="18" height="13" rx="2" />
            <path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18" />
          </symbol>
          <symbol id="juta2-i-bed" viewBox="0 0 24 24">
            <path d="M3 7v11M21 11v7M3 15h18M3 11h14a4 4 0 0 1 4 4" />
            <circle cx="7" cy="9" r="1.5" />
          </symbol>
          <symbol id="juta2-i-layers" viewBox="0 0 24 24">
            <path d="m12 2 9 5-9 5-9-5 9-5z" />
            <path d="m3 12 9 5 9-5M3 17l9 5 9-5" />
          </symbol>
          <symbol id="juta2-i-box" viewBox="0 0 24 24">
            <path d="M21 8 12 3 3 8v8l9 5 9-5V8z" />
            <path d="m3 8 9 5 9-5M12 13v8" />
          </symbol>
          <symbol id="juta2-i-check" viewBox="0 0 24 24">
            <path d="m5 12 5 5L20 7" />
          </symbol>
          <symbol id="juta2-i-x" viewBox="0 0 24 24">
            <path d="M6 6l12 12M18 6 6 18" />
          </symbol>
          <symbol id="juta2-i-help" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="9" />
            <path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14" />
            <path d="M12 17h.01" />
          </symbol>
          <symbol id="juta2-i-clock" viewBox="0 0 24 24">
            <circle cx="12" cy="12" r="9" />
            <path d="M12 7v5l3 2" />
          </symbol>
        </defs>
      </svg>

      <header className="pdp-hero">
        <h2 className="pdp-title">
          Sua casa organizada <span className="pdp-hl">com praticidade</span> — sem bagunça aparente
          e sem furar a parede!
        </h2>

        <p className="pdp-lead">
          Sabe aquela sensação cansativa de olhar para o banheiro, a lavanderia, o quarto ou o
          escritório e ver <strong>objetos espalhados por falta de espaço?</strong> O{" "}
          <strong>Gaveteiro de Chão 3 Gavetas Juta</strong> transforma qualquer cantinho esquecido
          em organização inteligente, com <strong>acabamento moderno inspirado em juta</strong> que
          valoriza a decoração do ambiente.
        </p>

        <figure className="pdp-media pdp-media--video">
          <JutaDemo />
        </figure>

        <ul className="pdp-trust">
          <li>
            <span className="pdp-trust__ic">
              <svg className="ic">
                <use href="#juta2-i-drawer" />
              </svg>
            </span>
            <strong>3 Gavetas</strong>
            <small>Profundas</small>
          </li>
          <li>
            <span className="pdp-trust__ic">
              <svg className="ic">
                <use href="#juta2-i-puzzle" />
              </svg>
            </span>
            <strong>Sem furar</strong>
            <small>Encaixe fácil</small>
          </li>
          <li>
            <span className="pdp-trust__ic">
              <svg className="ic">
                <use href="#juta2-i-drop" />
              </svg>
            </span>
            <strong>Lavável</strong>
            <small>Fácil de limpar</small>
          </li>
          <li>
            <span className="pdp-trust__ic">
              <svg className="ic">
                <use href="#juta2-i-home" />
              </svg>
            </span>
            <strong>Multiuso</strong>
            <small>Toda a casa</small>
          </li>
        </ul>
      </header>

      <section className="pdp-block">
        <div className="pdp-block__head">
          <span className="pdp-badge">
            <svg className="ic">
              <use href="#juta2-i-puzzle" />
            </svg>
          </span>
          <span className="pdp-eyebrow">Zero sujeira na montagem</span>
        </div>
        <h2>Montou, encaixou, organizou — sem furadeira e sem ferramentas</h2>
        <p>
          Mora em imóvel alugado ou não quer arriscar trincar azulejos? Com{" "}
          <strong>sistema de encaixe intuitivo e firme</strong>, você monta o gaveteiro em poucos
          minutos usando apenas as mãos. É só encaixar e já sair organizando — inclusive
          aproveitando o tampo superior para apoiar plantas, sabonetes ou cestos.
        </p>
        <ul className="pdp-chips">
          <li>
            <svg className="ic">
              <use href="#juta2-i-puzzle" />
            </svg>
            Encaixe intuitivo
          </li>
          <li>
            <svg className="ic">
              <use href="#juta2-i-move" />
            </svg>
            Desliza suave
          </li>
          <li>
            <svg className="ic">
              <use href="#juta2-i-clock" />
            </svg>
            Pronto em minutos
          </li>
        </ul>
        <figure className="pdp-media">
          <JutaArt
            name="02-montou-encaixou"
            alt="Montou, encaixou, organizou — ideal para ganhar espaço sem furar parede"
            width={1254}
          />
        </figure>
      </section>

      <section className="pdp-block">
        <div className="pdp-block__head">
          <span className="pdp-badge">
            <svg className="ic">
              <use href="#juta2-i-drawer" />
            </svg>
          </span>
          <span className="pdp-eyebrow">Espaço de verdade</span>
        </div>
        <h2>Gavetas grandes e profundas para dar fim à bagunça aparente</h2>
        <p>
          Chega de gavetinhas rasas onde nada cabe. Cada gaveta oferece{" "}
          <strong>17 cm de altura por 39 cm de profundidade</strong>, acomodando toalhas enroladas,
          cosméticos, frascos de limpeza, roupas dobradas ou materiais de escritório — tudo
          protegido da poeira e fora da vista.
        </p>
        <ul className="pdp-chips">
          <li>
            <svg className="ic">
              <use href="#juta2-i-ruler" />
            </svg>
            17 cm de altura
          </li>
          <li>
            <svg className="ic">
              <use href="#juta2-i-layers" />
            </svg>
            39 cm de fundo
          </li>
          <li>
            <svg className="ic">
              <use href="#juta2-i-sparkle" />
            </svg>
            Visual limpo
          </li>
        </ul>
        <figure className="pdp-media">
          <JutaArt
            name="03-gavetas-profundas"
            alt="Gavetas grandes e profundas guardando toalhas e cosméticos sem bagunça aparente"
            width={1254}
          />
        </figure>
      </section>

      <section className="pdp-block">
        <div className="pdp-block__head">
          <span className="pdp-badge">
            <svg className="ic">
              <use href="#juta2-i-move" />
            </svg>
          </span>
          <span className="pdp-eyebrow">Praticidade no dia a dia</span>
        </div>
        <h2>Gavetas 100% removíveis: muito mais fácil de organizar e limpar</h2>
        <p>
          Diferente de móveis fixos pesados, cada gaveta sai por completo da estrutura. Você pode
          levar a gaveta até a cama para dobrar roupas com calma, reorganizar objetos em segundos ou
          lavar tudo facilmente com água e sabão neutro.
        </p>
        <ul className="pdp-chips">
          <li>
            <svg className="ic">
              <use href="#juta2-i-move" />
            </svg>
            100% removíveis
          </li>
          <li>
            <svg className="ic">
              <use href="#juta2-i-drop" />
            </svg>
            Fácil de limpar
          </li>
          <li>
            <svg className="ic">
              <use href="#juta2-i-shield" />
            </svg>
            Estrutura firme
          </li>
        </ul>
        <figure className="pdp-media">
          <JutaArt
            name="04-gavetas-removiveis"
            alt="Gaveteiro organizador com gavetas removíveis práticas e fáceis de retirar"
            width={1254}
          />
        </figure>
      </section>

      <section className="pdp-block">
        <div className="pdp-block__head">
          <span className="pdp-badge">
            <svg className="ic">
              <use href="#juta2-i-home" />
            </svg>
          </span>
          <span className="pdp-eyebrow">Versatilidade total</span>
        </div>
        <h2>Um único móvel que se encaixa em qualquer cômodo da casa</h2>
        <p>
          Por ser compacto por fora, resistente à umidade e ter visual clean, ele funciona
          perfeitamente onde você mais precisa ganhar espaço hoje — e pode mudar de cômodo sempre
          que quiser.
        </p>

        <ul className="pdp-envs">
          <li>
            <svg className="ic">
              <use href="#juta2-i-briefcase" />
            </svg>
            <strong>Escritório</strong>
            <small>Cabos e papéis</small>
          </li>
          <li>
            <svg className="ic">
              <use href="#juta2-i-bed" />
            </svg>
            <strong>Quarto</strong>
            <small>Roupas e itens</small>
          </li>
          <li>
            <svg className="ic">
              <use href="#juta2-i-drop" />
            </svg>
            <strong>Banheiro</strong>
            <small>Toalhas e cremes</small>
          </li>
          <li>
            <svg className="ic">
              <use href="#juta2-i-home" />
            </svg>
            <strong>Lavanderia</strong>
            <small>Produtos e panos</small>
          </li>
        </ul>

        <figure className="pdp-media">
          <JutaArt
            name="05-ambientes-multiuso"
            alt="Várias formas de organizar: escritório, quarto, banheiro e lavanderia multiuso"
            width={1254}
          />
        </figure>
      </section>

      <section className="pdp-block">
        <div className="pdp-block__head">
          <span className="pdp-badge">
            <svg className="ic">
              <use href="#juta2-i-ruler" />
            </svg>
          </span>
          <span className="pdp-eyebrow">Design &amp; Dimensões</span>
        </div>
        <h2>Textura inspirada em juta com medidas pensadas para caber em qualquer cantinho</h2>
        <p>
          O relevo trançado inspirado em fibras naturais traz o charme de um móvel decorativo, com
          toda a durabilidade e leveza do polipropileno reforçado —{" "}
          <strong>fácil de limpar e prático para a rotina</strong>.
        </p>

        <div className="pdp-dims">
          <div className="pdp-dim pdp-dim--dark">
            <span className="pdp-dim__tag">Gaveteiro montado</span>
            <div className="pdp-dim__vals">
              <div>
                <strong>62 cm</strong>
                <small>Altura</small>
              </div>
              <div>
                <strong>30 cm</strong>
                <small>Largura</small>
              </div>
              <div>
                <strong>40 cm</strong>
                <small>Fundo</small>
              </div>
            </div>
          </div>
          <div className="pdp-dim pdp-dim--warm">
            <span className="pdp-dim__tag">Cada gaveta (3x)</span>
            <div className="pdp-dim__vals">
              <div>
                <strong>17 cm</strong>
                <small>Altura</small>
              </div>
              <div>
                <strong>27 cm</strong>
                <small>Largura</small>
              </div>
              <div>
                <strong>39 cm</strong>
                <small>Fundo</small>
              </div>
            </div>
          </div>
        </div>

        <figure className="pdp-media">
          <JutaArt
            name="06-medidas-textura-juta"
            alt="Textura inspirada em juta e medidas exatas do gaveteiro (62x40x30 cm) e das gavetas (17x39x27 cm)"
            width={1254}
          />
        </figure>
      </section>

      <section className="pdp-section">
        <h2 className="pdp-section__title">Compare características na hora de escolher</h2>
        <div className="pdp-compare">
          <div className="pdp-compare__col pdp-compare__col--bad">
            <h3>Organizadores comuns</h3>
            <ul>
              <li>
                <svg className="ic">
                  <use href="#juta2-i-x" />
                </svg>
                Visual básico
              </li>
              <li>
                <svg className="ic">
                  <use href="#juta2-i-x" />
                </svg>
                Materiais que podem exigir cuidados com a umidade
              </li>
              <li>
                <svg className="ic">
                  <use href="#juta2-i-x" />
                </svg>
                Alguns modelos exigem ferramentas
              </li>
            </ul>
          </div>
          <div className="pdp-compare__col pdp-compare__col--good">
            <h3>Gaveteiro Linha Juta</h3>
            <ul>
              <li>
                <svg className="ic">
                  <use href="#juta2-i-check" />
                </svg>
                Textura juta moderna e elegante
              </li>
              <li>
                <svg className="ic">
                  <use href="#juta2-i-check" />
                </svg>
                Fácil de limpar
              </li>
              <li>
                <svg className="ic">
                  <use href="#juta2-i-check" />
                </svg>
                Montou, encaixou, organizou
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
              <svg className="ic">
                <use href="#juta2-i-drawer" />
              </svg>
            </span>
            <div>
              <strong>Gavetas fundas</strong>
              <small>Mais espaço interno</small>
            </div>
          </div>
          <div className="pdp-benefit">
            <span className="pdp-benefit__ic">
              <svg className="ic">
                <use href="#juta2-i-puzzle" />
              </svg>
            </span>
            <div>
              <strong>Sem furar parede</strong>
              <small>Encaixe intuitivo</small>
            </div>
          </div>
          <div className="pdp-benefit">
            <span className="pdp-benefit__ic">
              <svg className="ic">
                <use href="#juta2-i-move" />
              </svg>
            </span>
            <div>
              <strong>Removíveis</strong>
              <small>Fácil de limpar</small>
            </div>
          </div>
          <div className="pdp-benefit">
            <span className="pdp-benefit__ic">
              <svg className="ic">
                <use href="#juta2-i-drop" />
              </svg>
            </span>
            <div>
              <strong>Anti-umidade</strong>
              <small>Ideal p/ banheiro</small>
            </div>
          </div>
          <div className="pdp-benefit">
            <span className="pdp-benefit__ic">
              <svg className="ic">
                <use href="#juta2-i-sparkle" />
              </svg>
            </span>
            <div>
              <strong>Textura Juta</strong>
              <small>Design moderno</small>
            </div>
          </div>
          <div className="pdp-benefit">
            <span className="pdp-benefit__ic">
              <svg className="ic">
                <use href="#juta2-i-shield" />
              </svg>
            </span>
            <div>
              <strong>Resistente</strong>
              <small>Feito para durar</small>
            </div>
          </div>
        </div>
      </section>

      <section className="pdp-section">
        <h2 className="pdp-section__title">Especificações técnicas</h2>
        <dl className="pdp-specs">
          <div>
            <dt>
              <svg className="ic">
                <use href="#juta2-i-sparkle" />
              </svg>
              Acabamento
            </dt>
            <dd>Textura inspirada em juta</dd>
          </div>
          <div>
            <dt>
              <svg className="ic">
                <use href="#juta2-i-shield" />
              </svg>
              Material
            </dt>
            <dd>Polipropileno resistente</dd>
          </div>
          <div>
            <dt>
              <svg className="ic">
                <use href="#juta2-i-ruler" />
              </svg>
              Gaveteiro
            </dt>
            <dd>62 (A) × 30 (L) × 40 (P) cm</dd>
          </div>
          <div>
            <dt>
              <svg className="ic">
                <use href="#juta2-i-drawer" />
              </svg>
              Cada gaveta
            </dt>
            <dd>17 (A) × 27 (L) × 39 (P) cm</dd>
          </div>
          <div>
            <dt>
              <svg className="ic">
                <use href="#juta2-i-puzzle" />
              </svg>
              Montagem
            </dt>
            <dd>Encaixe (sem ferramentas)</dd>
          </div>
        </dl>
      </section>

      <section className="pdp-section pdp-section--soft">
        <h2 className="pdp-section__title">
          <svg className="ic ic--title">
            <use href="#juta2-i-box" />
          </svg>
          Itens apresentados com o produto
        </h2>
        <ul className="pdp-box-list">
          <li>
            <svg className="ic">
              <use href="#juta2-i-check" />
            </svg>
            Estrutura completa de encaixe com base e tampo superior
          </li>
          <li>
            <svg className="ic">
              <use href="#juta2-i-check" />
            </svg>
            3 gavetas grandes e removíveis com textura inspirada em juta
          </li>
          <li>
            <svg className="ic">
              <use href="#juta2-i-check" />
            </svg>
            Quantidade de gaveteiros conforme o kit escolhido acima
          </li>
        </ul>
      </section>

      <section className="pdp-section">
        <h2 className="pdp-section__title">Dúvidas frequentes</h2>

        <div className="pdp-faq">
          <span className="pdp-faq__ic">
            <svg className="ic">
              <use href="#juta2-i-help" />
            </svg>
          </span>
          <div>
            <h3>Precisa de ferramentas ou parafusos para montar?</h3>
            <p>
              Não! O sistema de encaixe é totalmente intuitivo — você monta em poucos minutos usando
              apenas as mãos, sem furar a parede.
            </p>
          </div>
        </div>

        <div className="pdp-faq">
          <span className="pdp-faq__ic">
            <svg className="ic">
              <use href="#juta2-i-help" />
            </svg>
          </span>
          <div>
            <h3>Posso usar no banheiro ou na lavanderia? Estraga com umidade?</h3>
            <p>
              O acabamento inspirado em juta é fácil de limpar. Siga os cuidados de uso e limpeza
              indicados pelo fornecedor.
            </p>
          </div>
        </div>

        <div className="pdp-faq">
          <span className="pdp-faq__ic">
            <svg className="ic">
              <use href="#juta2-i-help" />
            </svg>
          </span>
          <div>
            <h3>As gavetas saem completamente da estrutura?</h3>
            <p>
              Sim! Todas as 3 gavetas são 100% removíveis, facilitando tanto para organizar roupas e
              objetos quanto para fazer a limpeza.
            </p>
          </div>
        </div>
      </section>

      <footer className="pdp-closing">
        <span className="pdp-closing__ic">
          <svg className="ic">
            <use href="#juta2-i-home" />
          </svg>
        </span>
        <p className="pdp-closing__title">
          Deixe cada cantinho da sua casa bonito e organizado hoje mesmo.
        </p>
        <p>
          Escolha o seu kit nas opções acima e garanta o seu{" "}
          <strong>Gaveteiro Organizador 3 Gavetas Linha Juta</strong>!
        </p>
      </footer>
    </article>
  );
}
