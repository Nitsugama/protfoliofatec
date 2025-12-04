export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-6 py-8">
          <h1 className="text-slate-900 mb-2">Portfolio de Sociedade e Tecnologia</h1>
          <p className="text-slate-600">Nicolas Rossi</p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-6 py-12">
        <div className="space-y-12">
          
          {/* Introduction */}
          <section className="bg-white rounded-lg shadow-sm p-8 border border-slate-200">
            <p className="text-slate-700">
              Este portfolio apresenta as atividades desenvolvidas durante o semestre na disciplina de 
              Sociedade e Tecnologia, explorando conceitos fundamentais sobre cibercultura, modernidade 
              líquida e hipermídia.
            </p>
          </section>

          {/* Atividade 1 - Cibercultura */}
          <section className="bg-white rounded-lg shadow-sm p-8 border border-slate-200">
            <div className="mb-4">
              <span className="inline-block px-3 py-1 bg-blue-100 text-blue-800 rounded-full mb-3" style={{ fontSize: '0.875rem' }}>
                Atividade 1
              </span>
              <h2 className="text-slate-900 mb-3">A Internet como Espaço Cultural e Coletivo</h2>
            </div>
            
            <div className="prose prose-slate max-w-none">
              <p className="text-slate-700 mb-4">
                A cibercultura, como apresentada por Pierre Lévy, é algo que vai muito além de pensar na 
                internet apenas como tecnologia. Ela representa um espaço cultural, um novo ambiente onde a 
                gente cria, compartilha e transforma informações de forma coletiva. O que mais me chama a 
                atenção nesse conceito é a ideia de inteligência coletiva: cada pessoa traz um pouco do seu 
                conhecimento e, quando tudo isso se junta, o resultado é muito maior do que qualquer indivíduo 
                conseguiria sozinho. Esse pensamento mostra como estamos conectados em algo que não é só 
                técnico, mas também humano.
              </p>
              
              <p className="text-slate-700 mb-4">
                Os impactos sociais da cibercultura são claros no nosso dia a dia. Hoje, nos comunicamos, 
                aprendemos e até trabalhamos por meio de redes digitais. Isso muda a forma como construímos 
                relações, como consumimos informações e como nos organizamos em comunidade. Do lado cultural, 
                ela abre espaço para novas linguagens, novas formas de expressão e até mesmo para questionarmos 
                o que é "real" ou "virtual". A cada interação, estamos reforçando essa cultura digital que já 
                é parte essencial da vida moderna.
              </p>
              
              <p className="text-slate-700 mb-4">
                No campo tecnológico, a cibercultura nos mostra que a tecnologia deixou de ser apenas uma 
                ferramenta e passou a ser quase uma extensão de nós mesmos. Como estudante de Análise e 
                Desenvolvimento de Sistemas, vejo isso de forma muito prática: cada código, cada aplicação, 
                cada sistema que criamos faz parte desse movimento maior de construção coletiva do conhecimento. 
                Não estamos só programando máquinas, mas criando formas de interação que influenciam diretamente 
                na vida das pessoas.
              </p>
              
              <p className="text-slate-700">
                Pensando nas implicações para a nossa área, fica claro que compreender a cibercultura é 
                fundamental. Não basta apenas dominar a parte técnica; precisamos entender o impacto que nossas 
                criações têm na sociedade e na forma como as pessoas vivem e se relacionam. Esse olhar mais 
                humano é o que nos ajuda a desenvolver soluções mais relevantes, que façam sentido dentro de 
                um mundo cada vez mais conectado.
              </p>
            </div>
            
            <div className="mt-6 pt-6 border-t border-slate-200">
              <p className="text-slate-500 italic">
                Capítulo do ebook colaborativo sobre a Cibercultura de Pierre Lévy
              </p>
            </div>
          </section>

          {/* Atividade 2 - Modernidade Líquida */}
          <section className="bg-white rounded-lg shadow-sm p-8 border border-slate-200">
            <div className="mb-4">
              <span className="inline-block px-3 py-1 bg-purple-100 text-purple-800 rounded-full mb-3" style={{ fontSize: '0.875rem' }}>
                Atividade 2
              </span>
              <h2 className="text-slate-900 mb-3">Reflexões sobre a Modernidade Líquida de Bauman</h2>
            </div>
            
            <div className="prose prose-slate max-w-none">
              <p className="text-slate-700 mb-4">
                O conceito de Modernidade Líquida, elaborado por Zygmunt Bauman, ajuda a entender como as 
                relações humanas, sociais e até profissionais se tornaram mais instáveis e flexíveis no mundo 
                contemporâneo. Vivemos em um tempo em que nada parece fixo ou permanente: vínculos afetivos se 
                dissolvem rapidamente, carreiras mudam de rumo com frequência e até nossa identidade é moldada 
                conforme novas tendências digitais. Essa fluidez, ao mesmo tempo em que abre possibilidades, 
                também gera incertezas e inseguranças.
              </p>
              
              <p className="text-slate-700 mb-4">
                No aspecto tecnológico, essa liquidez se torna ainda mais evidente. O avanço constante das 
                ferramentas digitais faz com que sistemas e linguagens de programação se tornem obsoletos em 
                poucos anos, exigindo dos profissionais da área de tecnologia uma atualização contínua. No 
                contexto do curso de Análise e Desenvolvimento de Sistemas, isso se traduz na necessidade de 
                adaptação: aprender, desaprender e reaprender são práticas essenciais para se manter relevante 
                no mercado.
              </p>
              
              <p className="text-slate-700">
                Por fim, refletir sobre a modernidade líquida nos leva a perceber que vivemos em um cenário de 
                mudanças inevitáveis e aceleradas. Cabe a nós, como futuros desenvolvedores, buscar equilíbrio 
                entre essa fluidez e a criação de soluções tecnológicas que promovam não apenas eficiência, mas 
                também segurança e confiança para as pessoas. Se o mundo se tornou líquido, nosso papel é 
                desenvolver sistemas que ajudem a dar alguma forma a esse fluxo constante.
              </p>
            </div>
            
            <div className="mt-6 pt-6 border-t border-slate-200">
              <p className="text-slate-500 italic">
                Capítulo sobre Modernidade Líquida de Zygmunt Bauman
              </p>
            </div>
          </section>

          {/* Atividade 3 - Podcast */}
          <section className="bg-white rounded-lg shadow-sm p-8 border border-slate-200">
            <div className="mb-4">
              <span className="inline-block px-3 py-1 bg-green-100 text-green-800 rounded-full mb-3" style={{ fontSize: '0.875rem' }}>
                Atividade 3
              </span>
              <h2 className="text-slate-900 mb-3">Podcast: Cibercultura e Modernidade Líquida</h2>
            </div>
            
            <p className="text-slate-700 mb-6">
              Podcast gravado discutindo os conceitos de Cibercultura de Pierre Lévy e Modernidade Líquida 
              de Zygmunt Bauman, explorando suas implicações no contexto tecnológico e social contemporâneo.
            </p>
            
            <div className="bg-slate-50 rounded-lg p-6 border border-slate-200">
              <iframe 
                src="https://open.spotify.com/embed/episode/41eu8y1sEMjbJQS36Wui6J?utm_source=generator" 
                width="100%" 
                height="232" 
                frameBorder="0" 
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" 
                loading="lazy"
                className="rounded"
              ></iframe>
            </div>
            
            <div className="mt-4">
              <a 
                href="https://open.spotify.com/episode/41eu8y1sEMjbJQS36Wui6J?si=5d86863e508848c3" 
                target="_blank" 
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-green-600 hover:text-green-700 transition-colors"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/>
                </svg>
                <span>Ouvir no Spotify</span>
              </a>
            </div>
          </section>

          {/* Atividade 4 - De Platão à Salsicha */}
          <section className="bg-white rounded-lg shadow-sm p-8 border border-slate-200">
            <div className="mb-4">
              <span className="inline-block px-3 py-1 bg-amber-100 text-amber-800 rounded-full mb-3" style={{ fontSize: '0.875rem' }}>
                Atividade 4
              </span>
              <h2 className="text-slate-900 mb-3">Trabalho sobre Hipermídia</h2>
            </div>
            
            <p className="text-slate-700 mb-4">
              Desenvolvimento de trabalho acadêmico sobre o tema "De Platão à Salsicha", extraído do livro 
              sobre hipermídia de Lucia Santaella.
            </p>
            
            <p className="text-slate-700">
              O trabalho explora as transformações na comunicação e nos meios de transmissão do conhecimento, 
              desde os conceitos filosóficos clássicos até as manifestações contemporâneas da hipermídia, 
              analisando como a tecnologia digital reconfigura nossa relação com a informação e o conhecimento.
            </p>
          </section>

        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 mt-16">
        <div className="max-w-4xl mx-auto px-6 py-8">
          <p className="text-slate-600 text-center">
            Portfolio desenvolvido para a disciplina de Sociedade e Tecnologia
          </p>
          <p className="text-slate-500 text-center mt-2">
            Nicolas Rossi - Análise e Desenvolvimento de Sistemas
          </p>
        </div>
      </footer>
    </div>
  );
}
