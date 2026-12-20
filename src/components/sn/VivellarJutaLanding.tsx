import { ROOT_STOREFRONT_ID } from "@/lib/storefront-urls";
import "./vivellar-juta-landing.css";

const JUTA_PRODUCT_ID = "1d6eba60-6374-4d8e-b150-5f45800c0286";
const JUTA_SLUG = "gaveteiro-organizador-multiuso-3-gavetas";

export function isVivellarJutaLanding(
  storeId: string,
  productId: string,
  slug: string,
  editorPreview: boolean,
) {
  return (
    !editorPreview &&
    storeId === ROOT_STOREFRONT_ID &&
    productId === JUTA_PRODUCT_ID &&
    slug === JUTA_SLUG
  );
}

export function VivellarJutaLanding() {
  return (
    <article
      className="vivellar-juta-landing"
      data-editorial-section=""
      lang="pt-BR"
      aria-label="Gaveteiro Organizador Multiuso com 3 Gavetas – Linha Juta"
    >
      <div className="j-offer">
        <svg
          aria-hidden="true"
          viewBox="0 0 32 32"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.3"
          strokeLinejoin="round"
          strokeLinecap="round"
        >
          <rect x="3" y="11" width="26" height="6" rx="1.5" />
          <path d="M5 17v10a2 2 0 0 0 2 2h18a2 2 0 0 0 2-2V17M16 11v18M16 11C14 1 6 1 6 7q0 4 10 4C18 1 26 1 26 7q0 4-10 4Z" />
        </svg>
        <strong>Compre 1 e leve 2</strong>
      </div>
      <section className="j-hero">
        <div className="j-head">
          <div className="j-eyebrow">Gaveteiro • Linha Juta</div>
          <h2>
            Pouco espaço?
            <br />
            Muito para{" "}
            <span>
              organizar?
              <svg aria-hidden="true" viewBox="0 0 225 14" preserveAspectRatio="none">
                <path d="M1 11C53 1 152-3 222 7Q228 10 220 11C146 5 78 6 3 14Z" fill="#e7712e" />
              </svg>
            </span>
          </h2>
        </div>
        <img
          className="j-pic"
          alt="Compre 1 e leve 2. Linha Juta. Gaveteiros de chão cinza e preto com três gavetas."
          width="1254"
          height="1254"
          src="/product-landings/gaveteiro/oferta.webp"
          loading="lazy"
          decoding="async"
        />
        <div className="j-intro">
          <p>Roupas espalhadas, objetos acumulados e gavetas sempre cheias?</p>
          <p>
            Com o <strong>Gaveteiro Organizador Juta</strong>, aquele cantinho esquecido da sua casa
            se transforma em um espaço funcional, bonito e organizado.
          </p>
          <p className="j-tag">Tudo ao seu alcance, cada coisa em seu lugar.</p>
        </div>
      </section>
      <section className="j-wide j-life">
        <div className="j-copy">
          <h2>Chega de bagunça pela casa!</h2>
          <p>
            Imagine abrir uma gaveta e encontrar exatamente o que procura, sem precisar revirar
            tudo.
          </p>
          <p>
            São <strong>três gavetas espaçosas</strong> para organizar roupas, acessórios, produtos
            de higiene e aqueles pequenos objetos que nunca têm um lugar definido.
          </p>
        </div>
        <img
          className="j-pic"
          alt="Mulher guardando roupas no gaveteiro compacto com gavetas removíveis."
          width="1254"
          height="1254"
          src="/product-landings/gaveteiro/organizacao.webp"
          loading="lazy"
          decoding="async"
        />
        <ul className="j-perks">
          <li>
            <svg
              className="j-icon"
              aria-hidden="true"
              viewBox="0 0 64 64"
              width="52"
              height="52"
              fill="none"
              stroke="#623820"
              strokeWidth="2.1"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M8 27 21 13h35L45 27ZM45 27l11-14v22L45 50Z" fill="#ffcd92" />
              <path d="m16 24 8-8h26l-7 8Z" fill="#a34a1b" />
              <path d="M8 27h37v23H8Z" fill="#ff9947" />
              <path d="M8 27h37v5H8Z" fill="#ffdbab" />
              <path d="M22 30h10q0 6-5 6t-5-6Z" fill="#733517" />
              <path d="M15 18 5 28m0-7v7h7" transform="translate(-1 -7)" stroke="#b94809" />
              <path d="M14 44h25m-25-4h25" stroke="#ffcb86" />
            </svg>
            <div>
              <strong>Gavetas removíveis</strong>
              <span>Facilidade para organizar e limpar.</span>
            </div>
          </li>
          <li>
            <svg
              className="j-icon"
              aria-hidden="true"
              viewBox="0 0 64 64"
              width="52"
              height="52"
              fill="none"
              stroke="#623820"
              strokeWidth="2.1"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path
                d="M32 5Q21 13 10 13v16Q10 48 32 58Q54 48 54 29V13Q43 13 32 5Z"
                fill="#a8c086"
                stroke="#415531"
              />
              <path d="M32 11Q23 17 16 18v11q0 15 16 23Z" fill="#d4e4b7" stroke="none" />
              <path d="m21 31 7 7 15-16" stroke="#31482a" strokeWidth="4" />
              <path d="M49 6v8m-4-4h8" stroke="#b55413" />
            </svg>
            <div>
              <strong>Estrutura resistente</strong>
              <span>Preparada para o uso diário.</span>
            </div>
          </li>
          <li>
            <svg
              className="j-icon"
              aria-hidden="true"
              viewBox="0 0 64 64"
              width="52"
              height="52"
              fill="none"
              stroke="#623820"
              strokeWidth="2.1"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="17" y="8" width="31" height="48" rx="3" fill="#f4ae7e" />
              <path d="M20 13h25v11H20zm0 14h25v11H20zm0 14h25v11H20z" fill="#fff1d1" />
              <path d="M29 16h7m-7 14h7m-7 14h7" strokeWidth="3" />
              <path d="M1 32h12l-5-5m5 5-5 5m55-5H52l5-5m-5 5 5 5" stroke="#c05015" />
            </svg>
            <div>
              <strong>Design compacto</strong>
              <span>Aproveite melhor cada cantinho.</span>
            </div>
          </li>
          <li>
            <svg
              className="j-icon"
              aria-hidden="true"
              viewBox="0 0 64 64"
              width="52"
              height="52"
              fill="none"
              stroke="#623820"
              strokeWidth="2.1"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <g transform="rotate(-10 32 32)">
                <rect x="11" y="11" width="42" height="42" rx="4" fill="#f9dbab" />
                <path d="M17 7v50M27 7v50M37 7v50M47 7v50" stroke="#bb7845" strokeWidth="5" />
                <path d="M7 17h50M7 27h50M7 37h50M7 47h50" stroke="#85502b" strokeWidth="5" />
                <path
                  d="M17 13v8m0 12v8m10-18v8m0 12v8m10-38v8m0 12v8m10-18v8m0 12v8"
                  stroke="#dc9c5d"
                  strokeWidth="5"
                />
              </g>
            </svg>
            <div>
              <strong>Textura inspirada em juta</strong>
              <span>Um toque de elegância na decoração.</span>
            </div>
          </li>
        </ul>
      </section>
      <section className="j-split j-depth">
        <div className="j-copy">
          <div className="j-ruler" aria-hidden="true"></div>
          <h2>Pequeno por fora, espaçoso por dentro.</h2>
          <p>
            Cada gaveta possui <strong>17 cm de altura</strong>, oferecendo espaço para acomodar
            diferentes itens da sua rotina.
          </p>
          <p>
            Guarde toalhas, roupas íntimas, cosméticos e muito mais, mantendo tudo protegido da
            bagunça aparente.
          </p>
        </div>
        <img
          className="j-pic"
          alt="Gaveta inferior aberta com toalha e produtos de higiene no banheiro."
          width="1254"
          height="1254"
          src="/product-landings/gaveteiro/gavetas.webp"
          loading="lazy"
          decoding="async"
        />
      </section>
      <section className="j-wide j-rooms">
        <div className="j-copy">
          <h2>Um gaveteiro, várias possibilidades.</h2>
          <p>Do quarto à lavanderia, ele se adapta às necessidades da sua casa.</p>
        </div>
        <img
          className="j-pic"
          alt="Gaveteiro no escritório, no quarto, no banheiro e na lavanderia."
          width="1254"
          height="1254"
          src="/product-landings/gaveteiro/ambientes.webp"
          loading="lazy"
          decoding="async"
        />
        <ul className="j-uses">
          <li>
            <svg
              className="j-icon"
              aria-hidden="true"
              viewBox="0 0 64 64"
              width="52"
              height="52"
              fill="none"
              stroke="#623820"
              strokeWidth="2.1"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M10 36V17q0-5 5-5h34q5 0 5 5v19" fill="#ffc68e" />
              <rect x="14" y="21" width="16" height="12" rx="4" fill="white" />
              <rect x="34" y="21" width="16" height="12" rx="4" fill="white" />
              <path d="M5 41l5-10h44l5 10v8H5Z" fill="#ff9947" />
              <path d="M5 41h54M10 49v5m44-5v5" />
            </svg>
            <div>
              <strong>Quarto</strong>
              <span>Roupas íntimas, meias e acessórios.</span>
            </div>
          </li>
          <li>
            <svg
              className="j-icon"
              aria-hidden="true"
              viewBox="0 0 64 64"
              width="52"
              height="52"
              fill="none"
              stroke="#623820"
              strokeWidth="2.1"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M11 32V14q0-10 11-7l3 3" />
              <path d="m20 17 12-11 4 9-6 6Z" fill="#94c2bd" />
              <path d="M30 26v2m7-7 2 2m2-7 3 1" stroke="#367f82" />
              <path d="M7 32h50l-5 14q-2 5-7 5H19q-5 0-7-5Z" fill="#b7dcd7" />
              <rect x="4" y="30" width="56" height="6" rx="3" fill="white" />
              <path d="m18 51-3 5m31-5 3 5" />
            </svg>
            <div>
              <strong>Banheiro</strong>
              <span>Toalhas, cosméticos e produtos de higiene.</span>
            </div>
          </li>
          <li>
            <svg
              className="j-icon"
              aria-hidden="true"
              viewBox="0 0 64 64"
              width="52"
              height="52"
              fill="none"
              stroke="#623820"
              strokeWidth="2.1"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="13" y="9" width="38" height="25" rx="2" fill="#f7cb8c" />
              <path d="M19 26l7-7m-1 9 10-10" stroke="#fff4d9" />
              <path d="M29 34v6m6-6v6" />
              <path d="M5 40h54v6H5zm5 6v11m44-11v11" fill="#e58942" />
            </svg>
            <div>
              <strong>Escritório</strong>
              <span>Documentos, materiais e objetos pessoais.</span>
            </div>
          </li>
          <li>
            <svg
              className="j-icon"
              aria-hidden="true"
              viewBox="0 0 64 64"
              width="52"
              height="52"
              fill="none"
              stroke="#623820"
              strokeWidth="2.1"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="12" y="5" width="40" height="54" rx="5" fill="#f8e9d9" />
              <path d="M12 18h40M19 12h8m13 0h1m4 0h1" />
              <circle cx="32" cy="37" r="14" fill="white" />
              <path d="M22 36q4-4 10 0t10 0q-1 11-10 11T22 36Z" fill="#95c8c6" />
            </svg>
            <div>
              <strong>Lavanderia</strong>
              <span>Pregadores, panos e utensílios de limpeza.</span>
            </div>
          </li>
        </ul>
      </section>
      <section className="j-split j-mount">
        <div className="j-copy">
          <div className="j-mark">
            <svg
              className="j-icon"
              aria-hidden="true"
              viewBox="0 0 64 64"
              width="52"
              height="52"
              fill="none"
              stroke="#623820"
              strokeWidth="2.1"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="17" y="8" width="31" height="48" rx="3" fill="#f4ae7e" />
              <path d="M20 13h25v11H20zm0 14h25v11H20zm0 14h25v11H20z" fill="#fff1d1" />
              <path d="M29 16h7m-7 14h7m-7 14h7" strokeWidth="3" />
              <path d="M1 32h12l-5-5m5 5-5 5m55-5H52l5-5m-5 5 5 5" stroke="#c05015" />
            </svg>
          </div>
          <h2>Montou, encaixou, organizou!</h2>
          <p>Sem precisar furar paredes ou enfrentar montagens complicadas.</p>
          <p>
            O <strong>sistema de encaixe</strong> permite montar seu gaveteiro de maneira simples e
            prática. Depois, é só escolher o melhor cantinho e começar a organizar.
          </p>
        </div>
        <img
          className="j-pic"
          alt="Gaveteiro ao lado da máquina de lavar. Montagem por encaixe sem furar a parede."
          width="1254"
          height="1254"
          src="/product-landings/gaveteiro/montagem.webp"
          loading="lazy"
          decoding="async"
        />
      </section>
      <section className="j-split j-finish">
        <div className="j-copy">
          <h2>Organização que também decora.</h2>
          <p>
            Com acabamento inspirado na <strong>textura natural da juta</strong>, o gaveteiro
            combina praticidade com um visual moderno e elegante.
          </p>
          <p>
            Disponível nas cores <strong>cinza e preto</strong>, para combinar com o seu ambiente.
          </p>
          <div className="j-palette" aria-hidden="true">
            <i></i>
            <i></i>
          </div>
        </div>
        <img
          className="j-pic"
          alt="Textura inspirada em juta e medidas do gaveteiro e das gavetas."
          width="1254"
          height="1254"
          src="/product-landings/gaveteiro/medidas.webp"
          loading="lazy"
          decoding="async"
        />
      </section>
      <section className="j-spec">
        <h2>Conheça as medidas</h2>
        <div>
          <svg
            viewBox="0 0 320 290"
            className="j-diagram"
            aria-hidden="true"
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
            stroke="#634632"
            strokeWidth="1.6"
          >
            <defs>
              <pattern id="vivellar-juta-weave" width="4" height="4" patternUnits="userSpaceOnUse">
                <rect width="4" height="4" fill="#dcc8b3" />
                <path d="M0 0H4M0 0V4" stroke="#a18368" strokeWidth=".75" />
              </pattern>
            </defs>
            <path d="M87 44 144 15 245 15 188 44Z" fill="#f7ede2" />
            <path d="M188 44 245 15V204L188 234Z" fill="#bc9b7d" />
            <rect x="87" y="44" width="101" height="190" fill="#efe4d7" />
            <g transform="translate(0 0)">
              <path d="M195 49 238 27v51l-43 23Z" fill="url(#vivellar-juta-weave)" />
              <rect x="95" y="53" width="85" height="52" rx="5" fill="url(#vivellar-juta-weave)" />
              <path d="M95 53h85v7H95Z" fill="#fff3e5" />
              <path d="M123 60h29l-3 6q-1 2-4 2h-15q-3 0-4-2Z" fill="#704b36" />
            </g>
            <g transform="translate(0 61)">
              <path d="M195 49 238 27v51l-43 23Z" fill="url(#vivellar-juta-weave)" />
              <rect x="95" y="53" width="85" height="52" rx="5" fill="url(#vivellar-juta-weave)" />
              <path d="M95 53h85v7H95Z" fill="#fff3e5" />
              <path d="M123 60h29l-3 6q-1 2-4 2h-15q-3 0-4-2Z" fill="#704b36" />
            </g>
            <g transform="translate(0 122)">
              <path d="M195 49 238 27v51l-43 23Z" fill="url(#vivellar-juta-weave)" />
              <rect x="95" y="53" width="85" height="52" rx="5" fill="url(#vivellar-juta-weave)" />
              <path d="M95 53h85v7H95Z" fill="#fff3e5" />
              <path d="M123 60h29l-3 6q-1 2-4 2h-15q-3 0-4-2Z" fill="#704b36" />
            </g>
            <g stroke="#bc5624" strokeWidth="1.4">
              <path d="M62 44v190m-6-190h12m-12 190h12M87 254h101m-101-6v12m101-12v12m13-12 57-30m-60 25 6 10m51-40 6 10" />
            </g>
            <g
              stroke="none"
              fill="#73371b"
              style={{ font: "700 15px Manrope, sans-serif" }}
              textAnchor="middle"
            >
              <text x="137" y="276">
                30 cm
              </text>
              <text transform="translate(49 139) rotate(-90)">62 cm</text>
              <text transform="translate(242 251) rotate(-27)">40 cm</text>
            </g>
          </svg>
          <dl>
            <div>
              <dt>Altura</dt>
              <dd>62 cm</dd>
            </div>
            <div>
              <dt>Largura</dt>
              <dd>30 cm</dd>
            </div>
            <div>
              <dt>Profundidade</dt>
              <dd>40 cm</dd>
            </div>
            <div>
              <dt>Medidas das gavetas</dt>
              <dd>27 × 39 × 17 cm</dd>
            </div>
            <div>
              <dt>Quantidade de gavetas</dt>
              <dd>3</dd>
            </div>
          </dl>
        </div>
      </section>
      <section className="j-faq">
        <h2>Dúvidas frequentes</h2>
        <dl>
          <div>
            <dt>As gavetas são removíveis?</dt>
            <dd>Sim. Você pode retirá-las para facilitar a organização e a limpeza.</dd>
          </div>
          <div>
            <dt>Preciso furar a parede?</dt>
            <dd>Não. O gaveteiro é de chão e possui montagem por encaixe.</dd>
          </div>
          <div>
            <dt>Posso utilizar no banheiro?</dt>
            <dd>Sim. É uma opção para organizar toalhas, cosméticos e itens de higiene pessoal.</dd>
          </div>
          <div>
            <dt>Ele ocupa muito espaço?</dt>
            <dd>Não. Sua base mede apenas 30 × 40 cm, ideal para aproveitar espaços pequenos.</dd>
          </div>
        </dl>
      </section>
      <section className="j-final">
        <div className="j-mark">
          <svg
            className="j-icon"
            aria-hidden="true"
            viewBox="0 0 64 64"
            width="52"
            height="52"
            fill="none"
            stroke="#623820"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M10 30 32 9l22 21v25H10Z" fill="#fff0d9" />
            <path d="M4 31 32 5l28 26-5 4-23-21L9 35Z" fill="#fc9240" />
            <path d="M26 55V38h12v17" fill="#fbb27f" />
            <path d="M32 25q-8-6-7 1 0 3 7 7 7-4 7-7 1-7-7-1Z" fill="#ea6825" stroke="none" />
          </svg>
        </div>
        <h2>Sua casa merece essa praticidade.</h2>
        <p>
          Menos objetos espalhados, mais espaço disponível e a satisfação de ver tudo organizado.
        </p>
        <p className="j-tag">Transforme aquele cantinho da sua casa hoje mesmo.</p>
      </section>
    </article>
  );
}
