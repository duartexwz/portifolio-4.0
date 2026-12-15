import { useState, useCallback } from 'react';
import { m } from 'motion/react';
import { reveal, useReduce } from '../../../context/MayckonContext';
import supabase from '../../../services/supabase.js';
import './FeedbackForm.css';

const TOTAL_STARS = 5;

const ESTADO_INICIAL = {
  nome: '',
  email: '',
  telefone: '',
  avaliacao: 0,
  projeto: '',
  cargo: '',
  comentario: '',
};

export function FeedbackForm() {
  const reduceMotion = useReduce();
  const [form, setForm] = useState(ESTADO_INICIAL);
  const [status, setStatus] = useState('idle'); // idle | sending | success | error
  const [errorMsg, setErrorMsg] = useState('');

  const setAvaliacao = useCallback(
    (valor) => setForm((atual) => ({ ...atual, avaliacao: valor })),
    []
  );

  // Máscara de telefone: (11) 99999-9999
  const handleTelefoneChange = useCallback((e) => {
    let valor = e.target.value.replace(/\D/g, '');
    if (valor.length > 11) valor = valor.slice(0, 11);

    if (valor.length > 0) {
      if (valor.length <= 2) {
        valor = `(${valor}`;
      } else if (valor.length <= 7) {
        valor = `(${valor.slice(0, 2)}) ${valor.slice(2)}`;
      } else {
        valor = `(${valor.slice(0, 2)}) ${valor.slice(2, 7)}-${valor.slice(7)}`;
      }
    }

    setForm((atual) => ({ ...atual, telefone: valor }));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    setErrorMsg('');

    if (!form.nome.trim() || form.avaliacao < 1 || !form.comentario.trim()) {
      setStatus('error');
      setErrorMsg('Preencha o nome, a avaliação e o depoimento antes de enviar.');
      return;
    }

    try {
      const { error } = await supabase.from('feedbacks').insert([
        {
          nome: form.nome.trim(),
          email: form.email.trim() || null,
          telefone: form.telefone.replace(/\D/g, '') || null,
          avaliacao: form.avaliacao,
          comentario: form.comentario.trim(),
          projeto_slug: form.projeto.trim() || null,
          cargo: form.cargo.trim() || null,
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
      className="ea-feedback-form-section"
      initial={{ opacity: 0, transform: 'translateY(18px)' }}
      whileInView={{ opacity: 1, transform: 'translateY(0px)' }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={reveal(reduceMotion, 0.2, 0.9)}
    >
      <div className="ea-feedback-card-wrapper">
        {status === 'success' ? (
          <div className="ea-feedback-card-body">
            <div className="ea-feedback-status ea-feedback-success">
              <h3>Obrigado!</h3>
              <p>
                Seu feedback foi enviado com sucesso. Em breve será publicado
                aqui.
              </p>
            </div>
          </div>
        ) : (
          <div className="ea-feedback-grid-layout">
            <div className="ea-feedback-card-text">
              <p className="ea-feedback-card-eyebrow">Deixe seu feedback</p>
              <h2 className="ea-feedback-card-title">
                Sua opinião faz a diferença
              </h2>
              <p className="ea-feedback-card-desc">
                Conte como foi nossa parceria e ajude outras pessoas a conhecer
                meu trabalho.
              </p>
            </div>
            <div className="ea-feedback-card-body">
              <m.form
              onSubmit={handleSubmit}
              className="ea-feedback-form"
              initial={{ opacity: 0, transform: 'translateY(18px)' }}
              whileInView={{ opacity: 1, transform: 'translateY(0px)' }}
              viewport={{ once: true, margin: '-10% 0px' }}
              transition={reveal(reduceMotion, 0.35, 0.9)}
            >
              <div className="ea-feedback-form-grid">
                <div className="ea-feedback-form-field">
                  <label className="ea-feedback-form-label">
                    Nome completo <span className="ea-required">*</span>
                  </label>
                  <input
                    name="nome"
                    type="text"
                    required
                    value={form.nome}
                    onChange={(ev) =>
                      setForm((atual) => ({ ...atual, nome: ev.target.value }))
                    }
                    className="ea-feedback-form-input"
                    placeholder="Seu nome"
                  />
                </div>

                <div className="ea-feedback-form-field">
                  <label className="ea-feedback-form-label">E-mail</label>
                  <input
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={(ev) =>
                      setForm((atual) => ({ ...atual, email: ev.target.value }))
                    }
                    className="ea-feedback-form-input"
                    placeholder="seu@email.com"
                  />
                </div>

                <div className="ea-feedback-form-field">
                  <label className="ea-feedback-form-label">Telefone</label>
                  <input
                    name="telefone"
                    type="tel"
                    value={form.telefone}
                    onChange={handleTelefoneChange}
                    className="ea-feedback-form-input"
                    placeholder="(11) 99999-9999"
                  />
                </div>

                <div className="ea-feedback-form-field ea-feedback-form-field-full">
                  <label className="ea-feedback-form-label">
                    Projeto relacionado (opcional)
                  </label>
                  <input
                    name="projeto"
                    type="text"
                    value={form.projeto}
                    onChange={(ev) =>
                      setForm((atual) => ({ ...atual, projeto: ev.target.value }))
                    }
                    className="ea-feedback-form-input"
                    placeholder="Ex: Loja virtual, sistema de agendamento..."
                  />
                </div>

                <div className="ea-feedback-form-field ea-feedback-form-field-full">
                  <label className="ea-feedback-form-label">
                    Seu cargo / função (opcional)
                  </label>
                  <input
                    name="cargo"
                    type="text"
                    value={form.cargo}
                    onChange={(ev) =>
                      setForm((atual) => ({ ...atual, cargo: ev.target.value }))
                    }
                    className="ea-feedback-form-input"
                    placeholder="Ex: Don(a) de empresa, Gerente..."
                  />
                </div>

                <div className="ea-feedback-form-field ea-feedback-form-field-full">
                  <label className="ea-feedback-form-label">
                    Sua avaliação <span className="ea-required">*</span>
                  </label>
                  <div className="ea-rating" role="radiogroup" aria-label="Avaliação">
                    {[...Array(TOTAL_STARS)].map((_, i) => {
                      const estrela = i + 1;
                      return (
                        <button
                          key={estrela}
                          type="button"
                          className={`ea-star ${
                            estrela <= form.avaliacao ? 'ea-star-filled' : ''
                          }`}
                          onClick={() => setAvaliacao(estrela)}
                          aria-label={`Avaliar com ${estrela} estrela${
                            estrela > 1 ? 's' : ''
                          }`}
                          aria-pressed={estrela <= form.avaliacao}
                        >
                          ★
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="ea-feedback-form-field ea-feedback-form-field-full">
                  <label className="ea-feedback-form-label">
                    Depoimento <span className="ea-required">*</span>
                  </label>
                  <textarea
                    name="comentario"
                    required
                    rows="5"
                    value={form.comentario}
                    onChange={(ev) =>
                      setForm((atual) => ({
                        ...atual,
                        comentario: ev.target.value,
                      }))
                    }
                    className="ea-feedback-form-textarea"
                    placeholder="Conte brevemente como foi nossa parceria e o que mais gostou no projeto."
                  ></textarea>
                </div>
              </div>

              {status === 'error' && (
                <div className="ea-feedback-status ea-feedback-error">
                  {errorMsg}
                </div>
              )}

              <button
                type="submit"
                disabled={status === 'sending'}
                className="ea-feedback-form-submit"
              >
                {status === 'sending' ? 'Enviando...' : 'Enviar feedback'}
              </button>
            </m.form>
          </div>
        </div>
      )}
    </div>
    </m.section>
  );
}

export default FeedbackForm;
