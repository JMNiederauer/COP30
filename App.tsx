
import React, { useState, useCallback } from 'react';
import { generateFlowchartData } from './services/geminiService';
import { FlowchartData } from './types';
import Flowchart from './components/Flowchart';
import { LoaderIcon, SparklesIcon } from './components/icons';

const initialText = `PALESTRAS COP30 ESTANDE GREEN ZONE
10 A 21 DE NOVEMBRO

Sugestão de palestrantes:
1.	Presidente Adriana Falconeri e Vice-Presidente Everton Ruggeri, Presidente Vinicius Marchese e Diretor Presidente Joel Krüger
2.	Coordenadores de Câmara
3.	Conselheiros 
4.	Inspetores – Sugestão – atuação em pauta climática – delegado eleito para CNP
5.	Entidades de classe – sugestão – integrar palestra/painel com organização da sociedade civil e entidade de classe correlata à atuação da entidade de classe
6.	Órgãos/entidades públicas com pautas de atuação direta e transversais à pauta climática, cujo quadro atuação conste profissionais das engenharias/agronomias/geociências
7.	Governo Federal, Governo do Estado, Prefeitura de Belém, Prefeituras, Secretárias de Estado e Ministérios – lançamento manifesto das engenharias
8.	 Aberto a contribuições dos demais 
Observação – Reunião Juliana e Jéssica: 
Tomar como exemplo para montar o cronograma de palestras do Estande do CREA/PA o calendário de dias temáticos da Blue Zone COP30;
Montar os paineis/mesas-redondas/rodas de conversa com base nas modalidades/câmaras, dividindo os debates nestes eixos;
Nos eixos do manifesto das engenharias – um eixo por dia;
Palestra conjunta entre inspetores e conselheiros que atuaram na análise das propostas do manifesto
Realizar palestras voltadas ao público jovem – levar em consideração a participação/visita à Zona Verde das lideranças jovens/delegações que participam da Blue Zone;
Participação em painéis de profissionais do sistema oriundo de povos e comunidades tradicionais;
Realizar painéis com a participação de lideranças de povos e comunidades tradicionais, integrando nestes painéis o conhecimento ancestral ao técnico
Fazer painel com pauta da juventude, mulheres, etc`;

function App() {
  const [text, setText] = useState<string>(initialText);
  const [flowchartData, setFlowchartData] = useState<FlowchartData | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = useCallback(async () => {
    if (!text.trim()) {
      setError("Please enter some text to generate a flowchart.");
      return;
    }
    setIsLoading(true);
    setError(null);
    setFlowchartData(null);
    try {
      const data = await generateFlowchartData(text);
      setFlowchartData(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "An unknown error occurred.");
    } finally {
      setIsLoading(false);
    }
  }, [text]);

  return (
    <div className="bg-gray-900 text-gray-100 min-h-screen font-sans">
      <header className="bg-gray-900/80 backdrop-blur-sm sticky top-0 z-20 border-b border-gray-700">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <h1 className="text-xl md:text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-teal-300 to-blue-500">
            AI Flowchart Generator
          </h1>
        </div>
      </header>

      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="flex flex-col space-y-4">
            <label htmlFor="text-input" className="text-lg font-semibold text-gray-300">
              Your Text
            </label>
            <textarea
              id="text-input"
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="w-full h-96 lg:h-[calc(100vh-200px)] p-4 bg-gray-800 border border-gray-700 rounded-lg shadow-inner focus:ring-2 focus:ring-teal-500 focus:border-teal-500 transition-colors duration-200 resize-none"
              placeholder="Paste your text here..."
            />
            <button
              onClick={handleGenerate}
              disabled={isLoading}
              className="w-full flex items-center justify-center px-6 py-3 bg-teal-600 text-white font-semibold rounded-lg shadow-md hover:bg-teal-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-teal-500 disabled:bg-gray-600 disabled:cursor-not-allowed transition-all duration-200"
            >
              {isLoading ? (
                <>
                  <LoaderIcon className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" />
                  Generating...
                </>
              ) : (
                 <>
                  <SparklesIcon className="-ml-1 mr-2 h-5 w-5" />
                  Generate Flowchart
                 </>
              )}
            </button>
          </div>

          <div className="flex flex-col space-y-4">
            <h2 className="text-lg font-semibold text-gray-300">
              Visual Flowchart
            </h2>
            <div className="w-full h-96 lg:h-[calc(100vh-200px)] p-4 bg-gray-800 border border-gray-700 rounded-lg shadow-inner overflow-auto">
              {isLoading && (
                <div className="flex flex-col items-center justify-center h-full text-gray-400">
                  <LoaderIcon className="w-12 h-12 animate-spin mb-4" />
                  <p className="text-lg">Analyzing text and building flowchart...</p>
                </div>
              )}
              {error && (
                <div className="flex items-center justify-center h-full text-red-400">
                  <p>Error: {error}</p>
                </div>
              )}
              {!isLoading && !error && !flowchartData && (
                <div className="flex flex-col items-center justify-center h-full text-gray-500">
                  <SparklesIcon className="w-16 h-16 mb-4"/>
                  <p className="text-lg text-center">Your generated flowchart will appear here.</p>
                </div>
              )}
              {flowchartData && <Flowchart data={flowchartData} />}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
