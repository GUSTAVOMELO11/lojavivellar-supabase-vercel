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
          <div className="headline-fit">
            <h2 id="vivellar-moedor-titulo" className="headline">
              <span className="headline-line">Da carne moída fresquinha</span>{" "}
              <span className="headline-line">à <em>linguiça toscana</em></span>
            </h2>
          </div>
          <div className="copy">
            <p className="lead">
              Escolha o corte e use os discos para moer na textura que você prefere. Para o churrasco,
              tempere a carne do seu jeito e use o funil incluso para encher a tripa.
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
              <dt>Dá para moer frango ou só carne bovina?</dt>
              <dd>Dá para moer carne bovina, suína e frango. Retire os ossos e corte a carne em pedaços que caibam no bocal.</dd>
            </div>
            <div>
              <dt>Posso colocar a carne ainda congelada?</dt>
              <dd>Não. Use carne descongelada e refrigerada. Para levar os pedaços até o bocal, use sempre o empurrador que acompanha o moedor.</dd>
            </div>
            <div>
              <dt>Dá para fazer linguiça caseira com ele?</dt>
              <dd>Sim. Depois de moer e temperar a carne, use o funil incluso para preencher a tripa.</dd>
            </div>
            <div>
              <dt>Quais acessórios vêm com o moedor?</dt>
              <dd>Acompanha três discos de moagem, um empurrador, um modelador de bolinhos e um funil para linguiça. Os discos permitem escolher entre uma moagem fina, média ou grossa.</dd>
            </div>
            <div>
              <dt>Ele é bivolt ou preciso escolher a voltagem?</dt>
              <dd>Você precisa escolher. O moedor tem versões de 110 V e 220 V. Selecione a que corresponde à sua tomada antes de comprar.</dd>
            </div>
            <div>
              <dt>É para uso doméstico ou profissional?</dt>
              <dd>É indicado para uso doméstico. Se for moer várias porções, siga os tempos de uso e de pausa indicados no manual do aparelho.</dd>
            </div>
            <div>
              <dt>Como faço a limpeza depois de usar?</dt>
              <dd>Desligue o moedor, retire da tomada e espere a lâmina parar. Retire as peças removíveis conforme o manual, lave-as separadamente e seque bem antes de guardar. Nunca mergulhe a base com motor em água.</dd>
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
