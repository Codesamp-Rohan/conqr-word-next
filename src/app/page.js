'use client';

import { useEffect, useState } from 'react';

import {
    initializeOffice,
    getSelectedText,
    replaceSelectedText,
} from '@/lib/office';

import { generateText } from '@/lib/ai';

export default function Home() {
    const [officeReady, setOfficeReady] = useState(false);

    const [prompt, setPrompt] = useState(
        'Make this professional'
    );

    const [loading, setLoading] = useState(false);

    const [selectedText, setSelectedText] =
        useState('');

    useEffect(() => {
        async function loadOffice() {
            try {
                await initializeOffice();

                setOfficeReady(true);
            } catch (err) {
                console.error(err);
            }
        }

        loadOffice();
    }, []);

    async function handleGenerate() {
        try {
            setLoading(true);

            const text = await getSelectedText();

            setSelectedText(text);

            const result = await generateText(
                prompt,
                text
            );

            await replaceSelectedText(result);

            setLoading(false);
        } catch (err) {
            console.error(err);

            setLoading(false);
        }
    }

    return (
        <main className="p-2">
            <div className="flex items-center justify-between gap-2">
            <h1 className="text-md font-bold">
                Conqr AI
            </h1>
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
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
                {[
                    'Make this professional',
                    'Shorten this',
                    'Fix grammar',
                    'Make this friendly',
                    'Convert to legal language',
                ].map((item) => (
                    <button
                        key={item}
                        onClick={() => setPrompt(item)}
                        className="tag-button"
                    >
                        {item}
                    </button>
                ))}
            </div>
            <textarea
                value={prompt}
                onChange={(e) =>
                    setPrompt(e.target.value)
                }
                placeholder="What should AI do?"
                className="mt-5 w-full rounded border p-3 outline-none"
                rows={4}
            />

            <button
                disabled={!officeReady || loading}
                onClick={handleGenerate}
                className="mt-4 rounded bg-black px-4 py-2 text-white disabled:opacity-50"
            >
                {loading
                    ? 'Generating...'
                    : 'Generate'}
            </button>

            <div className="mt-6 rounded border p-4">
                <p className="font-semibold">
                    Selected Text:
                </p>

                <p className="mt-2 text-sm text-gray-600">
                    {selectedText || 'Nothing selected'}
                </p>
            </div>
        </main>
    );
}