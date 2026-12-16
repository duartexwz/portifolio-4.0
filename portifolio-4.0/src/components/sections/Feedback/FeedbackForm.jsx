import { useState, useCallback, useMemo } from 'react';
import { m } from 'motion/react';
import { reveal, useReduce } from '../../../context/MayckonContext';
import supabase from '../../../services/supabase.js';

const TOTAL_STARS = 5;

const CATEGORIAS_PROJETO = [
  'Landing Page',
  'Site Institucional',
  'Loja Virtual / E-commerce',
  'Sistema Web',
  'UI/UX Design',
  'Outro',
];

const BENEFICIOS = [
  'Leva menos de 2 minutos',
  'Publicação imediata na página de feedbacks',
  'Seus dados não são compartilhados',
];

const ESTADO_INICIAL = {
  cliente: '',
  cargo: '',
  categoria: '',
  projeto_slug: '',
  avaliacao: 0,
  comentario: '',
};

export function FeedbackForm() {
  const reduceMotion = useReduce();
  const [form, setForm] = useState(ESTADO_INICIAL);
  const [hoverStar, setHoverStar] = useState(0);
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [errorMsg, setErrorMsg] = useState('');

  const setAvaliacao = useCallback(
    (valor) => setForm((atual) => ({ ...atual, avaliacao: valor })),
    []
  );

  // Gera as iniciais dinamicamente igual ao circle-profile do FeedBackCard
  const iniciais = useMemo(() => {
    const partes = form.cliente.trim().split(/\s+/).filter(Boolean);
    if (partes.length === 0) return 'CL';
    if (partes.length === 1) return partes[0].slice(0, 2).toUpperCase();
    return `${partes[0][0]}${partes[partes.length - 1][0]}`.toUpperCase();
  }, [form.cliente]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    setErrorMsg('');

    if (!form.cliente.trim() || form.avaliacao < 1 || !form.comentario.trim()) {
      setStatus('error');
      setErrorMsg('Preencha o nome, a avaliação em estrelas e o seu depoimento.');
      return;
    }

    try {
      const { error } = await supabase.from('feedbacks').insert([
        {
          cliente: form.cliente.trim(),
          iniciais,
          avaliacao: form.avaliacao,
          categoria: form.categoria || null,
          comentario: form.comentario.trim(),
          projeto_slug: form.projeto_slug.trim() || null,
          cargo: form.cargo.trim() || null,
          principal: false,
          destaque: false,
          aprovado: true,
        },
      ]);

      if (error) throw error;

      setStatus('success');
      setForm(ESTADO_INICIAL);
    } catch (err) {
      setStatus('error');
      setErrorMsg(
        err.message || 'Não foi possível enviar o feedback. Tente novamente.'
      );
    }
  };

  return (
    <m.section
      id="deixar-feedback"
      className="bg-[var(--color-ea-page)] py-16 md:py-24 text-[var(--color-ea-ink)] font-[var(--font-ea-sans)]"
      initial={{ opacity: 0, transform: 'translateY(18px)' }}
      whileInView={{ opacity: 1, transform: 'translateY(0px)' }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={reveal(reduceMotion, 0.2, 0.9)}
    >
      <div className="mx-auto w-[var(--ea-w)] max-w-[1200px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Coluna Esquerda - Chamada e Benefícios */}
          <div className="lg:col-span-5 flex flex-col gap-5 lg:sticky lg:top-24">
            <p className="font-[var(--font-ea-mono)] text-xs font-semibold uppercase tracking-[0.16em] text-[var(--color-ea-accent)]">
              Sua opinião
            </p>

            <h2 className="font-[var(--font-ea-display)] text-3xl sm:text-4xl lg:text-[42px] font-extrabold leading-[1.12] tracking-tight text-[var(--color-ea-ink)]">
              Trabalhamos juntos? Deixe seu Feedback
            </h2>

            <p className="text-[15px] leading-relaxed text-[var(--color-ea-muted)]">
              Sua avaliação ajuda outras pessoas a conhecerem meu trabalho e
              me ajuda a melhorar a cada projeto.
            </p>

            <ul className="mt-2 flex flex-col gap-3.5">
              {BENEFICIOS.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 text-sm font-medium text-[var(--color-ea-ink)]"
                >
                  <span
                    className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--color-ea-accent)] text-white text-xs"
                    aria-hidden="true"
                  >
                    ✓
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Coluna Direita - Card do Formulário (estilo FeedBackCard) */}
          <div className="lg:col-span-7">
            {status === 'success' ? (
              <div className="rounded-xl border border-[var(--color-ea-ink)]/10 bg-white p-8 sm:p-10 text-center shadow-sm">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[var(--color-ea-paper)] text-xl font-bold text-[var(--color-ea-accent)]">
                  ✓
                </div>
                <h3 className="font-[var(--font-ea-display)] text-xl font-bold text-[var(--color-ea-ink)]">
                  Avaliação enviada com sucesso!
                </h3>
                <p className="mt-2 text-sm text-[var(--color-ea-muted)]">
                  Obrigado pela parceria! Seu depoimento já foi registrado e
                  está disponível na lista de feedbacks.
                </p>
                <button
                  type="button"
                  onClick={() => setStatus('idle')}
                  className="mt-6 inline-flex items-center justify-center rounded-full border border-[var(--color-ea-ink)]/15 px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-[var(--color-ea-ink)] transition hover:border-[var(--color-ea-accent)] hover:text-[var(--color-ea-accent)]"
                >
                  Enviar outro feedback
                </button>
              </div>
            ) : (
              <m.form
                onSubmit={handleSubmit}
                className="flex flex-col gap-5 rounded-xl border border-[var(--color-ea-ink)]/10 bg-white p-6 sm:p-8 shadow-sm transition-all duration-300 hover:border-[var(--color-ea-accent)]/35 hover:shadow-md"
                initial={{ opacity: 0, transform: 'translateY(18px)' }}
                whileInView={{ opacity: 1, transform: 'translateY(0px)' }}
                viewport={{ once: true, margin: '-10% 0px' }}
                transition={reveal(reduceMotion, 0.3, 0.9)}
              >
                {/* Topo estilo FeedBackCard: Avaliação + Badge da Categoria */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--color-ea-ink)]/10 pb-4">
                  <div className="flex flex-col gap-1.5">
                    <span className="text-xs font-semibold text-[var(--color-ea-ink)]">
                      Avaliação <span className="text-[var(--color-ea-accent)]">*</span>
                    </span>
                    <div
                      className="flex items-center gap-1"
                      role="radiogroup"
                      aria-label="Avaliação"
                    >
                      {[...Array(TOTAL_STARS)].map((_, i) => {
                        const estrela = i + 1;
                        const ativa = estrela <= (hoverStar || form.avaliacao);
                        return (
                          <button
                            key={estrela}
                            type="button"
                            onClick={() => setAvaliacao(estrela)}
                            onMouseEnter={() => setHoverStar(estrela)}
                            onMouseLeave={() => setHoverStar(0)}
                            aria-label={`Avaliar com ${estrela} estrela${
                              estrela > 1 ? 's' : ''
                            }`}
                            aria-pressed={estrela <= form.avaliacao}
                            className={`cursor-pointer bg-transparent p-0.5 text-xl leading-none transition-transform duration-150 hover:scale-110 ${
                              ativa
                                ? 'text-[var(--color-ea-accent)]'
                                : 'text-[var(--color-ea-muted)]/35'
                            }`}
                          >
                            ★
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {form.categoria && (
                    <span className="rounded-full border border-[var(--color-ea-ink)]/10 bg-[var(--color-ea-paper)] px-3 py-1 font-[var(--font-ea-mono)] text-[11px] font-medium text-[var(--color-ea-accent)]">
                      {form.categoria}
                    </span>
                  )}
                </div>

                {/* Grid de Inputs (2 colunas) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="fb-cliente"
                      className="text-xs font-semibold text-[var(--color-ea-ink)]"
                    >
                      Nome: <span className="text-[var(--color-ea-accent)]">*</span>
                    </label>
                    <input
                      id="fb-cliente"
                      name="cliente"
                      type="text"
                      required
                      value={form.cliente}
                      onChange={(ev) =>
                        setForm((atual) => ({
                          ...atual,
                          cliente: ev.target.value,
                        }))
                      }
                      placeholder="Nome do cliente ou da empresa..."
                      className="w-full rounded-xl border border-[var(--color-ea-ink)]/12 bg-[var(--color-ea-page)]/70 px-3.5 py-2.5 text-sm text-[var(--color-ea-ink)] placeholder:text-[var(--color-ea-muted)]/70 transition focus:border-[var(--color-ea-accent)] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[var(--color-ea-accent)]/20"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="fb-cargo"
                      className="text-xs font-semibold text-[var(--color-ea-ink)]"
                    >
                      Cargo / Empresa:
                    </label>
                    <input
                      id="fb-cargo"
                      name="cargo"
                      type="text"
                      value={form.cargo}
                      onChange={(ev) =>
                        setForm((atual) => ({ ...atual, cargo: ev.target.value }))
                      }
                      placeholder="Ex: Fundador · JpCroco Store"
                      className="w-full rounded-xl border border-[var(--color-ea-ink)]/12 bg-[var(--color-ea-page)]/70 px-3.5 py-2.5 text-sm text-[var(--color-ea-ink)] placeholder:text-[var(--color-ea-muted)]/70 transition focus:border-[var(--color-ea-accent)] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[var(--color-ea-accent)]/20"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="fb-categoria"
                      className="text-xs font-semibold text-[var(--color-ea-ink)]"
                    >
                      Tipo de Projeto:
                    </label>
                    <select
                      id="fb-categoria"
                      name="categoria"
                      value={form.categoria}
                      onChange={(ev) =>
                        setForm((atual) => ({
                          ...atual,
                          categoria: ev.target.value,
                        }))
                      }
                      className="w-full rounded-xl border border-[var(--color-ea-ink)]/12 bg-[var(--color-ea-page)]/70 px-3.5 py-2.5 text-sm text-[var(--color-ea-ink)] transition focus:border-[var(--color-ea-accent)] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[var(--color-ea-accent)]/20"
                    >
                      <option value="">Selecione a categoria</option>
                      {CATEGORIAS_PROJETO.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label
                      htmlFor="fb-projeto"
                      className="text-xs font-semibold text-[var(--color-ea-ink)]"
                    >
                      Nome do Projeto (opcional):
                    </label>
                    <input
                      id="fb-projeto"
                      name="projeto_slug"
                      type="text"
                      value={form.projeto_slug}
                      onChange={(ev) =>
                        setForm((atual) => ({
                          ...atual,
                          projeto_slug: ev.target.value,
                        }))
                      }
                      placeholder="Ex: Loja Virtual, Sistema de Agendamento"
                      className="w-full rounded-xl border border-[var(--color-ea-ink)]/12 bg-[var(--color-ea-page)]/70 px-3.5 py-2.5 text-sm text-[var(--color-ea-ink)] placeholder:text-[var(--color-ea-muted)]/70 transition focus:border-[var(--color-ea-accent)] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[var(--color-ea-accent)]/20"
                    />
                  </div>
                </div>

                {/* Depoimento */}
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="fb-comentario"
                    className="text-xs font-semibold text-[var(--color-ea-ink)]"
                  >
                    Seu Depoimento:{' '}
                    <span className="text-[var(--color-ea-accent)]">*</span>
                  </label>
                  <textarea
                    id="fb-comentario"
                    name="comentario"
                    required
                    rows={4}
                    value={form.comentario}
                    onChange={(ev) =>
                      setForm((atual) => ({
                        ...atual,
                        comentario: ev.target.value,
                      }))
                    }
                    placeholder="Conte como foi a experiência do briefing à entrega..."
                    className="w-full resize-y rounded-xl border border-[var(--color-ea-ink)]/12 bg-[var(--color-ea-page)]/70 p-3.5 text-sm leading-relaxed text-[var(--color-ea-ink)] placeholder:text-[var(--color-ea-muted)]/70 transition focus:border-[var(--color-ea-accent)] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[var(--color-ea-accent)]/20"
                  />
                </div>

                {/* Rodapé estilo profile-client do FeedBackCard */}
                <div className="flex items-center gap-3 border-t border-[var(--color-ea-ink)]/10 pt-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[var(--color-ea-ink)]/10 bg-[var(--color-ea-paper)] font-[var(--font-ea-display)] text-sm font-bold text-[var(--color-ea-accent)]">
                    {iniciais}
                  </div>
                  <div className="min-w-0 flex-1">
                    <h4 className="truncate text-sm font-semibold text-[var(--color-ea-ink)]">
                      {form.cliente.trim() || 'Seu nome aparecerá aqui'}
                    </h4>
                    <p className="truncate text-xs text-[var(--color-ea-muted)]">
                      {form.cargo.trim() || 'Cargo ou empresa'}
                    </p>
                  </div>
                </div>

                {status === 'error' && (
                  <div className="rounded-lg border border-red-500/30 bg-red-50 px-4 py-2.5 text-xs font-medium text-red-700">
                    {errorMsg}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="mt-1 w-full cursor-pointer rounded-full bg-[var(--color-ea-accent)] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition-all duration-200 hover:brightness-110 hover:shadow-md disabled:cursor-not-allowed disabled:opacity-55"
                >
                  {status === 'sending' ? 'Enviando...' : 'Enviar Avaliação'}
                </button>
              </m.form>
            )}
          </div>
        </div>
      </div>
    </m.section>
  );
}

export default FeedbackForm;
