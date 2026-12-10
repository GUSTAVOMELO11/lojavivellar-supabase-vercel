import { VivellarGrinderDemo } from "./VivellarGrinderDemo";
import "./vivellar-grinder-landing.css";

export function VivellarGrinderLanding() {
  return (
    <section
      className="vivellar-grinder-landing"
      data-editorial-section=""
      aria-labelledby="vivellar-moedor-titulo"
    >
      <section className="hero">
        <div className="wrap feature">
          <div className="copy">
            <h2 id="vivellar-moedor-titulo" className="headline">
              Moa carne <em>em casa.</em>
            </h2>
            <p className="lead">
              Com o <strong>moedor de carne elétrico com funil</strong>, você prepara só a
              quantidade que a receita pede, sem depender da carne já moída. Da primeira porção à
              linguiça feita com seu tempero.
            </p>
            <p className="note">Demonstração com um modelo semelhante.</p>
          </div>
          <figure className="art hero-art">
            <VivellarGrinderDemo />
          </figure>
        </div>
      </section>
      <section className="wrap section" aria-labelledby="vivellar-moedor-discos">
        <div className="intro">
          <h2 id="vivellar-moedor-discos">Moagem no ponto certo</h2>
          <p>
            Alterne os discos conforme a textura que você quer. O grosso deixa a carne com pedaços
            mais perceptíveis; o fino ajuda quando a receita pede uma mistura mais delicada.
          </p>
        </div>
        <div className="duo">
          <figure className="art tile">
            <img
              src="/product-landings/moedor/02-disco-grosso-640.webp"
              srcSet="/product-landings/moedor/02-disco-grosso-640.webp 640w, /product-landings/moedor/02-disco-grosso.webp 1000w"
              sizes="auto, (min-width: 1024px) 550px, calc(100vw - 64px)"
              width="1000"
              height="1000"
              loading="lazy"
              decoding="async"
              alt="Disco grosso de moagem, com orifícios maiores e exemplos de carne e linguiça."
            />
            <figcaption>
              <strong>Moagem grossa</strong>
              <span>Para carnes em que você quer sentir mais a textura.</span>
            </figcaption>
          </figure>
          <figure className="art tile">
            <img
              src="/product-landings/moedor/03-disco-fino-640.webp"
              srcSet="/product-landings/moedor/03-disco-fino-640.webp 640w, /product-landings/moedor/03-disco-fino.webp 1000w"
              sizes="auto, (min-width: 1024px) 550px, calc(100vw - 64px)"
              width="1000"
              height="1000"
              loading="lazy"
              decoding="async"
              alt="Disco fino, com orifícios menores e exemplos de peixe e alho."
            />
            <figcaption>
              <strong>Moagem fina</strong>
              <span>Útil para preparos com peixe sem espinhas e para processar alho.</span>
            </figcaption>
          </figure>
        </div>
      </section>
      <section className="tone" aria-labelledby="vivellar-moedor-linguica">
        <div className="wrap section feature flipped">
          <div className="copy">
            <h2 id="vivellar-moedor-linguica">Linguiça do seu jeito</h2>
            <p>
              Você decide a mistura de carnes e temperos. Depois da moagem, o funil incluso ajuda a
              preencher a tripa sem ter de rechear à mão.
            </p>
            <dl className="mini">
              <div>
                <dt>Funil para linguiça</dt>
                <dd>Ajuda a conduzir o recheio para dentro da tripa.</dd>
              </div>
              <div>
                <dt>Empurrador</dt>
                <dd>
                  Auxilia na passagem dos ingredientes pela bandeja, sem usar as mãos no bocal.
                </dd>
              </div>
            </dl>
          </div>
          <figure className="art">
            <img
              src="/product-landings/moedor/08-moedor-e-acessorios-640.webp"
              srcSet="/product-landings/moedor/08-moedor-e-acessorios-640.webp 640w, /product-landings/moedor/08-moedor-e-acessorios.webp 1000w"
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
          <h2 id="vivellar-moedor-limpeza">Limpeza mais fácil</h2>
          <p>
            Ao terminar, desligue da tomada e desmonte apenas as peças que o manual indica. Limpe o
            conjunto de moagem separadamente e mantenha a base elétrica longe da água.
          </p>
        </div>
        <div className="duo">
          <figure className="art">
            <img
              src="/product-landings/moedor/04-pecas-removiveis-640.webp"
              srcSet="/product-landings/moedor/04-pecas-removiveis-640.webp 640w, /product-landings/moedor/04-pecas-removiveis.webp 1000w"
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
              src="/product-landings/moedor/06-lamina-de-inox-640.webp"
              srcSet="/product-landings/moedor/06-lamina-de-inox-640.webp 640w, /product-landings/moedor/06-lamina-de-inox.webp 1000w"
              sizes="auto, (min-width: 1024px) 550px, calc(100vw - 64px)"
              width="1000"
              height="1000"
              loading="lazy"
              decoding="async"
              alt="Ilustração de perto da lâmina de corte de aço inoxidável."
            />
          </figure>
        </div>
        <p className="note">Imagens ilustrativas.</p>
      </section>
      <section className="tone" aria-labelledby="vivellar-moedor-montagem">
        <div className="wrap section feature">
          <div className="copy">
            <h2 id="vivellar-moedor-montagem">Monte antes de ligar</h2>
            <p>
              Com o moedor fora da tomada, consulte o manual para confirmar a posição da lâmina e do
              disco. Use o empurrador que acompanha o produto e nunca coloque a mão no bocal.
            </p>
            <p className="note">
              A comparação na imagem é ilustrativa e não substitui as instruções do fabricante.
            </p>
          </div>
          <figure className="art">
            <img
              src="/product-landings/moedor/07-encaixe-da-lamina-640.webp"
              srcSet="/product-landings/moedor/07-encaixe-da-lamina-640.webp 640w, /product-landings/moedor/07-encaixe-da-lamina.webp 1000w"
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
          <h2 id="vivellar-moedor-duvidas">Dúvidas frequentes</h2>
          <dl className="faq">
            <div>
              <dt>É para uso profissional?</dt>
              <dd>Este moedor é indicado para uso doméstico.</dd>
            </div>
            <div>
              <dt>O que conferir antes de ligar?</dt>
              <dd>Confira na etiqueta se a voltagem do aparelho corresponde à da sua tomada.</dd>
            </div>
          </dl>
        </div>
        <figure className="art">
          <img
            src="/product-landings/moedor/05-uso-domestico-640.webp"
              srcSet="/product-landings/moedor/05-uso-domestico-640.webp 640w, /product-landings/moedor/05-uso-domestico.webp 1000w"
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
