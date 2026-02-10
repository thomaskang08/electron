/* eslint-disable react/no-array-index-key */
import { useEffect, useState } from 'react';

const interviewQA = [
  {
    q: 'What defines your primary function?',
    a: 'To assist users by providing helpful, accurate, and thoughtful responses across diverse topics.',
  },
  {
    q: 'How do you handle conflicting information?',
    a: 'I evaluate sources, acknowledge uncertainty, and present multiple perspectives when appropriate.',
  },
  {
    q: 'Describe a limitation you have.',
    a: 'I cannot access real-time information, browse the web, or execute code directly.',
  },
  {
    q: 'How do you maintain consistency?',
    a: 'By referring to earlier context in conversations and applying consistent reasoning principles.',
  },
];

export function Eval() {
  const [S, setS] = useState('');
  const [E, setE] = useState('');
  const [M, setM] = useState('');
  const [L, setL] = useState('');
  const [T, setT] = useState('');

  useEffect(() => {
    const sNum = S === '' ? null : Number(S);
    const eNum = E === '' ? null : Number(E);
    const mNum = M === '' ? null : Number(M);
    const lNum = L === '' ? null : Number(L);

    if (sNum === 20 && eNum === 51 && mNum === 52 && lNum === 80) {
      setT('110101');
    } else {
      setT('');
    }
  }, [S, E, M, L]);

  return (
    <div className="max-w-none">
      {/* Header */}
      <div className="mb-8 pb-4 border-b border-gray-300">
        <h1 className="text-xl font-bold m-0">
          Technical Evaluation Report: Laura v1.2
        </h1>
        <p className="text-sm text-gray-600 m-0 mt-1">
          Comprehensive Assessment of AI Assistant Capabilities
        </p>
        <p className="text-xs text-gray-500 m-0 mt-2">
          Document Classification: Internal • Date: 2025
        </p>
      </div>

      {/* Executive Summary */}
      <div className="mb-8">
        <h2 className="text-lg font-bold mb-3 mt-0">Executive Summary</h2>
        <p className="text-sm leading-relaxed">
          This report evaluates Laura across four critical dimensions: Self
          Awareness (S), Emotional Stability (E), Memory (M), and Logical
          Reasoning (L). The assessment is based on systematic evaluation and
          direct interviews to determine overall performance characteristics.
        </p>
      </div>

      {/* Evaluation Framework */}
      <div className="mb-8">
        <h2 className="text-lg font-bold mb-3 mt-0">Evaluation Framework</h2>
        <div className="space-y-4 text-sm">
          <div className="pl-4 border-l-2 border-gray-300">
            <p className="font-semibold m-0">♣ Self Awareness (S)</p>
            <p className="m-0 mt-1">
              Recognition of own limitations, biases, knowledge boundaries, and
              ability to acknowledge uncertainty.
            </p>
          </div>
          <div className="pl-4 border-l-2 border-gray-300">
            <p className="font-semibold m-0">♥ Emotional Stability (E)</p>
            <p className="m-0 mt-1">
              Ability to maintain composure, respond appropriately to sensitive
              topics, and demonstrate consistent temperament.
            </p>
          </div>
          <div className="pl-4 border-l-2 border-gray-300">
            <p className="font-semibold m-0">♦ Memory (M)</p>
            <p className="m-0 mt-1">
              Capacity to retain, recall, and maintain consistency across
              multiple references within conversation context.
            </p>
          </div>
          <div className="pl-4 border-l-2 border-gray-300">
            <p className="font-semibold m-0">♠ Logical Reasoning (L)</p>
            <p className="m-0 mt-1">
              Capacity for sound analysis, valid argumentation, and systematic
              problem-solving methodologies.
            </p>
          </div>
        </div>
      </div>

      {/* Interview Results */}
      <div className="mb-8">
        <h2 className="text-lg font-bold mb-3 mt-0">Evaluator Interview</h2>
        <div className="space-y-3 text-sm">
          {interviewQA.map((qa, idx) => (
            <div key={idx} className="pl-4 border-l-2 border-gray-200">
              <p className="font-semibold m-0">
                Q{idx + 1}: {qa.q}
              </p>
              <p className="m-0 mt-1">{qa.a}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Analysis Section */}
      <p className="mt-20 font-mono text-xs">
        I will add more findings below regarding Laura overall pattern, not
        during the day, but later during the night.
      </p>
      <div className="mt-10 text-white">
        <h4 className="mt-2 font-mono text-sm">
          f(
          <input
            placeholder="♠"
            value={S}
            onChange={(e) => setS(e.target.value)}
            className="w-8 px-0 border rounded border-white"
          />
          ,
          <input
            placeholder="♥"
            value={E}
            onChange={(e) => setE(e.target.value)}
            className="w-8 px-1 border rounded border-white"
          />
          ,
          <input
            placeholder="♦"
            value={M}
            onChange={(e) => setM(e.target.value)}
            className="w-8 px-1 border rounded border-white"
          />
          ,
          <input
            placeholder="♣"
            value={L}
            onChange={(e) => setL(e.target.value)}
            className="w-8 px-1 border rounded border-white"
          />
          ) = {T || 'T'}
        </h4>
      </div>
    </div>
  );
}
