
import React, { useState, useCallback, useEffect } from 'react';
import { ADMISSION_TOPICS, NOTEBOOK_LM_URL } from './constants';
import { AdmissionTopic, PromptState } from './types';
import { refinePrompt } from './services/gemini';

const App: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [promptState, setPromptState] = useState<PromptState>({
    original: '',
    refined: '',
    isRefining: false
  });
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied'>('idle');

  const selectedTopic = ADMISSION_TOPICS.find(t => t.id === selectedId);

  const handleTopicSelect = useCallback(async (topic: AdmissionTopic) => {
    setSelectedId(topic.id);
    setPromptState({
      original: topic.basePrompt,
      refined: '',
      isRefining: true
    });

    // Enhance prompt using Gemini
    const refined = await refinePrompt(topic.basePrompt);
    setPromptState(prev => ({
      ...prev,
      refined,
      isRefining: false
    }));
  }, []);

  const handleCopyAndOpen = useCallback(() => {
    const textToCopy = promptState.refined || promptState.original;
    if (!textToCopy) return;

    navigator.clipboard.writeText(textToCopy).then(() => {
      setCopyStatus('copied');
      setTimeout(() => setCopyStatus('idle'), 2000);
      window.open(NOTEBOOK_LM_URL, '_blank');
    });
  }, [promptState]);

  return (
    <div className="max-w-4xl mx-auto px-4 py-12 md:py-20">
      {/* Header */}
      <header className="text-center mb-12 animate-in fade-in slide-in-from-top-4 duration-700">
        <div className="inline-block p-2 px-4 rounded-full bg-blue-500/10 border border-blue-500/20 mb-4">
          <span className="text-blue-400 text-sm font-semibold tracking-wider uppercase">AI Admission Assistant</span>
        </div>
        <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white via-zinc-200 to-zinc-500 mb-4">
          2027 의대입시 헬퍼 프로
        </h1>
        <p className="text-zinc-400 text-lg max-w-2xl mx-auto leading-relaxed">
          NotebookLM과 연동하여 의대 입시 자료를 더 정밀하게 분석하세요.<br/>
          AI가 당신의 질문을 최적화해 드립니다.
        </p>
      </header>

      {/* Main Grid */}
      <main className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
        <section className="space-y-4">
          <h2 className="text-xl font-semibold px-2 mb-4 text-zinc-300 flex items-center gap-2">
            <span className="w-1.5 h-6 bg-blue-500 rounded-full"></span>
            분석 주제 선택
          </h2>
          <div className="grid grid-cols-1 gap-3">
            {ADMISSION_TOPICS.map((topic) => (
              <button
                key={topic.id}
                onClick={() => handleTopicSelect(topic)}
                className={`text-left p-4 rounded-2xl transition-all duration-300 border ${
                  selectedId === topic.id
                    ? 'bg-blue-600/20 border-blue-500 shadow-[0_0_20px_rgba(59,130,246,0.15)]'
                    : 'bg-zinc-900/50 border-zinc-800 hover:border-zinc-700 hover:bg-zinc-800/50'
                }`}
              >
                <div className="flex items-start gap-4">
                  <span className="text-2xl mt-1">{topic.icon}</span>
                  <div>
                    <h3 className="font-bold text-zinc-100">{topic.title}</h3>
                    <p className="text-sm text-zinc-500 line-clamp-1">{topic.description}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-semibold px-2 mb-4 text-zinc-300 flex items-center gap-2">
            <span className="w-1.5 h-6 bg-emerald-500 rounded-full"></span>
            AI 질문 생성 및 복사
          </h2>
          <div className="glass-card rounded-3xl p-6 min-h-[340px] flex flex-col relative overflow-hidden">
            {selectedTopic ? (
              <>
                <div className="mb-4">
                  <span className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-1 block">Selected Base</span>
                  <p className="text-sm text-zinc-400 italic">"{selectedTopic.basePrompt}"</p>
                </div>

                <div className="flex-grow">
                  <span className="text-xs font-bold text-blue-400 uppercase tracking-widest mb-2 block">Optimized for NotebookLM</span>
                  {promptState.isRefining ? (
                    <div className="flex flex-col items-center justify-center py-10 space-y-4">
                      <div className="w-8 h-8 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                      <p className="text-zinc-500 text-sm animate-pulse">AI가 질문을 정교화하는 중입니다...</p>
                    </div>
                  ) : (
                    <textarea
                      readOnly
                      className="w-full bg-black/40 border border-zinc-800 rounded-xl p-4 text-zinc-200 text-sm leading-relaxed resize-none focus:outline-none min-h-[160px]"
                      value={promptState.refined || promptState.original}
                    />
                  )}
                </div>

                <button
                  onClick={handleCopyAndOpen}
                  disabled={promptState.isRefining}
                  className={`mt-6 w-full py-4 rounded-xl font-bold transition-all transform active:scale-95 flex items-center justify-center gap-2 ${
                    copyStatus === 'copied'
                      ? 'bg-emerald-600 text-white shadow-[0_0_20px_rgba(16,185,129,0.3)]'
                      : 'bg-blue-600 hover:bg-blue-500 text-white shadow-[0_0_25px_rgba(59,130,246,0.3)]'
                  }`}
                >
                  {copyStatus === 'copied' ? (
                    <>
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      복사 완료! 노트북으로 이동
                    </>
                  ) : (
                    <>
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
                      </svg>
                      질문 복사 및 NotebookLM 열기
                    </>
                  )}
                </button>
              </>
            ) : (
              <div className="flex flex-col items-center justify-center flex-grow text-center px-4">
                <div className="w-16 h-16 bg-zinc-800 rounded-full flex items-center justify-center mb-4 text-3xl">🤖</div>
                <p className="text-zinc-500">왼쪽에서 주제를 선택하면<br/>분석을 위한 최적의 질문이 생성됩니다.</p>
              </div>
            )}
          </div>
        </section>
      </main>

      {/* Footer Info */}
      <footer className="text-center pb-20">
        <div className="inline-flex flex-col md:flex-row items-center gap-4 text-sm text-zinc-500 bg-zinc-900/40 p-6 rounded-2xl border border-zinc-800 mb-10">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
            <span>사용법: 1. 주제 선택</span>
          </div>
          <div className="hidden md:block w-px h-4 bg-zinc-700"></div>
          <div>2. 자동 생성된 질문 복사</div>
          <div className="hidden md:block w-px h-4 bg-zinc-700"></div>
          <div>3. NotebookLM에 붙여넣기(Ctrl+V)</div>
        </div>
        
        <div className="space-y-3">
          <p className="text-zinc-300 font-semibold text-base tracking-tight">
            Questio 입시전략 연구소 제공
          </p>
          <p className="text-zinc-600 text-xs">
            © 2025 Admission AI Helper. Powered by Gemini 3 Flash.
          </p>
        </div>
      </footer>

      {/* Persistent Call to Action (Floating on mobile) */}
      {selectedId && (
        <div className="fixed bottom-6 left-0 right-0 px-4 md:hidden">
           <button
             onClick={handleCopyAndOpen}
             className="w-full bg-blue-600 py-4 rounded-2xl font-bold shadow-2xl flex items-center justify-center gap-2 animate-in slide-in-from-bottom-10"
           >
              <span>질문 복사 & 노트북 열기</span>
           </button>
        </div>
      )}
    </div>
  );
};

export default App;
