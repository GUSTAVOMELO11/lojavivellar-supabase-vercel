import { Scissors, PackageOpen, ListChecks } from "lucide-react";
import { SewingArt, StitchSample } from "./SewingArt";
import { VivellarLazyDemo } from "./VivellarLazyDemo";
import { preinit } from "react-dom";
import sectionStyles from "./vivellar-sewing-landing.css?url&no-inline";

export { isVivellarSewingLanding } from "@/lib/vivellar-editorial-matches";

const ART_SIZES = "auto, (min-width: 1280px) 590px, (min-width: 1024px) calc(54vw - 86px), (min-width: 768px) calc(50vw - 44px), calc(100vw - 32px)";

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
    <section className="vivellar-sewing-landing" aria-labelledby="vivellar-costura-inicio" data-editorial-section="">
      <section className="hero" aria-labelledby="vivellar-costura-inicio">
        <div className="wrap split">
          <div className="copy">
            <div className="seam" aria-hidden="true"><Scissors size={22} strokeWidth={1.7} /></div>
            <h2 id="vivellar-costura-inicio">Faça pequenas costuras e reparos em casa</h2>
            <p className="lede">A barra da calça ficou comprida? A costura da camisa abriu? Com a <strong>mini máquina de costura da Vivellar</strong>, você faz esses pequenos ajustes em calças, camisas e blusas sem precisar levar cada peça pra consertar fora.</p>
            <p>São <strong>duas velocidades</strong> pra costurar no seu ritmo.</p>
            <ul className="tags" aria-label="Destaques"><li><SewingArt kind="spool" />12 tipos de ponto</li><li><SewingArt kind="speed" />Duas velocidades</li><li><SewingArt kind="light" />Luz LED</li></ul>
          </div>
          <figure className="art">
            <VivellarLazyDemo
              videoUrl="/product-landings/costura/demonstracao-costura.mp4"
              videoLabel="Demonstração da mini máquina costurando tecidos verde e preto"
            />
          </figure>
        </div>
      </section>
    
      <section className="section" aria-labelledby="vivellar-costura-pontos">
        <div className="wrap split reverse">
          <div className="copy">
            <h3 id="vivellar-costura-pontos">O ponto certo</h3>
            <p>O seletor reúne <strong>12 padrões de costura</strong>, incluindo pontos retos, zigue-zague e decorativos. Você escolhe o acabamento de acordo com a peça e o resultado que quer.</p>
            <dl className="bullets">
              <div><dt><StitchSample kind="straight" />Ponto reto</dt><dd>Para unir tecidos e refazer uma costura que soltou.</dd></div>
              <div><dt><StitchSample kind="zigzag" />Zigue-zague</dt><dd>Para dar acabamento às bordas.</dd></div>
              <div><dt><StitchSample kind="loop" />Pontos decorativos</dt><dd>Para personalizar uma peça com detalhes visíveis.</dd></div>
            </dl>
          </div>
          <figure className="art"><img {...sewingArtSources("pontos", 940)} width="940" height="940" alt="Seletor de pontos da máquina e exemplos ilustrados de costura reta, zigue-zague e pontos decorativos em tecido lilás." loading="lazy" decoding="async" /></figure>
        </div>
      </section>
    
      <section className="section band" aria-labelledby="vivellar-costura-recursos">
        <div className="wrap">
          <div className="intro">
            <h3 id="vivellar-costura-recursos">Detalhes da máquina</h3>
            <p>A <strong>luz LED</strong> ilumina a área da agulha. O <strong>braço livre</strong> facilita o manuseio de barras e mangas, e a <strong>gaveta</strong> deixa as peças pequenas à mão.</p>
          </div>
          <div className="visual-duo">
            <figure className="art"><img {...sewingArtSources("recursos", 1000)} width="1000" height="1000" alt="Quatro detalhes da máquina: gaveta para acessórios, iluminação LED, pontos decorativos e braço livre." loading="lazy" decoding="async" /></figure>
            <figure className="art"><img {...sewingArtSources("detalhes", 1000)} width="1000" height="1000" alt="Área da bobina em detalhe e exemplo ilustrativo de costura em tecido." loading="lazy" decoding="async" /></figure>
          </div>
        </div>
      </section>
    
      <section className="section" aria-labelledby="vivellar-costura-ideias">
        <div className="wrap split">
          <div className="copy">
            <h3 id="vivellar-costura-ideias">Do ajuste ao projeto</h3>
            <p>Encurte a barra de uma calça, ajuste uma roupa ou faça uma capa de almofada. Dá pra começar com um conserto simples e experimentar outros acabamentos <strong>no seu tempo</strong>.</p>
          </div>
          <figure className="art"><img {...sewingArtSources("ideias", 1000)} width="1000" height="1000" alt="Máquina branca e lilás e exemplos de uso: ajustes em roupas, barras, capas de almofada e cortinas leves." loading="lazy" decoding="async" /></figure>
        </div>
      </section>
    
      <section className="section band end" aria-labelledby="vivellar-costura-ficha">
        <div className="wrap">
          <div className="split reverse">
            <div className="copy">
              <h3 id="vivellar-costura-ficha">Conheça a máquina de perto</h3>
              <p>Veja onde ficam o controle de velocidade, o botão de retrocesso, a gaveta e o enchedor de bobina antes de começar.</p>
            </div>
            <figure className="art"><img {...sewingArtSources("guia", 1000)} width="1000" height="1000" alt="Ilustração da máquina com detalhes do enchedor de bobina, seletor de pontos, retrocesso, lâmpada, gaveta e controles de velocidade." loading="lazy" decoding="async" /></figure>
          </div>
          <div className="sheet">
            <div>
              <h4><ListChecks aria-hidden size={21} />Informações adicionais</h4>
              <dl className="facts">
                <div><dt>Acionamento</dt><dd>Elétrico</dd></div>
                <div><dt>Alimentação</dt><dd>Bivolt</dd></div>
                <div><dt>Portátil</dt><dd>Sim</dd></div>
                <div><dt>Bobina e enchedor</dt><dd>Sim</dd></div>
                <div><dt>Braço livre e botão de retrocesso</dt><dd>Sim</dd></div>
                <div><dt>Cortador de linha</dt><dd>Sim</dd></div>
                <div><dt>Regulador de tensão do fio</dt><dd>Sim</dd></div>
                <div><dt>Trava de segurança</dt><dd>Sim</dd></div>
                <div><dt>Visor transparente</dt><dd>Sim</dd></div>
                <div><dt>Funcionamento silencioso</dt><dd>Sim</dd></div>
              </dl>
            </div>
            <div>
              <h4><PackageOpen aria-hidden size={21} />O que vem na caixa</h4>
              <ul className="box">
                <li><strong>01</strong><span>Máquina de Costura Multifuncional com 12 Pontos Bivolt</span></li>
                <li><strong>01</strong><span>Pedal de acionamento para maior praticidade e controle durante a costura</span></li>
                <li><strong>01</strong><span>Fonte de alimentação</span></li>
                <li><strong>01</strong><span>Manual do usuário</span></li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </section>
  );
}
