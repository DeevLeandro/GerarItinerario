import React, { useState, useRef, useEffect, useMemo } from 'react';
import { normalizarBusca } from '../utils/helpers';

const MAX_RESULTADOS = 1000; // lista completa rolável (ordem alfabética)

/**
 * Campo de seleção com busca.
 *  - options: [{ value, label, busca? }]   (busca = texto normalizado extra para pesquisar)
 *  - value: valor selecionado (string)
 *  - onChange: (value) => void
 *  - allowCustom: aceita texto livre que não está na lista
 *  - emptyLabel: se informado, mostra uma opção para limpar a seleção
 */
const SearchSelect = ({
  options,
  value,
  onChange,
  placeholder = 'Digite para buscar...',
  allowCustom = false,
  emptyLabel = '',
}) => {
  const [aberto, setAberto] = useState(false);
  const [query, setQuery] = useState('');
  const [ativo, setAtivo] = useState(0);
  const raiz = useRef(null);
  const listaRef = useRef(null);

  const selecionada = useMemo(() => options.find((o) => o.value === value), [options, value]);
  const textoExibido = selecionada ? selecionada.label : value || '';

  // Pré-normaliza uma vez
  const indexadas = useMemo(
    () => options.map((o) => ({ ...o, _busca: o.busca || normalizarBusca(`${o.label} ${o.value}`) })),
    [options]
  );

  const resultados = useMemo(() => {
    const termos = normalizarBusca(query).split(' ').filter(Boolean);
    if (!termos.length) return indexadas.slice(0, MAX_RESULTADOS);
    const achadas = indexadas.filter((o) => termos.every((t) => o._busca.includes(t)));
    // Quem começa com o termo aparece primeiro; o resto mantém a ordem alfabética
    const primeiro = termos[0];
    const comeca = achadas.filter((o) => normalizarBusca(o.label).startsWith(primeiro));
    const resto = achadas.filter((o) => !normalizarBusca(o.label).startsWith(primeiro));
    return [...comeca, ...resto].slice(0, MAX_RESULTADOS);
  }, [indexadas, query]);

  const queryLimpa = query.trim();
  const podeUsarTextoLivre =
    allowCustom &&
    queryLimpa &&
    !options.some((o) => normalizarBusca(o.label) === normalizarBusca(queryLimpa));

  // Linhas exibidas: [limpar?] + resultados + [texto livre?]
  const linhas = useMemo(() => {
    const l = [];
    if (emptyLabel && !queryLimpa) l.push({ tipo: 'limpar', value: '', label: emptyLabel });
    resultados.forEach((o) => l.push({ tipo: 'opcao', value: o.value, label: o.label }));
    if (podeUsarTextoLivre) l.push({ tipo: 'livre', value: queryLimpa, label: `Usar "${queryLimpa}"` });
    return l;
  }, [resultados, emptyLabel, queryLimpa, podeUsarTextoLivre]);

  useEffect(() => { setAtivo(0); }, [query, aberto]);

  // Fecha ao clicar/tocar fora
  useEffect(() => {
    if (!aberto) return undefined;
    const fora = (e) => {
      if (raiz.current && !raiz.current.contains(e.target)) fechar();
    };
    document.addEventListener('mousedown', fora);
    document.addEventListener('touchstart', fora);
    return () => {
      document.removeEventListener('mousedown', fora);
      document.removeEventListener('touchstart', fora);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [aberto]);

  // Mantém o item ativo visível ao navegar com as setas
  useEffect(() => {
    if (!aberto || !listaRef.current) return;
    const el = listaRef.current.children[ativo];
    if (el && el.scrollIntoView) el.scrollIntoView({ block: 'nearest' });
  }, [ativo, aberto]);

  const fechar = () => {
    setAberto(false);
    setQuery('');
  };

  const escolher = (linha) => {
    onChange(linha.value);
    fechar();
  };

  const onKeyDown = (e) => {
    if (!aberto && (e.key === 'ArrowDown' || e.key === 'Enter')) {
      setAberto(true);
      e.preventDefault();
      return;
    }
    if (!aberto) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setAtivo((a) => Math.min(a + 1, linhas.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setAtivo((a) => Math.max(a - 1, 0));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (linhas[ativo]) escolher(linhas[ativo]);
    } else if (e.key === 'Escape' || e.key === 'Tab') {
      fechar();
    }
  };

  return (
    <div className="search-select" ref={raiz}>
      <div className="search-select-box">
        <input
          type="text"
          className="search-select-input"
          role="combobox"
          aria-expanded={aberto}
          aria-autocomplete="list"
          autoComplete="off"
          placeholder={aberto ? placeholder : textoExibido ? '' : placeholder}
          value={aberto ? query : textoExibido}
          onFocus={() => setAberto(true)}
          onClick={() => setAberto(true)}
          onChange={(e) => { setQuery(e.target.value); setAberto(true); }}
          onKeyDown={onKeyDown}
        />
        {value && (
          <button
            type="button"
            className="search-select-clear"
            aria-label="Limpar"
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => { onChange(''); fechar(); }}
          >
            ×
          </button>
        )}
      </div>

      {aberto && (
        <ul className="search-select-list" ref={listaRef} role="listbox">
          {linhas.length === 0 && (
            <li className="search-select-vazio">Nenhum resultado para "{queryLimpa}"</li>
          )}
          {linhas.map((l, i) => (
            <li
              key={`${l.tipo}-${l.value}`}
              role="option"
              aria-selected={l.value === value}
              className={
                'search-select-item' +
                (i === ativo ? ' ativo' : '') +
                (l.value === value && l.tipo === 'opcao' ? ' selecionado' : '') +
                (l.tipo !== 'opcao' ? ' especial' : '')
              }
              onMouseEnter={() => setAtivo(i)}
              onMouseDown={(e) => { e.preventDefault(); escolher(l); }}
            >
              {l.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default SearchSelect;
