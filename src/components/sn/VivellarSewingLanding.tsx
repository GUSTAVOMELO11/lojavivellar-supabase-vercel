import { Scissors, PackageOpen, ListChecks, Spool, Gauge, Lightbulb } from "lucide-react";
import { StitchSample } from "./SewingArt";
import { VivellarLazyDemo } from "./VivellarLazyDemo";
import { preinit } from "react-dom";
import sectionStyles from "./vivellar-sewing-landing.css?url&no-inline";

const ART_SIZES =
  "auto, (min-width: 1280px) 590px, (min-width: 1024px) calc(54vw - 86px), (min-width: 768px) calc(50vw - 44px), calc(100vw - 32px)";

function sewingArtSources(name: string, width: number) {
  const path = `/product-landings/costura/cacau-${name}`;
  const medium = width === 1080 ? 720 : 480;
  const small = width === 1080 ? 480 : 320;
  return {
    src: `${path}-${medium}.webp`,
    srcSet: `${path}-${small}.webp ${small}w, ${path}-${medium}.webp ${medium}w, ${path}.webp ${width}w`,
    sizes: ART_SIZES,
  };
}

export function VivellarSewingLanding() {
  preinit(sectionStyles, { as: "style", precedence: "storefront-description" });
  return (
    <section
      className="vivellar-sewing-landing"
      aria-labelledby="vivellar-costura-inicio"
      data-editorial-section=""
    >
      <section className="atelier">
        <div className="label">
          <Scissors size={18} aria-hidden /> Ateliê Vivellar
        </div>
        <h2 id="vivellar-costura-inicio">
          Faça pequenos reparos <em>sem sair de casa.</em>
        </h2>
        <img
          {...sewingArtSources("atelie", 1080)}
          width="1080"
          height="720"
          loading="lazy"
          decoding="async"
          alt="Mini máquina de costura branca e lilás em uma bancada de madeira com tecido marrom."
        />
        <p className="questions">
          <span>A barra da calça ficou comprida?</span>{" "}
          <span>A manga da blusa precisa de ajuste?</span>{" "}
          <span>A costura da sua camisa abriu?</span>
        </p>
        <p>
          Com a mini máquina de costura Vivellar, <strong>você mesma resolve tudo isso</strong> no
          conforto da sua casa.
        </p>
        <ul className="tags">
          <li>
            <Spool aria-hidden />
            12 pontos
          </li>
          <li>
            <Gauge aria-hidden />2 velocidades
          </li>
          <li>
            <Lightbulb aria-hidden />
            Luz LED
          </li>
        </ul>
      </section>
      <section className="chapter demo">
        <div className="label">01 &nbsp; Demonstração</div>
        <h3>Costure no seu ritmo</h3>
        <p>
          Teste o ponto em um retalho na velocidade baixa. Quando estiver à vontade, use a
          velocidade alta nos trechos retos.
        </p>
        <figure>
          <VivellarLazyDemo
            videoUrl="/product-landings/costura/demonstracao-costura.mp4"
            videoLabel="Demonstração da mini máquina costurando tecidos verde e preto"
          />
          <figcaption>Veja como a máquina costura o tecido.</figcaption>
        </figure>
      </section>
      <section className="chapter samples">
        <div className="label">02 &nbsp; Guia de pontos</div>
        <h3>Qual ponto usar?</h3>
        <p>
          Gire o seletor para escolher entre 12 tipos de ponto. Aqui vão três ideias para começar.
        </p>
        <figure className="art">
          <img
            {...sewingArtSources("pontos", 600)}
            width="600"
            height="600"
            alt="Amostras de pontos em linha clara sobre tecido marrom."
            loading="lazy"
            decoding="async"
          />
        </figure>
        <dl className="bullets">
          <div>
            <dt>
              <StitchSample kind="straight" />
              Ponto reto
            </dt>
            <dd>Feche a costura que abriu na lateral da camisa.</dd>
          </div>
          <div>
            <dt>
              <StitchSample kind="zigzag" />
              Zigue-zague
            </dt>
            <dd>Dê acabamento à borda de um tecido que desfia.</dd>
          </div>
          <div>
            <dt>
              <StitchSample kind="loop" />
              Pontos decorativos
            </dt>
            <dd>Faça uma faixa de detalhes na capa de uma almofada.</dd>
          </div>
        </dl>
      </section>
      <section className="chapter practice">
        <div className="label">03 &nbsp; Na prática</div>
        <h3>Da manga à barra da calça</h3>
        <p>
          Encaixe a manga no braço livre para girar o tecido enquanto costura. A luz LED ilumina a
          agulha e ajuda você a seguir a linha da dobra.
        </p>
        <div className="visual-duo">
          <figure className="art">
            <img
              {...sewingArtSources("recursos", 600)}
              width="600"
              height="600"
              alt="Detalhe da agulha e do calcador sobre tecido claro."
              loading="lazy"
              decoding="async"
            />
            <figcaption>Área iluminada</figcaption>
          </figure>
          <figure className="art">
            <img
              {...sewingArtSources("detalhes", 600)}
              width="600"
              height="600"
              alt="Barra de jeans com pesponto, tesoura e fita métrica."
              loading="lazy"
              decoding="async"
            />
            <figcaption>Barra pronta</figcaption>
          </figure>
        </div>
      </section>
      <section className="chapter guide">
        <div className="label">04 &nbsp; Antes de escolher</div>
        <h3>Seu cantinho de costura</h3>
        <p>
          A máquina é portátil e bivolt. A gaveta na base guarda bobinas e pequenos acessórios para
          deixar a bancada livre.
        </p>
        <figure className="art">
          <img
            {...sewingArtSources("guia", 600)}
            width="600"
            height="600"
            alt="Vista frontal da mini máquina com seletor de pontos e controle de velocidade."
            loading="lazy"
            decoding="async"
          />
        </figure>
        <aside className="kits">
          <h4>Qual kit combina com você?</h4>
          <p>A máquina é a mesma nos dois kits. Escolha a quantidade de acessórios.</p>
          <div>
            <span>
              <b>42 peças</b>Para começar
            </span>
            <span>
              <b>128 peças</b>Mais acessórios
            </span>
          </div>
        </aside>
        <div className="sheet">
          <div>
            <h4>
              <ListChecks aria-hidden size={21} />
              Ficha técnica
            </h4>
            <dl className="facts">
              <div>
                <dt>Acionamento</dt>
                <dd>Elétrico</dd>
              </div>
              <div>
                <dt>Alimentação</dt>
                <dd>Bivolt</dd>
              </div>
              <div>
                <dt>Portátil</dt>
                <dd>Sim</dd>
              </div>
              <div>
                <dt>Bobina e enchedor</dt>
                <dd>Sim</dd>
              </div>
              <div>
                <dt>Braço livre e botão de retrocesso</dt>
                <dd>Sim</dd>
              </div>
              <div>
                <dt>Cortador de linha</dt>
                <dd>Sim</dd>
              </div>
              <div>
                <dt>Regulador de tensão do fio</dt>
                <dd>Sim</dd>
              </div>
              <div>
                <dt>Trava de segurança</dt>
                <dd>Sim</dd>
              </div>
              <div>
                <dt>Visor transparente</dt>
                <dd>Sim</dd>
              </div>
              <div>
                <dt>Funcionamento silencioso</dt>
                <dd>Sim</dd>
              </div>
            </dl>
          </div>
          <div>
            <h4>
              <PackageOpen aria-hidden size={21} />O que vem na caixa
            </h4>
            <div className="box-options">
              <p>
                <strong>Kit com 128 peças</strong> + 1 máquina de costura
              </p>
              <span>ou</span>
              <p>
                <strong>Kit com 42 peças</strong> + 1 máquina de costura
              </p>
            </div>
            <p className="box-note">Nos dois kits, a mini máquina é bivolt e tem 12 pontos.</p>
            <ul className="box" aria-label="Itens que acompanham os dois kits">
              <li>
                <strong>01</strong>
                <span>Pedal de acionamento</span>
              </li>
              <li>
                <strong>01</strong>
                <span>Fonte de alimentação</span>
              </li>
              <li>
                <strong>01</strong>
                <span>Manual do usuário</span>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </section>
  );
}
