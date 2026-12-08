const FAQ = [
  ["Você atende em domicílio?", "Sim, em Montes Claros e região, com agendamento. Também faço atendimento remoto para configurações e dúvidas."],
  ["Quanto tempo leva para formatar um computador?", "Em geral, no mesmo dia. Faço backup dos seus arquivos antes e deixo programas e drivers configurados."],
  ["Os orçamentos têm custo?", "Não. Me chame no WhatsApp, explique o problema e recebo você sem compromisso."],
  ["Você faz sites para pessoas físicas?", "Sim: currículo online, portfólio, página de autônomo e sites pessoais. Não atendo empresas."],
  ["As licenças são originais?", "Sim. Você recebe a licença ativada e a nota fiscal da compra."],
];

export const Faq = () => (
  <section id="faq" className="py-20 sm:py-24 bg-zinc-50">
    <div className="max-w-3xl mx-auto px-4 sm:px-6">
      <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-8">Perguntas frequentes</h2>
      <div className="divide-y divide-zinc-200 border-y border-zinc-200">
        {FAQ.map(([q, a]) => (
          <details key={q} className="group py-4">
            <summary className="cursor-pointer font-semibold text-zinc-900 list-none flex justify-between gap-4">
              {q}<span aria-hidden="true" className="text-zinc-500 group-open:rotate-45 transition-transform">+</span>
            </summary>
            <p className="mt-3 text-zinc-600 leading-relaxed">{a}</p>
          </details>
        ))}
      </div>
    </div>
  </section>
);

export const Privacy = () => (
  <section id="privacidade" className="py-12 bg-zinc-100 border-t border-zinc-200">
    <div className="max-w-3xl mx-auto px-4 sm:px-6 text-sm text-zinc-600 leading-relaxed">
      <h2 className="text-lg font-bold text-zinc-900 mb-2">Privacidade (LGPD)</h2>
      <p>Este site não coleta dados automaticamente. Quando você me chama por WhatsApp, telefone ou e-mail, uso seu nome e contato apenas para responder e prestar o serviço combinado, sem compartilhar com terceiros. Para pedir a exclusão dos seus dados, escreva para marconebritt@gmail.com.</p>
      <h2 id="termos" className="text-lg font-bold text-zinc-900 mt-6 mb-2">Termos</h2>
      <p>Orçamentos são gratuitos e sem compromisso. Valores e prazos são combinados antes de iniciar cada serviço.</p>
    </div>
  </section>
);
