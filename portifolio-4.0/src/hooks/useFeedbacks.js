import { useState, useEffect, useCallback } from 'react';
import supabase from '../services/supabase.js';

const CACHE_KEY = 'app_feedbacks_cache';

async function buscarDadosFeedbacks() {
  const { data, error } = await supabase
    .from('feedbacks')
    .select('*')
    .order('created_at', { ascending: false });

  if (error || !data) return null;

  return data.map((item) => ({
    ...item,
    avaliacao: Number(item.avaliacao),
    projetoSlug: item.projeto_slug || '',
  }));
}

export function useFeedbacks() {
  const [feedbacks, setFeedbacks] = useState(() => {
    if (typeof window === 'undefined') return [];

    try {
      const salvo = window.localStorage.getItem(CACHE_KEY);
      return salvo ? JSON.parse(salvo) : [];
    } catch {
      return [];
    }
  });

  const [loading, setLoading] = useState(() => feedbacks.length === 0);
  const [error, setError] = useState(null);

  const salvarEAtualizar = useCallback((dadosFormatados) => {
    setFeedbacks(dadosFormatados);
    try {
      window.localStorage.setItem(CACHE_KEY, JSON.stringify(dadosFormatados));
    } catch (e) {
      console.warn('Limite do localStorage atingido:', e);
    }
  }, []);

  const recarregar = useCallback(async () => {
    try {
      const formatados = await buscarDadosFeedbacks();
      if (formatados) {
        salvarEAtualizar(formatados);
        setError(null);
      } else {
        setError('Não foi possível carregar os feedbacks.');
      }
    } catch {
      setError('Não foi possível carregar os feedbacks.');
    } finally {
      setLoading(false);
    }
  }, [salvarEAtualizar]);

  useEffect(() => {
    let ativo = true;

    async function carregarInicial() {
      try {
        const formatados = await buscarDadosFeedbacks();
        if (!ativo) return;

        if (formatados) {
          salvarEAtualizar(formatados);
          setError(null);
        } else {
          setError('Não foi possível carregar os feedbacks.');
        }
        setLoading(false);
      } catch {
        if (!ativo) return;
        setError('Não foi possível carregar os feedbacks.');
        setLoading(false);
      }
    }

    carregarInicial();

    const identificador =
      typeof crypto !== 'undefined' && crypto.randomUUID
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(16).slice(2)}`;
    const channelName = `feedbacks-realtime-${identificador}`;
    const channel = supabase
      .channel(channelName)
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'feedbacks' },
        () => {
          recarregar();
        }
      )
      .subscribe();

    return () => {
      ativo = false;
      supabase.removeChannel(channel);
    };
  }, [recarregar, salvarEAtualizar]);

  return { feedbacks, loading, error, recarregar };
}
