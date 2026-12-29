import { Scissors, PackageOpen, ListChecks } from "lucide-react";
import { SewingArt, StitchSample } from "./SewingArt";
import { VivellarLazyDemo } from "./VivellarLazyDemo";
import { preinit } from "react-dom";
import sectionStyles from "./vivellar-sewing-landing.css?url&no-inline";

export { isVivellarSewingLanding } from "@/lib/vivellar-editorial-matches";

const ART_SIZES =
  "auto, (min-width: 1280px) 590px, (min-width: 1024px) calc(54vw - 86px), (min-width: 768px) calc(50vw - 44px), calc(100vw - 32px)";

function sewingArtSources(name: string, width: number) {
  const path = `/product-landings/costura/${name}`;
  return {
    src: `${path}-720.webp?v=2`,
    srcSet: `${path}-480.webp?v=2 480w, ${path}-720.webp?v=2 720w, ${path}.webp?v=2 ${width}w`,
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
          Sua roupa favorita, <em>do seu jeito.</em>
        </h2>
        <p>
          Faça a barra da calça, feche uma costura aberta ou crie uma capa de almofada com a mini
          máquina de costura Vivellar.
        </p>
        <img
          {...sewingArtSources("atelie", 1080)}
          width="1080"
          height="720"
          loading="lazy"
          decoding="async"
          alt="Mini máquina de costura branca e lilás sobre uma bancada com tecido terracota."
        />
        <ul className="tags">
          <li>
            <SewingArt kind="spool" />
            12 pontos
          </li>
          <li>
            <SewingArt kind="speed" />2 velocidades
          </li>
          <li>
            <SewingArt kind="light" />
            Luz LED
          </li>
        </ul>
      </section>
      <section className="chapter">
        <div className="label">01 &nbsp; Demonstração</div>
        <h3>Costure no seu ritmo</h3>
        <p>
          Comece na velocidade baixa para guiar o tecido com calma. Quando ganhar confiança,
          experimente a velocidade alta nos trechos retos.
        </p>
        <figure>
          <VivellarLazyDemo
            videoUrl="/product-landings/costura/demonstracao-costura.mp4"
            videoLabel="Demonstração da mini máquina costurando tecidos verde e preto"
          />
          <figcaption>Veja a agulha em movimento e acompanhe a formação dos pontos.</figcaption>
        </figure>
      </section>
      <section className="chapter samples">
        <div className="label">02 &nbsp; Guia de pontos</div>
        <h3>Qual ponto usar?</h3>
        <p>
          Gire o seletor para escolher entre os 12 padrões. Veja três maneiras de dar acabamento às
          suas peças.
        </p>
        <dl className="bullets">
          <div>
            <dt>
              <StitchSample kind="straight" />
              Ponto reto
            </dt>
            <dd>Para unir tecidos e refazer uma costura que soltou.</dd>
          </div>
          <div>
            <dt>
              <StitchSample kind="zigzag" />
              Zigue-zague
            </dt>
            <dd>Para dar acabamento às bordas.</dd>
          </div>
          <div>
            <dt>
              <StitchSample kind="loop" />
              Pontos decorativos
            </dt>
            <dd>Para personalizar uma peça com detalhes visíveis.</dd>
          </div>
        </dl>
        <figure className="art">
          <img
            {...sewingArtSources("pontos", 940)}
            width="940"
            height="940"
            alt="Seletor de pontos da máquina e exemplos ilustrados de costura reta, zigue-zague e pontos decorativos em tecido lilás."
            loading="lazy"
            decoding="async"
          />
        </figure>
      </section>
      <section className="chapter">
        <div className="label">03 &nbsp; Na prática</div>
        <h3>Da manga à barra da calça</h3>
        <p>
          Encaixe a manga no braço livre para girar o tecido enquanto costura. A luz LED ilumina a
          agulha e ajuda você a seguir a linha da dobra.
        </p>
        <div className="visual-duo">
          <figure className="art">
            <img
              {...sewingArtSources("recursos", 1000)}
              width="1000"
              height="1000"
              alt="Quatro detalhes da máquina: gaveta para acessórios, iluminação LED, pontos decorativos e braço livre."
              loading="lazy"
              decoding="async"
            />
          </figure>
          <figure className="art">
            <img
              {...sewingArtSources("detalhes", 1000)}
              width="1000"
              height="1000"
              alt="Área da bobina em detalhe e exemplo ilustrativo de costura em tecido."
              loading="lazy"
              decoding="async"
            />
          </figure>
        </div>
      </section>
      <section className="chapter">
        <div className="label">04 &nbsp; Antes de escolher</div>
        <h3>Conheça a sua máquina</h3>
        <p>
          Localize o botão de retrocesso para reforçar o início e o fim da costura. Guarde as
          bobinas e os acessórios menores na gaveta da base.
        </p>
        <figure className="art">
          <img
            {...sewingArtSources("guia", 1000)}
            width="1000"
            height="1000"
            alt="Ilustração da máquina com detalhes do enchedor de bobina, seletor de pontos, retrocesso, lâmpada, gaveta e controles de velocidade."
            loading="lazy"
            decoding="async"
          />
        </figure>
        <aside className="kits">
          <h4>Qual kit combina com você?</h4>
          <p>
            Os dois incluem uma máquina. A diferença está na quantidade de peças do kit de
            acessórios.
          </p>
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
            <ul className="box">
              <li>
                <strong>01</strong>
                <span>Máquina de Costura Multifuncional com 12 Pontos Bivolt</span>
              </li>
              <li>
                <strong>01</strong>
                <span>
                  Pedal de acionamento para maior praticidade e controle durante a costura
                </span>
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
