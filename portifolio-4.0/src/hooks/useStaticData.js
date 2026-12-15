import { useState, useEffect, useCallback } from 'react';
import { loadStaticData, saveStaticData } from '../lib/cache';

/**
 * Carrega dados estáticos com cache no localStorage.
 * Na primeira visita busca do módulo importado; nas próximas usa o cache.
 */
export function useStaticData(key, loader, maxAgeMs = 7 * 24 * 60 * 60 * 1000) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    // 1. Tenta recuperar do localStorage
    const cached = loadStaticData(key, maxAgeMs);
    if (cached) {
      setData(cached);
      setLoading(false);
      return;
    }

    // 2. Busca do módulo
    try {
      const result = await loader();
      setData(result);
      saveStaticData(key, result);
    } catch (e) {
      console.warn(`Erro ao carregar dado estático "${key}":`, e);
    } finally {
      setLoading(false);
    }
  }, [key, loader, maxAgeMs]);

  useEffect(() => {
    load();
  }, [load]);

  return { data, loading };
}
