import { PROCESSOR_ART } from "@/lib/vivellar-processor";
import "./vivellar-processor-landing.css";
import { VivellarLazyDemo } from "./VivellarLazyDemo";

export function VivellarProcessorLanding() {
  return (
    <section className="vivellar-processor-landing" data-editorial-section="processador" aria-labelledby="vivellar-processador-titulo">
      <section className="hero">
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <h2 id="vivellar-processador-titulo">A receita pede tudo picado.<br/><em>Não precisa ser tudo na mão.</em></h2>
              <p className="intro">A cenoura do refogado, o alho do tempero, a carne do recheio. Com o processador Vivellar, você pode picar legumes, preparar temperos e triturar carne sem osso, sem ficar na tábua a cada ingrediente.</p>
            </div>
            <figure className="art hero-art">
              <VivellarLazyDemo
                videoUrl="/product-landings/processador/v1/demonstracao-quadrada.mp4"
                videoLabel="Demonstração do processador no preparo de carne, pimentão e alho"
                photo={PROCESSOR_ART.hero}
                photoSize={900}
                photoAlt="Processador com alça, tigela de inox e acessórios na bancada da cozinha."
              />
            </figure>
          </div>
        </section>

      <section className="ideas section wrap" aria-labelledby="vivellar-processor-ideias">
          <div className="section-head">
            <h2 id="vivellar-processor-ideias">Vários ingredientes, um só processador</h2>
            <p>Use a lâmina para picar ou triturar, conforme o ingrediente e a textura que a receita pede.</p>
          </div>
          <div className="uses">
            <div><h3>Legumes e frutas</h3><p>Pique brócolis e couve-flor para uma salada ou maçã sem sementes para um doce.</p></div>
            <div><h3>Temperos frescos</h3><p>Processe alho, salsinha e coentro para fazer a sua própria mistura de temperos.</p></div>
            <div><h3>Carne sem osso</h3><p>Triture a carne cortada em cubos para preparar molhos, recheios e outras receitas.</p></div>
          </div>
          <div className="media-grid single">
            <figure className="art"><img {...PROCESSOR_ART.prep} width={1000} height={1000} loading="lazy" decoding="async" alt="Recipiente com legumes picados, cercado por porções de carne, frutas e temperos."/></figure>
            </div>
        </section>

      <section className="band" aria-labelledby="vivellar-processor-detalhes">
          <div className="wrap section">
            <div className="section-head">
              <h2 id="vivellar-processor-detalhes">Recipiente de inox e motor com alça</h2>
              <p>O recipiente de inox acomoda os ingredientes, e a alça oferece um ponto firme para segurar a unidade do motor na hora de retirar a parte de cima.</p>
            </div>
            </div>
        </section>

      <section className="wrap section" aria-labelledby="vivellar-processor-uso">
          <div className="section-head">
            <h2 id="vivellar-processor-uso">Como usar o processador</h2>
            <p>Monte o conjunto com o aparelho fora da tomada. Siga as orientações do manual para o encaixe e o limite de enchimento.</p>
          </div>
          <ol className="steps">
            <li>Encaixe a lâmina no recipiente.</li>
            <li>Adicione os ingredientes.</li>
            <li>Feche o recipiente e encaixe o motor.</li>
            <li>Com tudo montado, conecte à tomada e acione o motor.</li>
          </ol>
          <p className="caption">Ilustrações de montagem. Siga o manual da sua versão.</p>
          <div className="media-grid">
            <figure className="art"><img {...PROCESSOR_ART.assembly} width={1000} height={1000} loading="lazy" decoding="async" alt="Montagem em quatro etapas: encaixar a lâmina, adicionar os ingredientes, fechar e ligar."/></figure>
            <figure className="art"><img {...PROCESSOR_ART.fit} width={1000} height={1000} loading="lazy" decoding="async" alt="Ilustração que compara o encaixe correto e o incorreto da lâmina."/></figure>
          </div>
        </section>

      <section className="band" aria-labelledby="vivellar-processor-limpeza">
          <div className="wrap section split">
            <div className="section-head">
              <h2 id="vivellar-processor-limpeza">Desmonte para limpar</h2>
              <p>Depois de desligar e tirar o plugue da tomada, espere a lâmina parar por completo. Lave a tigela separadamente e limpe as demais peças conforme o manual.</p>
              <p>Segure a lâmina pelo eixo, longe dos gumes. A unidade do motor não deve ser mergulhada em água.</p>
            </div>
            <figure className="art"><img {...PROCESSOR_ART.cleaning} width={820} height={820} loading="lazy" decoding="async" alt="Antes e depois da lavagem da tigela de inox, já separada do motor."/></figure>
          </div>
        </section>

      <section className="wrap section questions" aria-labelledby="vivellar-processor-duvidas">
          <div className="section-head">
            <h2 id="vivellar-processor-duvidas">Dúvidas frequentes</h2>
          </div>
          <dl>
            <div>
              <dt>1. O que posso preparar com ele?</dt>
              <dd>Você pode picar legumes, frutas e temperos para adiantar o preparo de saladas, refogados, molhos e outras receitas.</dd>
            </div>
            <div>
              <dt>2. Ele também tritura carne?</dt>
              <dd>Sim. Utilize carne sem osso, cortada em cubos, para preparar molhos e recheios. Respeite o limite de enchimento indicado no manual.</dd>
            </div>
            <div>
              <dt>3. Qual é a diferença entre as versões de 2 e 3 litros?</dt>
              <dd>A diferença é a capacidade do recipiente. A versão de 3 litros oferece mais espaço; escolha conforme a quantidade que você costuma preparar.</dd>
            </div>
            <div>
              <dt>4. Preciso escolher a voltagem?</dt>
              <dd>Sim. Selecione a versão de 110V ou 220V compatível com a sua tomada antes de finalizar a compra.</dd>
            </div>
            <div>
              <dt>5. Qual é a potência do processador?</dt>
              <dd>O modelo anunciado tem motor de 300W.</dd>
            </div>
            <div>
              <dt>6. O recipiente é de inox?</dt>
              <dd>Sim. O recipiente é de aço inox e pode ser lavado separadamente da unidade do motor.</dd>
            </div>
            <div>
              <dt>7. Como faço a limpeza?</dt>
              <dd>Desligue o aparelho, retire da tomada e espere as lâminas pararem. Lave o recipiente separadamente e limpe as demais peças conforme o manual. Nunca mergulhe a unidade do motor em água.</dd>
            </div>
          </dl>
        </section>
    </section>
  );
}
