import React, { useMemo } from 'react';
import LocalizadoresInput from './LocalizadoresInput';
import SearchSelect from './SearchSelect';
import { CIAS, TIMEZONES_LIST, AIRPORT_TIMEZONES, calcularDuracaoVooComFuso } from '../utils/helpers';

// Opções preparadas uma vez (fora do componente) para a busca não recalcular a cada render
const OPCOES_CIAS = CIAS.map((c) => ({ value: c, label: c }));

const TrechoForm = ({ trecho, onChange, onRemove, onDuplicate, idx }) => {
  const u = (field, val) => onChange({ ...trecho, [field]: val });

  // Quando o código do aeroporto de origem muda, sugere o fuso automaticamente
  const handleOrigemCod = (val) => {
    const cod = val.toUpperCase();
    const sugestao = AIRPORT_TIMEZONES[cod];
    onChange({
      ...trecho,
      origemCod: cod,
      tzOrigem: sugestao && !trecho.tzOrigem ? sugestao : trecho.tzOrigem,
    });
  };

  const handleDestinoCod = (val) => {
    const cod = val.toUpperCase();
    const sugestao = AIRPORT_TIMEZONES[cod];
    onChange({
      ...trecho,
      destinoCod: cod,
      tzDestino: sugestao && !trecho.tzDestino ? sugestao : trecho.tzDestino,
    });
  };

  // Duração calculada com fuso
  const duracaoComFuso = useMemo(() => {
    return calcularDuracaoVooComFuso(
      trecho.horaSaida, trecho.horaChegada,
      trecho.tzOrigem, trecho.tzDestino,
      trecho.indicador, trecho.data
    );
  }, [trecho.horaSaida, trecho.horaChegada, trecho.tzOrigem, trecho.tzDestino, trecho.indicador, trecho.data]);

  const temFuso = trecho.tzOrigem || trecho.tzDestino;

  return (
    <div className="trecho-card">
      <div className="trecho-header">
        <span className={`trecho-badge ${trecho.tipo === 'IDA' ? 'ida' : 'volta'}`}>
          ✈ {trecho.tipo} #{idx + 1}
        </span>
        <div style={{ display: 'flex', gap: 8 }}>
          <select
            value={trecho.tipo}
            onChange={e => u('tipo', e.target.value)}
            style={{ background: '#222', border: '1px solid #444', color: '#fff', padding: '4px 8px', fontSize: '11px', borderRadius: '4px' }}
          >
            <option>IDA</option>
            <option>VOLTA</option>
          </select>
          {onDuplicate && <button className="btn-duplicate" onClick={onDuplicate}>📋 Duplicar</button>}
          <button className="btn-remove" onClick={onRemove}>Remover</button>
        </div>
      </div>

      {/* Códigos e cidades */}
      <div className="field-group">
        <div className="field-wrap">
          <label>Origem (código)</label>
          <input placeholder="NVT" value={trecho.origemCod} onChange={e => handleOrigemCod(e.target.value)} />
        </div>
        <div className="field-wrap">
          <label>Destino (código)</label>
          <input placeholder="GRU" value={trecho.destinoCod} onChange={e => handleDestinoCod(e.target.value)} />
        </div>
      </div>
      <div className="field-group">
        <div className="field-wrap">
          <label>Cidade Origem</label>
          <input placeholder="Navegantes" value={trecho.cidadeOrigem} onChange={e => u('cidadeOrigem', e.target.value)} />
        </div>
        <div className="field-wrap">
          <label>Cidade Destino</label>
          <input placeholder="Guarulhos" value={trecho.cidadeDestino} onChange={e => u('cidadeDestino', e.target.value)} />
        </div>
      </div>

      {/* ── FUSOS HORÁRIOS ─────────────────────────────────────── */}
      <div className="tz-section">
        <div className="tz-section-title">🌍 Fuso Horário</div>
        <div className="field-group">
          <div className="field-wrap">
            <label>Fuso de Origem</label>
            <SearchSelect
              options={TIMEZONES_LIST}
              value={trecho.tzOrigem || ''}
              onChange={v => u('tzOrigem', v)}
              placeholder="Digite para buscar (ex.: Maldivas, Lisboa, MLE)"
              emptyLabel="Nenhum (opcional)"
            />
          </div>
          <div className="field-wrap">
            <label>Fuso de Destino</label>
            <SearchSelect
              options={TIMEZONES_LIST}
              value={trecho.tzDestino || ''}
              onChange={v => u('tzDestino', v)}
              placeholder="Digite para buscar (ex.: Maldivas, Lisboa, MLE)"
              emptyLabel="Nenhum (opcional)"
            />
          </div>
        </div>
        {temFuso && duracaoComFuso && (
          <div className="tz-duracao-info">
            ⏱ Duração real do voo: <strong>{duracaoComFuso.texto}</strong>
            {' '}(com fuso horário considerado)
          </div>
        )}
        {!temFuso && (
          <div className="tz-hint">
            💡 Selecione os fusos para calcular a duração real ao atravessar fusos horários
          </div>
        )}
      </div>

      {/* Data, CIA, horários */}
      <div className="field-group">
        <div className="field-wrap">
          <label>Data do Voo</label>
          <input type="date" value={trecho.data} onChange={e => u('data', e.target.value)} />
        </div>
        <div className="field-wrap">
          <label>Companhia Aérea</label>
          <SearchSelect
            options={OPCOES_CIAS}
            value={trecho.cia || ''}
            onChange={v => u('cia', v)}
            placeholder="Digite para buscar a companhia"
            allowCustom
          />
        </div>
      </div>
      <div className="field-group">
        <div className="field-wrap">
          <label>Hora Saída (local)</label>
          <input type="time" value={trecho.horaSaida} onChange={e => u('horaSaida', e.target.value)} />
        </div>
        <div className="field-wrap">
          <label>Hora Chegada (local)</label>
          <input type="time" value={trecho.horaChegada} onChange={e => u('horaChegada', e.target.value)} />
        </div>
      </div>
      <div className="field-group">
        <div className="field-wrap">
          <label>Nº do Voo</label>
          <input placeholder="LA3021" value={trecho.numVoo} onChange={e => u('numVoo', e.target.value)} />
        </div>
        <div className="field-wrap">
          <label>Indicador</label>
          <select value={trecho.indicador} onChange={e => u('indicador', e.target.value)}>
            <option value="">Mesmo dia</option>
            <option value="+1">+1 dia</option>
            <option value="+2">+2 dias</option>
          </select>
        </div>
      </div>

      {/* Conexão */}
      <div className="field-group full" style={{ marginTop: 8, borderTop: '1px solid #444', paddingTop: 8 }}>
        <div className="field-wrap">
          <label style={{ color: '#d4af37', fontWeight: 600 }}>🔄 Conexão (se houver)</label>
          <select value={trecho.conexao || ''} onChange={e => u('conexao', e.target.value)}>
            <option value="">Voo Direto</option>
            <option value="1">1 conexão</option>
            <option value="2">2 conexões</option>
            <option value="3">3+ conexões</option>
          </select>
        </div>
      </div>
      {trecho.conexao && trecho.conexao !== '' && (
        <>
          <div className="field-group">
            <div className="field-wrap">
              <label>Local da Conexão</label>
              <input placeholder="Ex: GRU (São Paulo), MIA (Miami)" value={trecho.conexaoLocal || ''} onChange={e => u('conexaoLocal', e.target.value)} />
            </div>
            <div className="field-wrap">
              <label>Tempo de Conexão</label>
              <input placeholder="Ex: 2h30, 3 horas" value={trecho.conexaoDuracao || ''} onChange={e => u('conexaoDuracao', e.target.value)} />
            </div>
          </div>
          {trecho.conexao === '2' && (
            <div className="field-group">
              <div className="field-wrap">
                <label>2º Local da Conexão</label>
                <input placeholder="Ex: CDG (Paris)" value={trecho.conexaoLocal2 || ''} onChange={e => u('conexaoLocal2', e.target.value)} />
              </div>
              <div className="field-wrap">
                <label>Tempo da 2ª Conexão</label>
                <input placeholder="Ex: 1h45" value={trecho.conexaoDuracao2 || ''} onChange={e => u('conexaoDuracao2', e.target.value)} />
              </div>
            </div>
          )}
        </>
      )}

      {/* Bagagem */}
      <div className="bag-section">
        <div className="bag-section-title">🧳 Bagagem Despachada</div>
        <div className="field-group">
          <div className="field-wrap">
            <label>Quantidade</label>
            <input type="number" min="0" placeholder="0" value={trecho.bagQtd} onChange={e => u('bagQtd', e.target.value)} />
          </div>
          <div className="field-wrap">
            <label>Peso (kg)</label>
            <input type="number" min="0" placeholder="0" value={trecho.bagKg} onChange={e => u('bagKg', e.target.value)} />
          </div>
        </div>
        <div className="field-group">
          <div className="field-wrap checkbox-wrap">
            <label>
              <input type="checkbox" checked={!!trecho.bagPorPax} onChange={e => u('bagPorPax', e.target.checked)} />
              Por passageiro
            </label>
          </div>
        </div>
      </div>
      <div className="bag-section">
        <div className="bag-section-title">👜 Bagagem de Mão</div>
        <div className="field-group">
          <div className="field-wrap">
            <label>Quantidade</label>
            <input type="number" min="0" placeholder="0" value={trecho.bagMaoQtd || ''} onChange={e => u('bagMaoQtd', e.target.value)} />
          </div>
          <div className="field-wrap">
            <label>Peso (kg)</label>
            <input type="number" min="0" placeholder="0" value={trecho.bagMaoKg || ''} onChange={e => u('bagMaoKg', e.target.value)} />
          </div>
        </div>
        <div className="field-group">
          <div className="field-wrap checkbox-wrap">
            <label>
              <input type="checkbox" checked={!!trecho.bagMaoPorPax} onChange={e => u('bagMaoPorPax', e.target.checked)} />
              Por passageiro
            </label>
          </div>
        </div>
      </div>

      <div className="field-group full" style={{ marginTop: 8 }}>
        <div className="field-wrap">
          <label>Localizadores</label>
          <LocalizadoresInput locs={trecho.localizadores || []} onChange={locs => u('localizadores', locs)} />
        </div>
      </div>
      <div className="field-group full">
        <div className="field-wrap">
          <label>Observações do Trecho</label>
          <textarea
            placeholder="Ex: trechos separados, bagagem diferenciada por passageiro..."
            value={trecho.obs}
            onChange={e => u('obs', e.target.value)}
          />
        </div>
      </div>
    </div>
  );
};

export default TrechoForm;