import { ChefHat, Funnel, ArrowDownToLine, Info, Beef, Snowflake, CookingPot, PackageOpen, Plug, House, Droplets } from "lucide-react";
import { VivellarGrinderDemo } from "./VivellarGrinderDemo";
import "./vivellar-grinder-landing.css";

function GrindingDisc({ fine = false }: { fine?: boolean }) {
  const holes = fine ? 12 : 7;
  return (
    <svg aria-hidden="true" viewBox="0 0 40 40" width="38" height="38" fill="currentColor">
      <circle cx="20" cy="20" r="18" fill="none" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="20" cy="20" r="2.5" />
      {Array.from({ length: holes }, (_, i) => (
        <g key={i} transform={`rotate(${i * 360 / holes} 20 20)`}>
          <circle cx="20" cy="7.5" r={fine ? 1.65 : 2.9} />
          {fine && i % 2 === 0 && <circle cx="20" cy="13" r="1.65" />}
        </g>
      ))}
    </svg>
  );
}

export function VivellarGrinderLanding() {
  return (
    <section
      className="vivellar-grinder-landing"
      data-editorial-section=""
      aria-labelledby="vivellar-moedor-titulo"
    >
      <section className="hero">
        <div className="wrap feature">
          <h2 id="vivellar-moedor-titulo" className="hero-title">
            Da carne fresquinha à linguiça caseira!
          </h2>
          <div className="kitchen-mark" aria-hidden="true"><ChefHat size={25} strokeWidth={1.7} /></div>
          <div className="copy">
            <p className="lead">
              Prepare <strong>carne moída do seu jeito</strong> e faça suas <strong>próprias linguiças</strong> em casa. Mais
              praticidade para suas receitas, churrascos e momentos especiais com a família.
            </p>
          </div>
          <figure className="art hero-art">
            <VivellarGrinderDemo />
          </figure>
        </div>
      </section>
      <section className="wrap section" aria-labelledby="vivellar-moedor-discos">
        <div className="intro">
          <h2 id="vivellar-moedor-discos">Moagem <em>no ponto certo</em></h2>
          <p>
            Alterne os discos conforme a textura que você quer. <strong>O grosso</strong> deixa a carne com pedaços
            mais perceptíveis; <strong>o fino</strong> ajuda quando a receita pede uma mistura mais delicada.
          </p>
        </div>
        <div className="duo">
          <figure className="art tile">
            <img
              src="/product-landings/moedor/02-disco-grosso-640.webp?v=2"
              srcSet="/product-landings/moedor/02-disco-grosso-640.webp?v=2 640w, /product-landings/moedor/02-disco-grosso.webp 1000w"
              sizes="auto, (min-width: 1024px) 550px, calc(100vw - 64px)"
              width="1000"
              height="1000"
              loading="lazy"
              decoding="async"
              alt="Disco grosso de moagem, com orifícios maiores e exemplos de carne e linguiça."
            />
            <figcaption>
              <GrindingDisc />
              <strong>Moagem grossa</strong>
              <span>Para carnes em que você quer sentir mais a textura.</span>
            </figcaption>
          </figure>
          <figure className="art tile">
            <img
              src="/product-landings/moedor/03-disco-fino-640.webp?v=2"
              srcSet="/product-landings/moedor/03-disco-fino-640.webp?v=2 640w, /product-landings/moedor/03-disco-fino.webp 1000w"
              sizes="auto, (min-width: 1024px) 550px, calc(100vw - 64px)"
              width="1000"
              height="1000"
              loading="lazy"
              decoding="async"
              alt="Disco fino, com orifícios menores e exemplos de peixe e alho."
            />
            <figcaption>
              <GrindingDisc fine />
              <strong>Moagem fina</strong>
              <span>Útil para preparos com peixe sem espinhas e para processar alho.</span>
            </figcaption>
          </figure>
        </div>
      </section>
      <section className="tone" aria-labelledby="vivellar-moedor-linguica">
        <div className="wrap section feature flipped">
          <div className="copy">
            <h2 id="vivellar-moedor-linguica">Linguiça <em>do seu jeito</em></h2>
            <p>
              Você decide a mistura de carnes e temperos. Depois da moagem, o <strong>funil incluso</strong> ajuda a
              preencher a tripa sem ter de rechear à mão.
            </p>
            <dl className="mini">
              <div>
                <dt><Funnel aria-hidden size={19} strokeWidth={1.75} />Funil para linguiça</dt>
                <dd>Ajuda a conduzir o recheio para dentro da tripa.</dd>
              </div>
              <div>
                <dt><ArrowDownToLine aria-hidden size={19} strokeWidth={1.75} />Empurrador</dt>
                <dd>
                  Auxilia na passagem dos ingredientes pela bandeja, sem usar as mãos no bocal.
                </dd>
              </div>
            </dl>
          </div>
          <figure className="art">
            <img
              src="/product-landings/moedor/08-moedor-e-acessorios-640.webp?v=2"
              srcSet="/product-landings/moedor/08-moedor-e-acessorios-640.webp?v=2 640w, /product-landings/moedor/08-moedor-e-acessorios.webp 1000w"
              sizes="auto, (min-width: 1024px) 550px, calc(100vw - 64px)"
              width="1000"
              height="1000"
              loading="lazy"
              decoding="async"
              alt="Moedor, discos perfurados, funil, empurrador e demais acessórios organizados ao redor do aparelho."
            />
          </figure>
        </div>
      </section>
      <section className="wrap section" aria-labelledby="vivellar-moedor-limpeza">
        <div className="intro">
          <h2 id="vivellar-moedor-limpeza">Limpeza <em>mais fácil</em></h2>
          <p>
            Ao terminar, <strong>desligue da tomada</strong> e desmonte apenas as peças que o manual indica. Limpe o
            conjunto de moagem separadamente e mantenha a <strong>base elétrica longe da água</strong>.
          </p>
        </div>
        <div className="duo">
          <figure className="art">
            <img
              src="/product-landings/moedor/04-pecas-removiveis-640.webp?v=2"
              srcSet="/product-landings/moedor/04-pecas-removiveis-640.webp?v=2 640w, /product-landings/moedor/04-pecas-removiveis.webp 1000w"
              sizes="auto, (min-width: 1024px) 550px, calc(100vw - 64px)"
              width="1000"
              height="1000"
              loading="lazy"
              decoding="async"
              alt="Ilustração do conjunto removível de moagem, com as peças separadas da base elétrica."
            />
          </figure>
          <figure className="art">
            <img
              src="/product-landings/moedor/06-lamina-de-inox-640.webp?v=2"
              srcSet="/product-landings/moedor/06-lamina-de-inox-640.webp?v=2 640w, /product-landings/moedor/06-lamina-de-inox.webp 1000w"
              sizes="auto, (min-width: 1024px) 550px, calc(100vw - 64px)"
              width="1000"
              height="1000"
              loading="lazy"
              decoding="async"
              alt="Ilustração de perto da lâmina de corte de aço inoxidável."
            />
          </figure>
        </div>
      </section>
      <section className="tone" aria-labelledby="vivellar-moedor-montagem">
        <div className="wrap section feature">
          <div className="copy">
            <h2 id="vivellar-moedor-montagem">Monte <em>antes de ligar</em></h2>
            <p>
              Com o <strong>moedor fora da tomada</strong>, consulte o manual para confirmar a posição da lâmina e do
              disco. Use o empurrador que acompanha o produto e <strong>nunca coloque a mão no bocal</strong>.
            </p>
            <p className="note">
              <Info aria-hidden size={16} />
              A comparação na imagem é ilustrativa e não substitui as instruções do fabricante.
            </p>
          </div>
          <figure className="art">
            <img
              src="/product-landings/moedor/07-encaixe-da-lamina-640.webp?v=2"
              srcSet="/product-landings/moedor/07-encaixe-da-lamina-640.webp?v=2 640w, /product-landings/moedor/07-encaixe-da-lamina.webp 1000w"
              sizes="auto, (min-width: 1024px) 550px, calc(100vw - 64px)"
              width="1000"
              height="1000"
              loading="lazy"
              decoding="async"
              alt="Comparação ilustrativa da posição da lâmina; confira o encaixe no manual do modelo."
            />
          </figure>
        </div>
      </section>
      <section className="wrap section feature flipped" aria-labelledby="vivellar-moedor-duvidas">
        <div className="copy">
          <h2 id="vivellar-moedor-duvidas">Dúvidas <em>frequentes</em></h2>
          <dl className="faq">
            <div>
              <dt><Beef aria-hidden size={19} strokeWidth={1.75} />Dá para moer frango ou só carne bovina?</dt>
              <dd>Dá para moer carne bovina, suína e frango. Retire os ossos e corte a carne em pedaços que caibam no bocal.</dd>
            </div>
            <div>
              <dt><Snowflake aria-hidden size={19} strokeWidth={1.75} />Posso colocar a carne ainda congelada?</dt>
              <dd>Não. Use carne descongelada e refrigerada. Para levar os pedaços até o bocal, use sempre o empurrador que acompanha o moedor.</dd>
            </div>
            <div>
              <dt><CookingPot aria-hidden size={19} strokeWidth={1.75} />Dá para fazer linguiça caseira com ele?</dt>
              <dd>Sim. Depois de moer e temperar a carne, use o funil incluso para preencher a tripa.</dd>
            </div>
            <div>
              <dt><PackageOpen aria-hidden size={19} strokeWidth={1.75} />Quais acessórios vêm com o moedor?</dt>
              <dd>Acompanha três discos de moagem, um empurrador, um modelador de bolinhos e um funil para linguiça. Os discos permitem escolher entre uma moagem fina, média ou grossa.</dd>
            </div>
            <div>
              <dt><Plug aria-hidden size={19} strokeWidth={1.75} />Ele é bivolt ou preciso escolher a voltagem?</dt>
              <dd>Você precisa escolher. O moedor tem versões de 110 V e 220 V. Selecione a que corresponde à sua tomada antes de comprar.</dd>
            </div>
            <div>
              <dt><House aria-hidden size={19} strokeWidth={1.75} />É para uso doméstico ou profissional?</dt>
              <dd>É indicado para uso doméstico. Se for moer várias porções, siga os tempos de uso e de pausa indicados no manual do aparelho.</dd>
            </div>
            <div>
              <dt><Droplets aria-hidden size={19} strokeWidth={1.75} />Como faço a limpeza depois de usar?</dt>
              <dd>Desligue o moedor, retire da tomada e espere a lâmina parar. Retire as peças removíveis conforme o manual, lave-as separadamente e seque bem antes de guardar. Nunca mergulhe a base com motor em água.</dd>
            </div>
          </dl>
        </div>
        <figure className="art">
          <img
            src="/product-landings/moedor/05-uso-domestico-640.webp?v=2"
              srcSet="/product-landings/moedor/05-uso-domestico-640.webp?v=2 640w, /product-landings/moedor/05-uso-domestico.webp 1000w"
              sizes="auto, (min-width: 1024px) 550px, calc(100vw - 64px)"
            width="1000"
            height="1000"
            loading="lazy"
            decoding="async"
            alt="Moedor de uso doméstico e acessórios para diferentes preparos em casa."
          />
        </figure>
      </section>
    </section>
  );
}
