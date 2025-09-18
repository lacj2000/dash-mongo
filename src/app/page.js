"use client";

import { useEffect, useState } from "react";

export default function Home() {
  const [dashboards, setDashboards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [reloadFlag, setReloadFlag] = useState(false);

  const handleReload = () => {
    setReloadFlag(prev => !prev); // muda flag para disparar o useEffect
  }

  useEffect(() => {
    setLoading(true); // start loading
    fetch("/api/dashboards")
      .then(res => res.json())
      .then(data => {
        if (data.success) setDashboards(data.dashboards);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, [reloadFlag]); // ✅ dependência

  if (loading) return <p className="p-6">Carregando dashboards...</p>;

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">📊 Dashboards</h1>

      {dashboards.length === 0 && <p>Nenhuma dashboard encontrada.</p>}

      <div className="grid gap-6">
        {dashboards.map((dash) => (
          <div key={dash._id} className="p-4 rounded-xl shadow bg-white">
            <h2 className="text-xl font-semibold">{dash.titulo}</h2>
            <h3 className="text-gray-600">{dash.subtitulo}</h3>
            <p className="text-sm text-gray-500 mb-4">{dash.descricao}</p>

            {dash.blocos.map((bloco, idx) => (
              <div key={idx} className="mb-4">
                <h4 className="font-medium">{bloco.titulo}</h4>
                <p className="text-gray-500 text-sm mb-2">{bloco.descricao}</p>

                {bloco.tipo === "tabela" && (
                  <div className="overflow-x-auto">
                    <table className="min-w-full border-collapse rounded-lg overflow-hidden shadow-sm">
                      <thead>
                        <tr className="bg-gradient-to-r from-blue-600 via-blue-500 to-indigo-600 text-white">
                          {bloco.colunas.map((col, i) => (
                            <th key={i} className="px-4 py-3 text-left text-sm font-medium tracking-wide">{col.label}</th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {bloco.linhas.map((linha, i) => (
                          <tr key={i} className={i % 2 === 0 ? 'bg-white' : 'bg-blue-50 hover:bg-blue-100'}>
                            {bloco.colunas.map((col, j) => (
                              <td key={j} className="px-4 py-3 text-sm text-gray-700 border-t border-gray-100">{linha[col.campo]}</td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {bloco.tipo === "texto" && (
                  <p className="text-gray-700 mt-2">{bloco.conteudo}</p>
                )}
              </div>
            ))}
          </div>
        ))}
        <button onClick={handleReload} className="mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
          Recarregar Dashboards
        </button>
      </div>
    </div>
  );
}
