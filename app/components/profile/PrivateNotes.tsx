'use client';
import { useState, useEffect } from 'react';
import { getNotes, addNote } from '@/app/lib/localStorage';
import { Note } from '@/app/types';

function timeAgo(iso: string): string {
    const diff = Date.now() - new Date(iso).getTime();
    const mins = Math.floor(diff / 60000);
    if (mins < 60) return `${mins}m ago`;
    const hrs = Math.floor(mins / 60);
    if (hrs < 24) return `${hrs}h ago`;
    return `${Math.floor(hrs / 24)}d ago`;
}

export default function PrivateNotes({ companyId }: { companyId: string }) {
    const [notes, setNotes] = useState<Note[]>([]);
    const [input, setInput] = useState('');

    useEffect(() => {
        setNotes(getNotes(companyId));
    }, [companyId]);

    function handleSubmit() {
        if (!input.trim()) return;
        const note = addNote(companyId, input.trim());
        setNotes((prev) => [note, ...prev]);
        setInput('');
    }

    function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
        if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) handleSubmit();
    }

    return (
        <div className="rounded-xl bg-[#1a222c] p-6 border border-slate-800 flex flex-col" style={{ maxHeight: 500 }}>
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <span className="material-symbols-outlined text-[#137fec]">lock</span>
                Private Notes
            </h3>

            {/* Notes List */}
            <div className="flex-1 overflow-y-auto pr-1 space-y-3 mb-4" style={{ minHeight: 80 }}>
                {notes.length === 0 ? (
                    <div className="flex flex-col items-center justify-center h-20 text-center">
                        <span className="material-symbols-outlined text-slate-600 text-3xl mb-2">edit_note</span>
                        <p className="text-sm text-slate-500">No notes yet. Add a note below.</p>
                    </div>
                ) : (
                    notes.map((note) => (
                        <div key={note.id} className="bg-slate-800/50 p-3 rounded-lg border border-slate-700/50">
                            <div className="flex justify-between items-center mb-1">
                                <span className="text-xs font-bold text-slate-300">You</span>
                                <span className="text-[10px] text-slate-400">{timeAgo(note.createdAt)}</span>
                            </div>
                            <p className="text-sm text-slate-400">{note.content}</p>
                        </div>
                    ))
                )}
            </div>

            {/* Input */}
            <div className="relative">
                <textarea
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Add a private note... (Ctrl+Enter to save)"
                    rows={3}
                    className="w-full rounded-lg bg-slate-800 border border-slate-700 text-sm text-white placeholder-slate-500 focus:ring-1 focus:ring-[#137fec] focus:border-[#137fec] resize-none p-3 focus:outline-none"
                />
                <button
                    onClick={handleSubmit}
                    className="absolute bottom-2 right-2 p-1.5 rounded-md bg-[#137fec] text-white hover:bg-blue-600 transition-colors shadow-sm"
                >
                    <span className="material-symbols-outlined text-[18px]">send</span>
                </button>
            </div>
        </div>
    );
}
