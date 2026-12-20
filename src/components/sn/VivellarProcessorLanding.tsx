import { BookOpen, ChefHat, Droplets, ShieldAlert } from "lucide-react";
import { PROCESSOR_ART } from "@/lib/vivellar-processor";
import "./vivellar-processor-landing.css";
import { VivellarLazyDemo } from "./VivellarLazyDemo";

function IngredientArt({ kind }: { kind: "vegetables" | "herbs" | "meat" }) {
  return (
    <svg aria-hidden="true" width="56" height="56" viewBox="0 0 64 64" fill="none" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="32" cy="32" r="30" fill="#fff3e4" />
      {kind === "vegetables" && (
        <g stroke="#883d1e">
          <path fill="#96b95d" stroke="#446630" d="M35 23Q24 3 36 9L40 19Q42 2 49 8Q53 11 44 21Q63 12 55 23L42 28Z"/>
          <path fill="#ff943a" d="M11 52Q21 24 29 21C39 16 50 29 41 37Q29 47 13 54Q10 55 11 52Z"/>
          <path d="M23 28l6 5m-12 6 4 3m10 2-3-3m13-5-4-3"/>
          <path stroke="white" d="M30 25q4-2 7 1"/>
        </g>
      )}
      {kind === "herbs" && (
        <g stroke="#426338">
          <path fill="#a7cb72" d="M28 43Q6 40 11 18Q32 20 28 43ZM30 29Q20 13 40 7Q46 24 30 29Z"/>
          <path fill="#74aa59" d="M30 43Q31 20 55 23Q54 45 30 43Z"/>
          <path d="M22 55Q30 43 30 29L35 17M28 44 17 27M28 46Q36 35 47 29M39 34l1-6m-1 6 7 1"/>
        </g>
      )}
      {kind === "meat" && (
        <g stroke="#8c3930">
          <path fill="#de7151" d="M10 34Q8 48 19 51T47 48Q57 45 55 32L42 22Z"/>
          <path fill="#ffdfbf" d="M12 29C17 21 30 9 43 15S61 40 48 44Q30 51 16 44Q6 40 12 29Z"/>
          <path fill="#ee8064" d="M17 30Q38 5 49 27Q59 44 26 42Q8 40 17 30Z"/>
          <ellipse cx="39" cy="29" rx="6" ry="5" fill="#fff8ef"/>
          <path stroke="#fff1da" d="m21 33 6-6m-2 10 4-4"/>
        </g>
      )}
    </svg>
  );
}

