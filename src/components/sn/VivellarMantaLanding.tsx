import { preinit } from "react-dom";
import sectionStyles from "./vivellar-manta-landing.css?url&no-inline";

const ASSETS = "/product-landings/manta-sofa";

function MantaArt({ name, alt }: { name: string; alt: string }) {
  return <img
    src={`${ASSETS}/${name}-720.webp`}
    srcSet={[480, 720, 1024].map(width => `${ASSETS}/${name}-${width}.webp ${width}w`).join(", ")}
    sizes="auto, (min-width: 1024px) 580px, calc(100vw - 64px)"
    width={1024} height={1024} alt={alt} loading="lazy" decoding="async"
  />;
}

export function VivellarMantaLanding({ showSmallSize = false }: { showSmallSize?: boolean }) {
  preinit(sectionStyles, { as: "style", precedence: "storefront-description" });
  return (
    <article className="vivellar-manta-desc" data-editorial-section="" lang="pt-BR" aria-labelledby="vivellar-manta-titulo">
<svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
    <defs>
      <symbol id="manta-i-shield" viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></symbol>
      <symbol id="manta-i-sparkle" viewBox="0 0 24 24"><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/></symbol>
      <symbol id="manta-i-paw" viewBox="0 0 24 24"><circle cx="7" cy="9" r="2"/><circle cx="12" cy="6.5" r="2"/><circle cx="17" cy="9" r="2"/><path d="M8 17c0-2.5 2-4 4-4s4 1.5 4 4c0 1.5-1.2 2.5-2.6 2.5-.6 0-1-.3-1.4-.3s-.8.3-1.4.3C9.2 19.5 8 18.5 8 17z"/></symbol>
      <symbol id="manta-i-washer" viewBox="0 0 24 24"><rect x="4" y="2" width="16" height="20" rx="2"/><path d="M4 7h16"/><circle cx="12" cy="14" r="4"/><circle cx="8" cy="4.5" r=".7"/><circle cx="11" cy="4.5" r=".7"/></symbol>
      <symbol id="manta-i-feather" viewBox="0 0 24 24"><path d="M20.2 3.8a6 6 0 0 0-8.5 0L5 10.5V19h8.5l6.7-6.7a6 6 0 0 0 0-8.5z"/><path d="M16 8 3 21"/></symbol>
      <symbol id="manta-i-layers" viewBox="0 0 24 24"><path d="m12 2 9 5-9 5-9-5 9-5z"/><path d="m3 12 9 5 9-5M3 17l9 5 9-5"/></symbol>
      <symbol id="manta-i-sofa" viewBox="0 0 24 24"><path d="M4 11V7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4"/><path d="M2 11a2 2 0 0 1 4 0v2h12v-2a2 2 0 0 1 4 0v5a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-5z"/><path d="M5 18v2M19 18v2"/></symbol>
      <symbol id="manta-i-ruler" viewBox="0 0 24 24"><path d="M3 15 15 3l6 6L9 21l-6-6z"/><path d="m9 9 2 2M12 6l2 2M6 12l2 2"/></symbol>
      <symbol id="manta-i-palette" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><circle cx="9" cy="10" r="1"/><circle cx="12" cy="8" r="1"/><circle cx="15" cy="10" r="1"/><circle cx="15" cy="14" r="1"/></symbol>
      <symbol id="manta-i-heart" viewBox="0 0 24 24"><path d="M12 21s-8-5-8-11a5 5 0 0 1 8-3.9A5 5 0 0 1 20 10c0 6-8 11-8 11z"/></symbol>
      <symbol id="manta-i-home" viewBox="0 0 24 24"><path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1V10z"/></symbol>
      <symbol id="manta-i-clock" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></symbol>
      <symbol id="manta-i-drop" viewBox="0 0 24 24"><path d="M12 2.7s7 7.3 7 12.3a7 7 0 0 1-14 0c0-5 7-12.3 7-12.3z"/></symbol>
      <symbol id="manta-i-check" viewBox="0 0 24 24"><path d="m5 12 5 5L20 7"/></symbol>
      <symbol id="manta-i-x" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></symbol>
      <symbol id="manta-i-help" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6V14"/><path d="M12 17h.01"/></symbol>
      <symbol id="manta-i-box" viewBox="0 0 24 24"><path d="M21 8 12 3 3 8v8l9 5 9-5V8z"/><path d="m3 8 9 5 9-5M12 13v8"/></symbol>
    </defs>
  </svg>
<header className="pdp-hero">
      <span className="pdp-kicker">KING COMFORT • PROTEÇÃO &amp; DECORAÇÃO</span>

      <h2 id="vivellar-manta-titulo" className="pdp-title">
        Renove e proteja o seu sofá <span className="pdp-hl">em segundos</span> — com elegância e aconchego!
      </h2>

      <p className="pdp-lead">
        Seu sofá já está mostrando sinais do uso diário, manchas difíceis ou você vive com medo de estragar um sofá novo por causa de pets, crianças e visitas? A <strong>Manta Protetora para Sofá King Comfort</strong> cobre <strong>assento, encosto e braços</strong> com caimento elegante — transformando o visual da sala sem precisar gastar com reforma ou troca de estofado.
      </p>

      <figure className="pdp-media pdp-media--hero">
        <MantaArt name="01-protecao-completa" alt="Manta Protetora para Sofá King Comfort — Proteção completa que cobre assento, encosto e braços" />
      </figure>


      <ul className="pdp-trust">
        <li>
          <span className="pdp-trust__ic"><svg aria-hidden="true" focusable="false" className="ic"><use href="#manta-i-shield"/></svg></span>
          <strong>Proteção</strong>
          <small>Assento e braços</small>
        </li>
        <li>
          <span className="pdp-trust__ic"><svg aria-hidden="true" focusable="false" className="ic"><use href="#manta-i-paw"/></svg></span>
          <strong>Pet Friendly</strong>
          <small>Ideal p/ pets</small>
        </li>
        <li>
          <span className="pdp-trust__ic"><svg aria-hidden="true" focusable="false" className="ic"><use href="#manta-i-washer"/></svg></span>
          <strong>Lavável</strong>
          <small>Na máquina</small>
        </li>
        <li>
          <span className="pdp-trust__ic"><svg aria-hidden="true" focusable="false" className="ic"><use href="#manta-i-palette"/></svg></span>
          <strong>2 Cores</strong>
          <small>Cinza e Preto</small>
        </li>
      </ul>
    </header>


    <section className="pdp-block">
      <div className="pdp-block__head">
        <span className="pdp-badge"><svg aria-hidden="true" focusable="false" className="ic"><use href="#manta-i-paw"/></svg></span>
        <span className="pdp-eyebrow">Feita para a vida real</span>
      </div>
      <h2>Aproveite seu sofá com a família e os pets sem estresse</h2>
      <p>
        Nada de ficar proibindo seu cachorro ou gato de subir no sofá, nem se preocupar a cada xícara de café. A <strong>trama encorpada e resistente</strong> cria uma barreira elegante contra pelos, sujeirinhas e o desgaste natural do dia a dia, ajudando a preservar o estofado original.
      </p>
      <ul className="pdp-chips">
        <li><svg aria-hidden="true" focusable="false" className="ic"><use href="#manta-i-paw"/></svg>Casa com pets</li>
        <li><svg aria-hidden="true" focusable="false" className="ic"><use href="#manta-i-shield"/></svg>Preserva o sofá</li>
        <li><svg aria-hidden="true" focusable="false" className="ic"><use href="#manta-i-sparkle"/></svg>Mais praticidade</li>
      </ul>
      <figure className="pdp-media">
        <MantaArt name="05-protecao-pets" alt="Mais proteção no uso diário — ideal para casas com pets preservando o sofá" />
      </figure>
    </section>


    <section className="pdp-block">
      <div className="pdp-block__head">
        <span className="pdp-badge"><svg aria-hidden="true" focusable="false" className="ic"><use href="#manta-i-layers"/></svg></span>
        <span className="pdp-eyebrow">Acabamento artesanal</span>
      </div>
      <h2>Textura tecida com padronagem marcante e franjas elegantes</h2>
      <p>
        Esqueça aquelas capas simples de elástico que enrugam e deixam a sala com cara de improviso. O <strong>King Comfort</strong> tem <strong>tecido encorpado com desenho em relevo e franjas delicadas</strong> nas bordas — parece uma peça de decoração de revista, pensada nos mínimos detalhes.
      </p>
      <ul className="pdp-chips">
        <li><svg aria-hidden="true" focusable="false" className="ic"><use href="#manta-i-feather"/></svg>Toque aconchegante</li>
        <li><svg aria-hidden="true" focusable="false" className="ic"><use href="#manta-i-layers"/></svg>Trama encorpada</li>
        <li><svg aria-hidden="true" focusable="false" className="ic"><use href="#manta-i-sparkle"/></svg>Visual sofisticado</li>
      </ul>
      <figure className="pdp-media">
        <MantaArt name="02-textura-tecida" alt="Detalhe da textura tecida com acabamento delicado nas cores cinza, preto e franjas elegantes" />
      </figure>
    </section>


    <section className="pdp-block">
      <div className="pdp-block__head">
        <span className="pdp-badge"><svg aria-hidden="true" focusable="false" className="ic"><use href="#manta-i-feather"/></svg></span>
        <span className="pdp-eyebrow">Conforto imediato</span>
      </div>
      <h2>Macia ao toque — perfeita para relaxar no fim do dia</h2>
      <p>
        Além de proteger, ela deixa o sofá ainda mais convidativo. Com <strong>toque suave e respirável</strong>, proporciona aconchego em todas as estações do ano — seja para maratonar uma série, ler um livro ou receber amigos na sala.
      </p>
      <figure className="pdp-media">
        <MantaArt name="03-macia-confortavel" alt="Manta macia e confortável com toque agradável para o dia a dia" />
      </figure>
    </section>


    <section className="pdp-block">
      <div className="pdp-block__head">
        <span className="pdp-badge"><svg aria-hidden="true" focusable="false" className="ic"><use href="#manta-i-sparkle"/></svg></span>
        <span className="pdp-eyebrow">Sem complicação</span>
      </div>
      <h2>Caimento natural e ajuste prático</h2>
      <p>
        Não precisa virar o sofá de ponta-cabeça nem lutar com zíperes ou elásticos apertados. Basta estender a manta sobre o assento, encosto e braços, encaixar levemente nas dobras e aproveitar uma <strong>cobertura prática e alinhada</strong>.
      </p>
      <ul className="pdp-chips">
        <li><svg aria-hidden="true" focusable="false" className="ic"><use href="#manta-i-shield"/></svg>Cobertura estável</li>
        <li><svg aria-hidden="true" focusable="false" className="ic"><use href="#manta-i-clock"/></svg>Fácil de arrumar</li>
        <li><svg aria-hidden="true" focusable="false" className="ic"><use href="#manta-i-sparkle"/></svg>Franja charmosa</li>
      </ul>
      <figure className="pdp-media">
        <MantaArt name="04-caimento-pratico" alt="Caimento bonito e ajuste prático mantendo o sofá organizado com visual elegante" />
      </figure>
    </section>


    <section className="pdp-block">
      <div className="pdp-block__head">
        <span className="pdp-badge"><svg aria-hidden="true" focusable="false" className="ic"><use href="#manta-i-washer"/></svg></span>
        <span className="pdp-eyebrow">Limpeza descomplicada</span>
      </div>
      <h2>Lavável na máquina: mais praticidade na rotina</h2>
      <p>
        Retire a manta para lavar na máquina em ciclo suave, seguindo as orientações da etiqueta de cuidado.
      </p>
      <ul className="pdp-chips">
        <li><svg aria-hidden="true" focusable="false" className="ic"><use href="#manta-i-washer"/></svg>Vai na máquina</li>
        <li><svg aria-hidden="true" focusable="false" className="ic"><use href="#manta-i-palette"/></svg>Cores neutras</li>
        <li><svg aria-hidden="true" focusable="false" className="ic"><use href="#manta-i-drop"/></svg>Ciclo suave</li>
      </ul>
      <figure className="pdp-media">
        <MantaArt name="09-lavavel-maquina" alt="Manta protetora lavável na máquina com alta firmeza da cor e que não encolhe facilmente" />
      </figure>
    </section>


    <section className="pdp-block">
      <div className="pdp-block__head">
        <span className="pdp-badge"><svg aria-hidden="true" focusable="false" className="ic"><use href="#manta-i-clock"/></svg></span>
        <span className="pdp-eyebrow">Rotina mais leve</span>
      </div>
      <h2>Fácil de usar, dobrar e guardar quando quiser variar a sala</h2>
      <p>
        Leve, maleável e super prática: dobra em segundos para guardar no armário, levar em viagens ou alternar entre as cores Cinza e Preto para dar uma cara nova à sua sala sempre que der vontade.
      </p>
      <figure className="pdp-media">
        <MantaArt name="06-pratica-dia-a-dia" alt="Manta prática no dia a dia, fácil de usar, dobrar e manter" />
      </figure>
    </section>


    <section className="pdp-block">
      <div className="pdp-block__head">
        <span className="pdp-badge"><svg aria-hidden="true" focusable="false" className="ic"><use href="#manta-i-sofa"/></svg></span>
        <span className="pdp-eyebrow">Versatilidade de formatos</span>
      </div>
      <h2>Adapta-se com elegância à maioria dos sofás</h2>
      <p>
        Do sofá tradicional de 2 ou 3 lugares até sofás-cama e modelos modulares em L ou em U (combinando 2 ou 3 peças), o formato amplo garante um caimento harmônico em diferentes ambientes.
      </p>
      <figure className="pdp-media">
        <MantaArt name="10-ideal-maioria-sofas" alt="Ideal para a maioria dos sofás: sofá com braços, sofá-cama, sofá em L e sofá em U" />
      </figure>
    </section>


    <section className="pdp-block">
      <div className="pdp-block__head">
        <span className="pdp-badge"><svg aria-hidden="true" focusable="false" className="ic"><use href="#manta-i-ruler"/></svg></span>
        <span className="pdp-eyebrow">Medidas &amp; Uso Multifuncional</span>
      </div>
      <h2>Cobertura ampla e uso 4 em 1 pela casa inteira</h2>
      <p>
        Meça o seu sofá de ponta a ponta (incluindo os braços) para escolher o tamanho ideal com folga para um caimento elegante. Além de capa de sofá, você pode usar como <strong>manta decorativa, para leitura ou como colcha na cama</strong>!
      </p>


      <div className={showSmallSize ? "pdp-sizes" : "pdp-sizes pdp-sizes--single"}>
        {showSmallSize && (<div className="pdp-size">
          <span className="pdp-size__tag">2 a 3 lugares</span>
          <strong>180 × 230 cm</strong>
          <small>Ideal para sofás médios ou uso como colcha</small>
        </div>)}
        <div className="pdp-size pdp-size--dark">
          <span className="pdp-size__tag">Cobertura ampla</span>
          <strong>180 × 300 cm</strong>
          <small>Confira as medidas do seu sofá para avaliar o caimento</small>
        </div>
      </div>

      <figure className="pdp-media" style={{ marginBottom: "1rem" }}>
        <MantaArt name="07-tamanho-medidas" alt="King Comfort tamanho 1,8 m por 3 m com cobertura ampla para o sofá" />
      </figure>

      {showSmallSize && (<figure className="pdp-media">
        <MantaArt name="11-guia-medidas-uso" alt="Guia de medidas 180x230 cm e 180x300 cm e uso multifuncional: como manta, para leitura, como colcha e como capa de sofá" />
      </figure>)}
    </section>


    <section className="pdp-block">
      <div className="pdp-block__head">
        <span className="pdp-badge"><svg aria-hidden="true" focusable="false" className="ic"><use href="#manta-i-palette"/></svg></span>
        <span className="pdp-eyebrow">Duas cores atemporais</span>
      </div>
      <h2>Tons que combinam com a sua sala</h2>
      <p>
        Duas tonalidades neutras e sofisticadas que harmonizam facilmente com almofadas, tapetes e móveis em madeira, branco ou tons terrosos:
      </p>


      <div className="pdp-colors">
        <div className="pdp-color">
          <span className="pdp-swatch pdp-swatch--black"></span>
          <strong>Preto Clássico</strong>
          <small>Contraste marcante, moderno e elegante</small>
        </div>
        <div className="pdp-color">
          <span className="pdp-swatch pdp-swatch--gray"></span>
          <strong>Cinza Suave</strong>
          <small>Leveza, luminosidade e visual clean</small>
        </div>
      </div>

      <figure className="pdp-media">
        <MantaArt name="08-cores-favoritas" alt="Escolha sua cor favorita: Preto clássico ou Cinza suave" />
      </figure>
    </section>


    <section className="pdp-section">
      <h2 className="pdp-section__title">Por que escolher a Manta King Comfort?</h2>
      <div className="pdp-compare">
        <div className="pdp-compare__col pdp-compare__col--bad">
          <h3>Capas comuns</h3>
          <ul>
            <li><svg aria-hidden="true" focusable="false" className="ic"><use href="#manta-i-x"/></svg>Elástico difícil de vestir e enruga</li>
            <li><svg aria-hidden="true" focusable="false" className="ic"><use href="#manta-i-x"/></svg>Tecido fino com cara de improviso</li>
            <li><svg aria-hidden="true" focusable="false" className="ic"><use href="#manta-i-x"/></svg>Pode exigir cuidados específicos</li>
          </ul>
        </div>
        <div className="pdp-compare__col pdp-compare__col--good">
          <h3>King Comfort</h3>
          <ul>
            <li><svg aria-hidden="true" focusable="false" className="ic"><use href="#manta-i-check"/></svg>Estende e ajusta em segundos</li>
            <li><svg aria-hidden="true" focusable="false" className="ic"><use href="#manta-i-check"/></svg>Trama encorpada + franjas nobres</li>
            <li><svg aria-hidden="true" focusable="false" className="ic"><use href="#manta-i-check"/></svg>Lavável na máquina em ciclo suave</li>
          </ul>
        </div>
      </div>
    </section>


    <section className="pdp-section">
      <h2 className="pdp-section__title">Principais benefícios</h2>
      <div className="pdp-benefits">
        <div className="pdp-benefit">
          <span className="pdp-benefit__ic"><svg aria-hidden="true" focusable="false" className="ic"><use href="#manta-i-shield"/></svg></span>
          <div><strong>Mais proteção</strong><small>Assento e braços</small></div>
        </div>
        <div className="pdp-benefit">
          <span className="pdp-benefit__ic"><svg aria-hidden="true" focusable="false" className="ic"><use href="#manta-i-paw"/></svg></span>
          <div><strong>Pet Friendly</strong><small>Contra pelos</small></div>
        </div>
        <div className="pdp-benefit">
          <span className="pdp-benefit__ic"><svg aria-hidden="true" focusable="false" className="ic"><use href="#manta-i-washer"/></svg></span>
          <div><strong>Lavável</strong><small>Vai na máquina</small></div>
        </div>
        <div className="pdp-benefit">
          <span className="pdp-benefit__ic"><svg aria-hidden="true" focusable="false" className="ic"><use href="#manta-i-feather"/></svg></span>
          <div><strong>Toque macio</strong><small>Super confortável</small></div>
        </div>
        <div className="pdp-benefit">
          <span className="pdp-benefit__ic"><svg aria-hidden="true" focusable="false" className="ic"><use href="#manta-i-sofa"/></svg></span>
          <div><strong>4 em 1</strong><small>Sofá ou colcha</small></div>
        </div>
        <div className="pdp-benefit">
          <span className="pdp-benefit__ic"><svg aria-hidden="true" focusable="false" className="ic"><use href="#manta-i-sparkle"/></svg></span>
          <div><strong>Decorativa</strong><small>Franjas elegantes</small></div>
        </div>
      </div>
    </section>


    <section className="pdp-section">
      <h2 className="pdp-section__title">Especificações técnicas</h2>
      <dl className="pdp-specs">
        <div><dt><svg aria-hidden="true" focusable="false" className="ic"><use href="#manta-i-sparkle"/></svg>Modelo</dt><dd>King Comfort — Textura Tecida</dd></div>
        <div><dt><svg aria-hidden="true" focusable="false" className="ic"><use href="#manta-i-palette"/></svg>Cores</dt><dd>Preto Clássico ou Cinza Suave</dd></div>
        <div><dt><svg aria-hidden="true" focusable="false" className="ic"><use href="#manta-i-ruler"/></svg>Medidas</dt><dd>{showSmallSize ? "1,8 m × 2,3 m ou 1,8 m × 3 m" : "1,8 m × 3 m"}</dd></div>
        <div><dt><svg aria-hidden="true" focusable="false" className="ic"><use href="#manta-i-layers"/></svg>Acabamento</dt><dd>Padronagem em relevo com franjas</dd></div>
        <div><dt><svg aria-hidden="true" focusable="false" className="ic"><use href="#manta-i-washer"/></svg>Limpeza</dt><dd>Lavável na máquina (ciclo suave)</dd></div>
      </dl>
    </section>


    <section className="pdp-section pdp-section--soft">
      <h2 className="pdp-section__title">
        <svg aria-hidden="true" focusable="false" className="ic ic--title"><use href="#manta-i-box"/></svg>
        O que acompanha o pedido
      </h2>
      <ul className="pdp-box-list">
        <li><svg aria-hidden="true" focusable="false" className="ic"><use href="#manta-i-check"/></svg>1x Manta Protetora para Sofá King Comfort com franjas</li>
        <li><svg aria-hidden="true" focusable="false" className="ic"><use href="#manta-i-check"/></svg>Para sofás em L ou U, confira as medidas dos módulos e considere combinar mais peças</li>
      </ul>
    </section>


    <section className="pdp-section">
      <h2 className="pdp-section__title">Dúvidas frequentes</h2>

      <div className="pdp-faq">
        <span className="pdp-faq__ic"><svg aria-hidden="true" focusable="false" className="ic"><use href="#manta-i-help"/></svg></span>
        <div>
          <h3>Como saber se o tamanho 1,8 m × 3 m serve no meu sofá?</h3>
          <p>Meça o sofá de ponta a ponta, incluindo os braços, e confira também a profundidade do assento e a altura do encosto. Compare essas medidas com a manta de <strong>1,8 m × 3 m</strong> para avaliar o caimento.</p>
        </div>
      </div>

      <div className="pdp-faq">
        <span className="pdp-faq__ic"><svg aria-hidden="true" focusable="false" className="ic"><use href="#manta-i-help"/></svg></span>
        <div>
          <h3>Posso lavar na máquina de lavar normalmente?</h3>
          <p>Sim, em ciclo suave e de acordo com as instruções da etiqueta.</p>
        </div>
      </div>

      <div className="pdp-faq">
        <span className="pdp-faq__ic"><svg aria-hidden="true" focusable="false" className="ic"><use href="#manta-i-help"/></svg></span>
        <div>
          <h3>Serve em sofá retrátil ou sofá em L?</h3>
          <p>O caimento depende das medidas e do formato. Para sofás em L, considere uma manta para cada módulo, conforme as dimensões.</p>
        </div>
      </div>
    </section>


    <footer className="pdp-closing">
      <span className="pdp-closing__ic"><svg aria-hidden="true" focusable="false" className="ic"><use href="#manta-i-home"/></svg></span>
      <p className="pdp-closing__title">Renove a beleza e o aconchego da sua sala hoje mesmo.</p>
      <p>Conheça as opções da <strong>Manta Protetora para Sofá King Comfort</strong> e renove o visual da sua sala.</p>
    </footer>


    </article>
  );
}
