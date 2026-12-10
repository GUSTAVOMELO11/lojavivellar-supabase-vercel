import { ROOT_STOREFRONT_ID } from "@/lib/storefront-urls";
import { VivellarLazyDemo } from "./VivellarLazyDemo";
import "./vivellar-sewing-landing.css";

const SEWING_PRODUCT_ID = "6bd51b60-cc82-4b61-a91a-81afc97ab835";
const SEWING_SLUG = "mini-maquina-de-costura";

export function isVivellarSewingLanding(storeId: string, productId: string, slug: string, editorPreview: boolean) {
  return !editorPreview && storeId === ROOT_STOREFRONT_ID && productId === SEWING_PRODUCT_ID && slug === SEWING_SLUG;
}

export function VivellarSewingLanding() {
  return (
    <section className="vivellar-sewing-landing" aria-labelledby="vivellar-costura-inicio" data-editorial-section="">
      <section className="hero" aria-labelledby="vivellar-costura-inicio">
        <div className="wrap split">
          <div className="copy">
            <h2 id="vivellar-costura-inicio">Pequenos consertos, <em>grandes facilidades!</em></h2>
            <p className="lede">A costura soltou ou a barra ficou comprida? Com a mini máquina de costura elétrica, você resolve pequenos ajustes em casa e tira seus projetos do papel.</p>
            <p>Compacta, fácil de guardar e com duas velocidades para costurar no seu ritmo.</p>
            <ul className="tags" aria-label="Destaques"><li>12 tipos de ponto</li><li>Duas velocidades</li><li>Luz LED</li></ul>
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
            <p>O seletor reúne 12 padrões de costura, incluindo pontos retos, zigue-zague e decorativos. Você escolhe o acabamento de acordo com a peça e o resultado que quer.</p>
            <dl className="bullets">
              <div><dt>Ponto reto</dt><dd>Para unir tecidos e refazer uma costura que soltou.</dd></div>
              <div><dt>Zigue-zague</dt><dd>Para dar acabamento às bordas.</dd></div>
              <div><dt>Pontos decorativos</dt><dd>Para personalizar uma peça com detalhes visíveis.</dd></div>
            </dl>
          </div>
          <figure className="art"><img src="/product-landings/costura/pontos.webp" width="940" height="940" alt="Seletor de pontos da máquina e exemplos ilustrados de costura reta, zigue-zague e pontos decorativos em tecido lilás." loading="lazy" decoding="async" /></figure>
        </div>
      </section>
    
      <section className="section band" aria-labelledby="vivellar-costura-recursos">
        <div className="wrap">
          <div className="intro">
            <h3 id="vivellar-costura-recursos">Detalhes da máquina</h3>
            <p>A luz LED ilumina a área da agulha. O braço livre facilita o manuseio de barras e mangas, e a gaveta deixa as peças pequenas à mão.</p>
          </div>
          <div className="visual-duo">
            <figure className="art"><img src="/product-landings/costura/recursos.webp" width="1000" height="1000" alt="Quatro detalhes da máquina: gaveta para acessórios, iluminação LED, pontos decorativos e braço livre." loading="lazy" decoding="async" /></figure>
            <figure className="art"><img src="/product-landings/costura/detalhes.webp" width="1000" height="1000" alt="Área da bobina em detalhe e exemplo ilustrativo de costura em tecido." loading="lazy" decoding="async" /></figure>
          </div>
        </div>
      </section>
    
      <section className="section" aria-labelledby="vivellar-costura-ideias">
        <div className="wrap split">
          <div className="copy">
            <h3 id="vivellar-costura-ideias">Do ajuste ao projeto</h3>
            <p>Encurte a barra de uma calça, ajuste uma roupa ou faça uma capa de almofada. Dá pra começar com um conserto simples e experimentar outros acabamentos no seu tempo.</p>
          </div>
          <figure className="art"><img src="/product-landings/costura/ideias.webp" width="1000" height="1000" alt="Máquina branca e lilás e exemplos de uso: ajustes em roupas, barras, capas de almofada e cortinas leves." loading="lazy" decoding="async" /></figure>
        </div>
      </section>
    
      <section className="section band end" aria-labelledby="vivellar-costura-ficha">
        <div className="wrap">
          <div className="split reverse">
            <div className="copy">
              <h3 id="vivellar-costura-ficha">Conheça a máquina de perto</h3>
              <p>Veja onde ficam o controle de velocidade, o botão de retrocesso, a gaveta e o enchedor de bobina antes de começar.</p>
              <p className="note">As artes são ilustrativas. Para a montagem e o ajuste dos pontos, siga o manual do modelo.</p>
            </div>
            <figure className="art"><img src="/product-landings/costura/guia.webp" width="1000" height="1000" alt="Ilustração da máquina com detalhes do enchedor de bobina, seletor de pontos, retrocesso, lâmpada, gaveta e controles de velocidade." loading="lazy" decoding="async" /></figure>
          </div>
          <div className="sheet">
            <div>
              <h4>Informações adicionais</h4>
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
              <h4>O que vem na caixa</h4>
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