export function VivellarProcessorLanding() {
  return (
    <section className="vivellar-processor-landing" data-editorial-section="processador" aria-labelledby="vivellar-processador-titulo">
      <section className="hero">
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <div className="recipe-mark" aria-hidden="true"><ChefHat size={27} /></div>
              <h2 id="vivellar-processador-titulo">A receita pede tudo picado.<br/><em>Não precisa ser tudo na mão.</em></h2>
              <p className="intro">A cenoura do refogado, o alho do tempero, a carne do recheio. Com o processador Vivellar, você pode <strong>picar legumes, preparar temperos e triturar carne sem osso</strong>, sem ficar na tábua a cada ingrediente.</p>
            </div>
            <figure className="art hero-art">
              <VivellarLazyDemo
                videoUrl="/product-landings/processador/v1/demonstracao-quadrada.mp4"
                videoLabel="Demonstração do processador no preparo de carne, pimentão e alho"
              />
            </figure>
          </div>
        </section>

      <section className="ideas section wrap" aria-labelledby="vivellar-processor-ideias">
          <div className="section-head">
            <h2 id="vivellar-processor-ideias">Vários ingredientes, <em>um só processador</em></h2>
            <p>Use a lâmina para picar ou triturar, conforme o ingrediente e a textura que a receita pede.</p>
          </div>
          <div className="uses">
            <div><IngredientArt kind="vegetables" /><h3>Legumes e frutas</h3><p>Pique brócolis e couve-flor para uma salada ou maçã sem sementes para um doce.</p></div>
            <div><IngredientArt kind="herbs" /><h3>Temperos frescos</h3><p>Processe alho, salsinha e coentro para fazer a sua própria mistura de temperos.</p></div>
            <div><IngredientArt kind="meat" /><h3>Carne sem osso</h3><p>Triture a carne cortada em cubos para preparar molhos, recheios e outras receitas.</p></div>
          </div>
          <div className="media-grid single">
            <figure className="art"><img {...PROCESSOR_ART.prep} width={1000} height={1000} loading="lazy" decoding="async" alt="Recipiente com legumes picados, cercado por porções de carne, frutas e temperos."/></figure>
            </div>
        </section>

      <section className="band" aria-labelledby="vivellar-processor-detalhes">
          <div className="wrap section">
            <div className="section-head">
              <h2 id="vivellar-processor-detalhes">Recipiente de inox e <em>motor com alça</em></h2>
              <p>O recipiente de inox acomoda os ingredientes, e a alça oferece um ponto firme para segurar a unidade do motor na hora de retirar a parte de cima.</p>
            </div>
            </div>
        </section>

      <section className="wrap section" aria-labelledby="vivellar-processor-uso">
          <div className="section-head">
            <h2 id="vivellar-processor-uso">Como usar o processador</h2>
            <p>Monte o conjunto com o aparelho <strong>fora da tomada</strong>. Siga as orientações do manual para o encaixe e o limite de enchimento.</p>
          </div>
          <ol className="steps">
            <li>Encaixe a lâmina no recipiente.</li>
            <li>Adicione os ingredientes.</li>
            <li>Feche o recipiente e encaixe o motor.</li>
            <li>Com tudo montado, conecte à tomada e acione o motor.</li>
          </ol>
          <p className="caption"><BookOpen size={17} aria-hidden="true" />Ilustrações de montagem. Siga o manual da sua versão.</p>
          <div className="media-grid">
            <figure className="art"><img {...PROCESSOR_ART.assembly} width={1000} height={1000} loading="lazy" decoding="async" alt="Montagem em quatro etapas: encaixar a lâmina, adicionar os ingredientes, fechar e ligar."/></figure>
            <figure className="art"><img {...PROCESSOR_ART.fit} width={1000} height={1000} loading="lazy" decoding="async" alt="Ilustração que compara o encaixe correto e o incorreto da lâmina."/></figure>
          </div>
        </section>

      <section className="band" aria-labelledby="vivellar-processor-limpeza">
          <div className="wrap section split">
            <div className="section-head">
              <Droplets className="wash" size={27} aria-hidden="true" />
              <h2 id="vivellar-processor-limpeza">Desmonte <em>para limpar</em></h2>
              <p>Depois de desligar e tirar o plugue da tomada, espere a lâmina parar por completo. Lave a tigela separadamente e limpe as demais peças conforme o manual.</p>
              <p className="safety"><ShieldAlert size={21} aria-hidden="true" />Segure a lâmina pelo eixo, longe dos gumes. <strong>A unidade do motor não deve ser mergulhada em água.</strong></p>
            </div>
            <figure className="art"><img {...PROCESSOR_ART.cleaning} width={820} height={820} loading="lazy" decoding="async" alt="Antes e depois da lavagem da tigela de inox, já separada do motor."/></figure>
          </div>
        </section>

      <section className="wrap section questions" aria-labelledby="vivellar-processor-duvidas">
          <div className="section-head">
            <h2 id="vivellar-processor-duvidas">Dúvidas <em>frequentes</em></h2>
          </div>
          <dl>
            <div>
              <dt><span>1.</span> O que posso preparar com ele?</dt>
              <dd>Você pode picar legumes, frutas e temperos para adiantar o preparo de saladas, refogados, molhos e outras receitas.</dd>
            </div>
            <div>
              <dt><span>2.</span> Ele também tritura carne?</dt>
              <dd>Sim. Utilize carne sem osso, cortada em cubos, para preparar molhos e recheios. Respeite o limite de enchimento indicado no manual.</dd>
            </div>
            <div>
              <dt><span>3.</span> Qual é a diferença entre as versões de 2 e 3 litros?</dt>
              <dd>A diferença é a capacidade do recipiente. A versão de 3 litros oferece mais espaço; escolha conforme a quantidade que você costuma preparar.</dd>
            </div>
            <div>
              <dt><span>4.</span> Preciso escolher a voltagem?</dt>
              <dd>Sim. Selecione a versão de 110V ou 220V compatível com a sua tomada antes de finalizar a compra.</dd>
            </div>
            <div>
              <dt><span>5.</span> Qual é a potência do processador?</dt>
              <dd>O modelo anunciado tem motor de 300W.</dd>
            </div>
            <div>
              <dt><span>6.</span> O recipiente é de inox?</dt>
              <dd>Sim. O recipiente é de aço inox e pode ser lavado separadamente da unidade do motor.</dd>
            </div>
            <div>
              <dt><span>7.</span> Como faço a limpeza?</dt>
              <dd>Desligue o aparelho, retire da tomada e espere as lâminas pararem. Lave o recipiente separadamente e limpe as demais peças conforme o manual. Nunca mergulhe a unidade do motor em água.</dd>
            </div>
          </dl>
        </section>
    </section>
  );
}
