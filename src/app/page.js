'use client';

import { useEffect, useState } from 'react';
import { initializeOffice, replaceSelectedText, startSelectionSync } from '@/lib/office';
import { generateText } from '@/lib/ai';
import { ArrowUp, Key, MousePointerClick, Sparkle, Square, RoundKey, BookmarkIcon } from 'lucide-react';
import { getGeminiKey, saveGeminiKey } from '@/lib/storage';

export default function Home() {
  const [officeReady, setOfficeReady] = useState(false);
  const [prompt, setPrompt] = useState('Make this professional');
  const [loading, setLoading] = useState(false);
  const [selectedText, setSelectedText] = useState('');
  const [showApiPopup, setShowApiPopup] = useState(false);
  const [apiKey, setApiKey] = useState('');
  const [hasCheckedApiKey, setHasCheckedApiKey] = useState(false);

  useEffect(() => {
    let cleanup;

    async function loadOffice() {
      try {
        await initializeOffice();

        setOfficeReady(true);

        cleanup = startSelectionSync((text) => {
          setSelectedText(text);
        });
      } catch (err) {
        console.error(err);
      }
    }

    loadOffice();

    return () => {
      if (cleanup) cleanup();
    };
  }, []);

  useEffect(() => {
    const existingKey = getGeminiKey();
    setShowApiPopup(!existingKey);
    setHasCheckedApiKey(true);
  }, []);

  function handleSaveApiKey() {
  if (!apiKey.trim()) return;

  saveGeminiKey(apiKey);

  setShowApiPopup(false);
}

  async function handleGenerate() {
    try {
      setLoading(true);

      const result = await generateText(prompt, selectedText);

      await replaceSelectedText(result);

      setLoading(false);
    } catch (err) {
      console.error(err);

      setLoading(false);
    }
  }

  return (
    <main className="p-2">
      {hasCheckedApiKey && showApiPopup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="w-[90%] rounded-md bg-[var(--secondary)] p-2 shadow-xl">
            <div className="flex items-center justify-between">
  <h2 className="text-sm font-semibold">
    Gemini API Key
  </h2>

  <button
   onClick={() => {
  setApiKey(getGeminiKey() || '');
  setShowApiPopup(false);
}}
    className="text-xl leading-none text-gray-500 hover:text-black"
  >
    ×
  </button>
</div>
            <p className="mt-1 font-mono text-[11px] text-[var(--primary)]">
              Your API key is stored locally on your device.
            </p>

            <input
              type="password"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              placeholder="Enter Gemini API Key"
              className="mt-4 w-full rounded-md bg-[var(--secondary-light)] border-1 border-[var(--white)] p-1 outline-none font-mono text-[11px]"
            />

            <button
              onClick={handleSaveApiKey}
              className="mt-2 w-full rounded-md bg-black py-1 text-white text-[11px]  flex items-center gap-1 justify-center"
            >
                <BookmarkIcon size={10} />
              Save Key
            </button>
          </div>
        </div>
      )}
      <div className="flex items-center justify-between gap-2">
          <h1 className="text-[11px] font-bold">Conqr AI</h1>
        <div className="flex items-center justify-between gap-2">
            <p className="text-[8px] flex items-center">
          {officeReady ? (
            <>
              <span className="w-1 h-1 rounded-full bg-green-500 glow-ball mr-1"></span>
              Office Ready
            </>
          ) : (
            'Loading Office...'
          )}
        </p>
        <button
            onClick={() => setShowApiPopup(true)}
            className="primary-button flex items-center gap-1"
          >
            <Key size={8} />
            API
          </button>
        </div>
      </div>
      <div
        className="parent-container overflow-auto] my-4"
        style={{ height: 'calc(90vh - 110px)' }}
      >
        <div className="mt-2">
          <span className="flex items-center gap-1 bg-[var(--secondary-light)] w-fit px-1 rounded-full">
            <MousePointerClick size={10} />
            <p className="font-medium text-[10px]">Selected Text</p>
          </span>

          <p
            className="mt-1 rounded-lg bg-[var(--secondary-light)] border-1 border-[var(--white)] text-[11px] text-[var(--primary)] p-1 shadow-[inset_0_4px_8px_#ffffff77] max-h-[120px] overflow-auto w-fit max-w-[90%] min-w-[40%]"
            style={{ fontWeight: 'normal' }}
          >
            {selectedText || 'Select a piece of text in Word to get started...'}
          </p>
        </div>
      </div>
      <div className="mt-2 flex gap-1 overflow-x-auto whitespace-nowrap scrollbar-hide pb-1">
        {['Professional', 'Short', 'Fix grammar', 'Friendly', 'Convert to legal language'].map(
          (item) => (
            <button
              key={item}
              onClick={() => setPrompt(item)}
              className="shrink-0 rounded-full border border-black/10 px-2 py-1 text-[8px] font-medium text-[var(--white)] transition-all duration-200 hover:border-black/20 hover:brightness-70 active:scale-95 bg-[var(--primary)] cursor-pointer flex items-center gap-1
            "
            >
              <Sparkle size={6} />
              {item}
            </button>
          )
        )}
      </div>
      <div className="relative w-full rounded-2xl border border-[var(--white)] bg-[var(--secondary-light)] transition-all duration-200 focus-within:border-black/20 !shadow-[inset_0_4px_8px_#ffffff77]">
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Ask AI..."
          rows={2}
          className="w-full resize-none bg-transparent rounded-2xl px-2 py-1 pr-14 text-[10px] leading-5 text-black placeholder:text-neutral-400 outline-none font-mono overflow-hidden
        "
        />

        <button
          disabled={!officeReady || loading}
          onClick={handleGenerate}
          className="absolute bottom-2 right-2 flex h-6 w-6 items-center justify-center rounded-full bg-[var(--primary)] text-white transition-all duration-200 hover:bg-neutral-800 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40
        "
        >
          {loading ? <Square size={11} /> : <ArrowUp size={11} />}
        </button>
      </div>
    </main>
  );
}
