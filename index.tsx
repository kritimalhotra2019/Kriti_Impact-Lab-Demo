
import React, { useState, useEffect, useRef } from 'react';
import ReactDOM from 'react-dom/client';
import { ACADEMY_MODULES, SYSTEM_INSTRUCTION, AVATAR_PROFILES, DUMMY_LEADERBOARD, UI_TRANSLATIONS } from './constants';
import { ViewState, ChatMessage, ChapterData, LevelData, LeaderboardEntry, QuizQuestion, SlideContent, AvatarProfile, Language, SectorData, CaseStudy } from './types';

// --- Icons & SVG Components ---
const ChevronRight = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>;
const ChevronLeft = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>;
const SendIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>;
const FishIcon = () => <span className="text-xl">🎓</span>;
const CheckIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"/></svg>;
const XIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>;
const ChatIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>;
const ImageIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="3" rx="2" ry="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>;
const SparkIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L12 3Z"/></svg>;
const TrophyIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>;
const FileTextIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z"/><polyline points="14 2 14 8 20 8"/></svg>;
const LockIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>;

const StarIcon: React.FC<{ filled: boolean }> = ({ filled }) => (
    <React.Fragment>
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill={filled ? "#fbbf24" : "none"} stroke={filled ? "#fbbf24" : "#d1d5db"} strokeWidth="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>
    </React.Fragment>
);

// --- Audio Helper ---
const playSound = (type: 'correct' | 'incorrect' | 'success') => {
    try {
        const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
        if (!AudioContext) return;
        const ctx = new AudioContext();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);

        if (type === 'correct') {
            osc.type = 'sine';
            osc.frequency.setValueAtTime(500, ctx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(1000, ctx.currentTime + 0.1);
            gain.gain.setValueAtTime(0.1, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.5);
            osc.start();
            osc.stop(ctx.currentTime + 0.5);
        } else if (type === 'incorrect') {
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(150, ctx.currentTime);
            osc.frequency.linearRampToValueAtTime(100, ctx.currentTime + 0.3);
            gain.gain.setValueAtTime(0.1, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);
            osc.start();
            osc.stop(ctx.currentTime + 0.3);
        } else if (type === 'success') {
            // Victory arpeggio
            [440, 554, 659, 880].forEach((freq, i) => {
                const o = ctx.createOscillator();
                const g = ctx.createGain();
                o.connect(g);
                g.connect(ctx.destination);
                o.type = 'triangle';
                o.frequency.value = freq;
                g.gain.setValueAtTime(0.05, ctx.currentTime + i * 0.1);
                g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.1 + 0.5);
                o.start(ctx.currentTime + i * 0.1);
                o.stop(ctx.currentTime + i * 0.1 + 0.5);
            });
        }
    } catch (e) {
        console.error("Audio playback failed", e);
    }
};

const playFactoryMusic = () => {
    try {
        const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
        if (!AudioContext) return null;
        const ctx = new AudioContext();
        
        let isPlaying = true;
        let nextNoteTime = ctx.currentTime;
        let noteIndex = 0;
        const tempo = 140; // upbeat
        const secondsPerBeat = 60.0 / tempo;
        
        // Pentatonic melody: C4, D4, E4, G4, A4, G4, E4, D4
        const melody = [261.63, 293.66, 329.63, 392.00, 440.00, 392.00, 329.63, 293.66];

        const scheduleNote = (index: number, time: number) => {
            if (!isPlaying) return;

            // 1. Bass / Kick (Four on the floor)
            const oscBass = ctx.createOscillator();
            const gainBass = ctx.createGain();
            oscBass.connect(gainBass);
            gainBass.connect(ctx.destination);
            oscBass.frequency.setValueAtTime(100, time);
            oscBass.frequency.exponentialRampToValueAtTime(0.01, time + 0.3);
            gainBass.gain.setValueAtTime(0.6, time);
            gainBass.gain.exponentialRampToValueAtTime(0.01, time + 0.3);
            oscBass.start(time);
            oscBass.stop(time + 0.3);

            // 2. High Hat (Every off beat)
            if (index % 2 !== 0) {
                const oscHH = ctx.createOscillator();
                const gainHH = ctx.createGain();
                oscHH.type = 'square';
                // Create a noise-like effect or high pitch
                oscHH.frequency.setValueAtTime(1000, time); 
                oscHH.connect(gainHH);
                gainHH.connect(ctx.destination);
                gainHH.gain.setValueAtTime(0.1, time);
                gainHH.gain.exponentialRampToValueAtTime(0.01, time + 0.05);
                oscHH.start(time);
                oscHH.stop(time + 0.05);
            }

            // 3. Melody (Synth)
            const noteFreq = melody[index % melody.length];
            const oscMelody = ctx.createOscillator();
            const gainMelody = ctx.createGain();
            
            // Simple synth envelope
            oscMelody.type = 'sawtooth';
            oscMelody.frequency.setValueAtTime(noteFreq, time);
            
            oscMelody.connect(gainMelody);
            gainMelody.connect(ctx.destination);
            
            gainMelody.gain.setValueAtTime(0.05, time);
            gainMelody.gain.linearRampToValueAtTime(0.05, time + 0.1);
            gainMelody.gain.exponentialRampToValueAtTime(0.001, time + 0.4);
            
            oscMelody.start(time);
            oscMelody.stop(time + 0.4);
        };

        let timerID: number;
        const lookahead = 25.0; // ms
        const scheduleAheadTime = 0.1; // s

        const scheduler = () => {
            if (!isPlaying) return;
            while (nextNoteTime < ctx.currentTime + scheduleAheadTime) {
                scheduleNote(noteIndex, nextNoteTime);
                nextNoteTime += secondsPerBeat;
                noteIndex++;
            }
            timerID = window.setTimeout(scheduler, lookahead);
        };

        scheduler();

        return {
            stop: () => {
                isPlaying = false;
                window.clearTimeout(timerID);
                ctx.close();
            }
        };
    } catch (e) {
        console.error("Music failed", e);
        return null;
    }
};

const TextRenderer = ({ text }: { text: string }) => {
    if (!text) return null;
    
    const lines = text.split('\n');
    
    const renderInline = (inlineText: string) => {
        const parts = inlineText.split('**');
        return parts.map((part, index) => 
            index % 2 === 1 ? <strong key={index} className="text-teal-950 font-extrabold">{part}</strong> : <span key={index}>{part}</span>
        );
    };

    return (
        <span className="space-y-1.5 block">
            {lines.map((line, lineIdx) => {
                const trimmed = line.trim();
                
                // 1. Headings (mapped to flat spans styled as block titles for correct DOM nesting inside <p>)
                if (trimmed.startsWith('###')) {
                    const cleanTitle = trimmed.replace(/^###\s*/, '');
                    return (
                        <span key={lineIdx} className="block text-slate-800 font-bold text-sm mt-3 mb-1 pb-0.5 border-b border-slate-100">
                            {renderInline(cleanTitle)}
                        </span>
                    );
                }
                if (trimmed.startsWith('##')) {
                    const cleanTitle = trimmed.replace(/^##\s*/, '');
                    return (
                        <span key={lineIdx} className="block text-slate-900 font-extrabold text-base mt-4 mb-1.5">
                            {renderInline(cleanTitle)}
                        </span>
                    );
                }
                if (trimmed.startsWith('#')) {
                    const cleanTitle = trimmed.replace(/^#\s*/, '');
                    return (
                        <span key={lineIdx} className="block text-slate-950 font-black text-lg mt-4 mb-2">
                            {renderInline(cleanTitle)}
                        </span>
                    );
                }

                // 2. Bullet points
                if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
                    const cleanItem = trimmed.replace(/^[-*]\s*/, '');
                    return (
                        <span key={lineIdx} className="flex items-start gap-2 pl-2 my-1">
                            <span className="text-teal-500 mt-1.5 flex-shrink-0 text-[10px]">●</span>
                            <span className="flex-1 text-slate-700">{renderInline(cleanItem)}</span>
                        </span>
                    );
                }

                // 3. Numbered lists (e.g. 1. item)
                if (/^\d+\.\s+/.test(trimmed)) {
                    const numMatch = trimmed.match(/^(\d+)\.\s+/);
                    const num = numMatch ? numMatch[1] : '1';
                    const cleanItem = trimmed.replace(/^\d+\.\s+/, '');
                    return (
                        <span key={lineIdx} className="flex items-start gap-2 pl-2 my-1">
                            <span className="text-teal-600 font-bold text-xs mt-0.5 flex-shrink-0">{num}.</span>
                            <span className="flex-1 text-slate-700">{renderInline(cleanItem)}</span>
                        </span>
                    );
                }

                // 4. Blockquotes or Callouts
                if (trimmed.startsWith('>')) {
                    const cleanQuote = trimmed.replace(/^>\s*/, '');
                    return (
                        <span key={lineIdx} className="block border-l-4 border-teal-500 pl-3 py-1.5 my-2 bg-teal-50/50 rounded-r-lg text-slate-600 text-xs italic">
                            {renderInline(cleanQuote)}
                        </span>
                    );
                }

                // 5. Normal line
                if (trimmed === '') {
                    return <span key={lineIdx} className="block h-2" />;
                }

                return <span key={lineIdx} className="block text-slate-700 leading-relaxed">{renderInline(line)}</span>;
            })}
        </span>
    );
};

// --- Ambient Background Animations ---
const FloatingShapes = () => (
     <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(6)].map((_, i) => (
            <div key={i} className="absolute border-2 border-slate-200 opacity-20 animate-wiggle"
                 style={{
                     width: (Math.random() * 20 + 10) + 'px',
                     height: (Math.random() * 20 + 10) + 'px',
                     left: Math.random() * 100 + '%',
                     top: Math.random() * 100 + '%',
                     borderRadius: Math.random() > 0.5 ? '50%' : '0',
                     animationDuration: (Math.random() * 3 + 3) + 's',
                 }}></div>
        ))}
    </div>
);

// --- City Scapes SVGs (Global Hubs) ---
const MexicoBg = () => (
    <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20 bottom-0 flex items-end">
        <svg viewBox="0 0 400 200" preserveAspectRatio="none" className="w-full h-48">
             <path d="M0,200 L400,200 L400,160 L0,160 Z" fill="#115e59" />
             <path d="M50,160 L100,60 L150,160" fill="#0f766e" /> 
             <path d="M65,160 L100,80 L135,160" fill="#134e4a" opacity="0.5" />
             <rect x="250" y="80" width="60" height="120" fill="#ccfbf1" opacity="0.8"/>
             <rect x="260" y="90" width="40" height="100" fill="#115e59" opacity="0.2"/>
             <circle cx="350" cy="50" r="20" fill="#fcd34d" opacity="0.6" />
        </svg>
    </div>
);
const WashingtonBg = () => (
    <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20 bottom-0 flex items-end">
        <svg viewBox="0 0 400 200" preserveAspectRatio="none" className="w-full h-48">
            <path d="M150,200 L150,120 L180,90 L220,90 L250,120 L250,200" fill="#1e3a8a" opacity="0.8"/> 
            <circle cx="200" cy="80" r="20" fill="#1e3a8a" opacity="0.8" />
            <rect x="50" y="140" width="40" height="60" fill="#93c5fd" opacity="0.6"/>
            <rect x="310" y="100" width="10" height="100" fill="#1e40af" /> 
            <path d="M310,100 L315,90 L320,100" fill="#1e40af" />
        </svg>
    </div>
);
const CambridgeBg = () => (
    <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20 bottom-0 flex items-end">
        <svg viewBox="0 0 400 200" preserveAspectRatio="none" className="w-full h-48">
             <rect x="100" y="100" width="200" height="100" fill="#b91c1c" opacity="0.7"/> 
             <path d="M150,100 L200,50 L250,100" fill="#ef4444" opacity="0.5" /> 
             <rect x="120" y="120" width="20" height="30" fill="#fff" opacity="0.5"/>
             <rect x="260" y="120" width="20" height="30" fill="#fff" opacity="0.5"/>
        </svg>
    </div>
);
const LondonBg = () => (
    <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20 bottom-0 flex items-end">
        <svg viewBox="0 0 400 200" preserveAspectRatio="none" className="w-full h-56">
             <rect x="50" y="60" width="30" height="140" fill="#3730a3" /> 
             <circle cx="65" cy="75" r="10" fill="#fff" opacity="0.8"/>
             <path d="M50,60 L65,40 L80,60" fill="#312e81" />
             <path d="M250,200 L300,50 L350,200" fill="#818cf8" opacity="0.5" /> 
        </svg>
    </div>
);

const CHAPTER_COMPONENTS: Record<string, React.ComponentType> = {
    'level1': MexicoBg,
    'level2': WashingtonBg,
    'level3': CambridgeBg,
    'level4': LondonBg,
    'level5': WashingtonBg,
    'level6': CambridgeBg,
};

// --- Animated Characters (SVGs) ---
const AnimatedMeowsal = ({ state }: { state: 'idle' | 'talking' | 'happy' | 'skeptical' | 'shocked' | 'smug' | 'confused' }) => {
    return (
        <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-xl">
            {/* Body */}
            <path d="M60,150 Q55,190 60,200 L140,200 Q145,190 140,150 Q100,145 60,150" fill="#fff" stroke="#e2e8f0" strokeWidth="2"/>
            <rect x="95" y="150" width="10" height="40" fill="#fff" stroke="#e2e8f0" strokeWidth="1" /> 
            <circle cx="100" cy="160" r="1.5" fill="#cbd5e1" />
            <circle cx="100" cy="170" r="1.5" fill="#cbd5e1" />
             <path d="M60,165 Q40,175 50,185" fill="none" stroke="#fff" strokeWidth="10" strokeLinecap="round"/>
             <path d="M140,165 Q160,175 150,185" fill="none" stroke="#fff" strokeWidth="10" strokeLinecap="round"/>
            {/* Head */}
            <ellipse cx="100" cy="90" rx="75" ry="65" fill="#fff" stroke="#e2e8f0" strokeWidth="2" />
            <path d="M25,50 Q100,10 175,50 L185,120 Q175,130 160,120 L165,55 Q100,20 35,55 L30,120 Q20,130 15,120 Z" fill="#fff" stroke="#cbd5e1" strokeWidth="2"/>
            {/* Ghutra Details */}
            <path d="M35,55 Q100,20 165,55" fill="none" stroke="#000" strokeWidth="4" strokeLinecap="round"/>
            <path d="M35,60 Q100,25 165,60" fill="none" stroke="#000" strokeWidth="4" strokeLinecap="round"/>
            {/* Ears */}
            <path d="M35,50 L25,20 L60,45" fill="#fff" stroke="#e2e8f0" strokeWidth="2" />
            <path d="M165,50 L175,20 L140,45" fill="#fff" stroke="#e2e8f0" strokeWidth="2" />
             <path d="M35,50 L25,20 L60,45" fill="#fbcfe8" transform="scale(0.6) translate(40, 50)" /> 
            <path d="M165,50 L175,20 L140,45" fill="#fbcfe8" transform="scale(0.6) translate(90, 50)" />
            {/* Eyes */}
            <g className={state === 'skeptical' ? 'animate-pulse' : ''}>
                <ellipse cx="65" cy="95" rx="14" ry="18" fill="#1e293b" />
                <circle cx="70" cy="90" r="5" fill="#fff" /> 
                <circle cx="62" cy="100" r="3" fill="#fff" opacity="0.8"/>
                <ellipse cx="135" cy="95" rx="14" ry="18" fill="#1e293b" />
                <circle cx="140" cy="90" r="5" fill="#fff" />
                 <circle cx="132" cy="100" r="3" fill="#fff" opacity="0.8"/>
            </g>
            {/* Glasses */}
            <circle cx="65" cy="95" r="26" fill="none" stroke="#fbbf24" strokeWidth="2" opacity="0.3"/> 
            <circle cx="135" cy="95" r="26" fill="none" stroke="#fbbf24" strokeWidth="2" opacity="0.3"/>
            <line x1="91" y1="95" x2="109" y2="95" stroke="#fbbf24" strokeWidth="2" />
             {/* Cheeks */}
             <ellipse cx="50" cy="115" rx="12" ry="7" fill="#f472b6" opacity="0.5" />
             <ellipse cx="150" cy="115" rx="12" ry="7" fill="#f472b6" opacity="0.5" />
            {/* Mouth */}
            {state === 'talking' && (
                 <path d="M95,120 Q100,130 105,120" fill="none" stroke="#000" strokeWidth="2" className="animate-ping" />
            )}
            {state === 'happy' && (
                <path d="M90,120 Q100,135 110,120" fill="none" stroke="#000" strokeWidth="2" />
            )}
             {state === 'skeptical' && (
                 <path d="M95,125 L105,125" fill="none" stroke="#000" strokeWidth="2" />
             )}
             {(state === 'idle' || state === 'confused') && (
                 <path d="M95,120 Q100,125 105,120" fill="none" stroke="#000" strokeWidth="2" />
            )}
            {state === 'shocked' && (
                <circle cx="100" cy="125" r="5" fill="none" stroke="#000" strokeWidth="2" />
            )}
            {state === 'smug' && (
                <path d="M95,122 Q100,125 105,120" fill="none" stroke="#000" strokeWidth="2" />
            )}
        </svg>
    )
};

const TabbyViz = () => (
    <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-md">
        <path d="M50,150 Q45,190 50,200 L150,200 Q155,190 150,150 Q100,140 50,150" fill="#e5e7eb" stroke="#9ca3af" strokeWidth="2"/>
        <ellipse cx="100" cy="90" rx="70" ry="60" fill="#f3f4f6" stroke="#9ca3af" strokeWidth="2" />
        <path d="M40,50 L30,20 L65,45" fill="#f3f4f6" stroke="#9ca3af" strokeWidth="2" />
        <path d="M160,50 L170,20 L135,45" fill="#f3f4f6" stroke="#9ca3af" strokeWidth="2" />
        <path d="M100,40 L90,55 L100,50 L110,55 Z" fill="#9ca3af" />
        <path d="M35,90 L50,90" stroke="#9ca3af" strokeWidth="2" />
        <path d="M165,90 L150,90" stroke="#9ca3af" strokeWidth="2" />
        <circle cx="75" cy="95" r="5" fill="#374151" />
        <circle cx="125" cy="95" r="5" fill="#374151" />
        <path d="M95,110 Q100,115 105,110" fill="none" stroke="#374151" strokeWidth="2" />
        <path d="M150,30 Q100,10 50,30 L40,40 Q100,20 160,40 Z" fill="#b91c1c" />
        <path d="M60,160 Q100,190 140,160" fill="none" stroke="#ef4444" strokeWidth="20" strokeLinecap="round" />
        <path d="M120,160 L140,200" stroke="#ef4444" strokeWidth="15" strokeLinecap="round" />
        <g opacity="0.8">
            <circle cx="75" cy="95" r="18" fill="#fff" stroke="#1f2937" strokeWidth="2" fillOpacity="0.3"/>
            <circle cx="125" cy="95" r="18" fill="#fff" stroke="#1f2937" strokeWidth="2" fillOpacity="0.3"/>
            <line x1="93" y1="95" x2="107" y2="95" stroke="#1f2937" strokeWidth="2" />
        </g>
    </svg>
);

const AbhijitViz = () => (
    <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-md">
        <path d="M60,150 L140,150 L140,200 L60,200 Z" fill="#1e3a8a" />
        <path d="M100,150 L100,200" stroke="#fff" strokeWidth="1" strokeDasharray="4 4" />
        <ellipse cx="100" cy="90" rx="70" ry="60" fill="#d4a373" stroke="#a98467" strokeWidth="2" />
        <path d="M40,50 L30,20 L65,45" fill="#d4a373" stroke="#a98467" strokeWidth="2" />
        <path d="M160,50 L170,20 L135,45" fill="#d4a373" stroke="#a98467" strokeWidth="2" />
        <circle cx="75" cy="95" r="5" fill="#1e1e1e" />
        <circle cx="125" cy="95" r="5" fill="#1e1e1e" />
        <path d="M95,115 Q100,120 105,115" fill="none" stroke="#000" strokeWidth="2" />
        <rect x="55" y="85" width="30" height="20" rx="5" fill="none" stroke="#000" strokeWidth="2" />
        <line x1="85" y1="95" x2="115" y2="95" stroke="#000" strokeWidth="2" />
        <rect x="115" y="85" width="30" height="20" rx="5" fill="none" stroke="#000" strokeWidth="2" />
    </svg>
);

const KremerViz = () => (
    <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-md">
        <ellipse cx="100" cy="90" rx="70" ry="60" fill="#fefae0" stroke="#e9edc9" strokeWidth="2" />
        <path d="M40,50 L30,20 L65,45" fill="#fefae0" stroke="#e9edc9" strokeWidth="2" />
        <path d="M160,50 L170,20 L135,45" fill="#fefae0" stroke="#e9edc9" strokeWidth="2" />
        <path d="M60,150 L100,180 L140,150 L140,200 L60,200 Z" fill="#fff" stroke="#94a3b8" strokeWidth="2" />
        <path d="M90,160 L110,160 L115,170 L85,170 Z" fill="#ef4444" />
        <circle cx="100" cy="165" r="3" fill="#b91c1c" />
        <circle cx="75" cy="95" r="5" fill="#000" />
        <circle cx="125" cy="95" r="5" fill="#000" />
        <path d="M95,110 Q100,115 105,110" fill="none" stroke="#000" strokeWidth="2" />
        <g transform="rotate(-30 160 130)">
            <circle cx="160" cy="130" r="15" fill="none" stroke="#333" strokeWidth="3" />
            <line x1="160" y1="145" x2="160" y2="180" stroke="#333" strokeWidth="3" />
             <path d="M150,130 Q160,120 170,130" fill="none" stroke="#10b981" strokeWidth="3" />
        </g>
    </svg>
);

const PikettyViz = () => (
    <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-md">
        <ellipse cx="100" cy="90" rx="70" ry="60" fill="#e5e5e5" stroke="#d4d4d4" strokeWidth="2" />
        <path d="M40,50 L30,20 L65,45" fill="#e5e5e5" stroke="#d4d4d4" strokeWidth="2" />
        <path d="M160,50 L170,20 L135,45" fill="#e5e5e5" stroke="#d4d4d4" strokeWidth="2" />
        <path d="M60,150 L140,150 L140,200 L60,200 Z" fill="#4b5563" />
        <rect x="70" y="140" width="60" height="50" fill="#78350f" stroke="#451a03" strokeWidth="2" transform="rotate(-5 100 200)" />
        <rect x="75" y="145" width="50" height="40" fill="#fef3c7" transform="rotate(-5 100 200)" />
        <text x="75" y="165" fontSize="8" fontWeight="bold" fill="#78350f" transform="rotate(-5 100 200)">CAPITAL</text>
        <circle cx="75" cy="95" r="5" fill="#000" />
        <circle cx="125" cy="95" r="5" fill="#000" />
        <line x1="60" y1="95" x2="140" y2="95" stroke="#000" strokeWidth="1" />
        <circle cx="75" cy="95" r="15" fill="none" stroke="#000" strokeWidth="1" />
        <circle cx="125" cy="95" r="15" fill="none" stroke="#000" strokeWidth="1" />
        <path d="M95,110 Q100,115 105,110" fill="none" stroke="#000" strokeWidth="2" />
    </svg>
);

const SenViz = () => (
    <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-md">
        <ellipse cx="100" cy="90" rx="70" ry="60" fill="#ffedd5" stroke="#fdba74" strokeWidth="2" />
        <path d="M40,50 L30,20 L65,45" fill="#ffedd5" stroke="#fdba74" strokeWidth="2" />
        <path d="M160,50 L170,20 L135,45" fill="#ffedd5" stroke="#fdba74" strokeWidth="2" />
        <path d="M50,140 Q100,160 150,140 L160,200 L40,200 Z" fill="#f97316" />
        <path d="M50,140 Q100,160 150,140" fill="none" stroke="#c2410c" strokeWidth="2" />
        <circle cx="75" cy="95" r="5" fill="#000" />
        <circle cx="125" cy="95" r="5" fill="#000" />
        <circle cx="75" cy="95" r="12" fill="none" stroke="#475569" strokeWidth="2" />
        <line x1="87" y1="95" x2="113" y2="95" stroke="#475569" strokeWidth="2" />
        <circle cx="125" cy="95" r="12" fill="none" stroke="#475569" strokeWidth="2" />
        <path d="M95,115 Q100,120 105,115" fill="none" stroke="#000" strokeWidth="2" />
        <path d="M60,70 Q75,60 90,70" fill="none" stroke="#ccc" strokeWidth="2" />
        <path d="M110,70 Q125,60 140,70" fill="none" stroke="#ccc" strokeWidth="2" />
    </svg>
);

const DambisaViz = () => (
    <svg viewBox="0 0 200 200" className="w-full h-full drop-shadow-md">
        {/* Sleek black cat base */}
        <ellipse cx="100" cy="90" rx="70" ry="60" fill="#1f2937" stroke="#111827" strokeWidth="2" />
        <path d="M40,50 L30,20 L65,45" fill="#1f2937" stroke="#111827" strokeWidth="2" />
        <path d="M160,50 L170,20 L135,45" fill="#1f2937" stroke="#111827" strokeWidth="2" />
        
        {/* Elegant Blazer */}
        <path d="M50,150 Q45,190 50,200 L150,200 Q155,190 150,150 Q100,140 50,150" fill="#be185d" stroke="#831843" strokeWidth="2"/>
        <path d="M100,150 L100,200" stroke="#9d174d" strokeWidth="1" />
        
        {/* Pearls */}
        <path d="M70,145 Q100,165 130,145" fill="none" stroke="#e5e7eb" strokeWidth="6" strokeLinecap="round" strokeDasharray="1 8" />
        
        {/* Face Details */}
        <ellipse cx="75" cy="95" rx="8" ry="6" fill="#fbbf24" /> {/* Golden Eyes */}
        <ellipse cx="125" cy="95" rx="8" ry="6" fill="#fbbf24" />
        <circle cx="75" cy="95" r="2" fill="#000" />
        <circle cx="125" cy="95" r="2" fill="#000" />
        
        <path d="M95,110 Q100,115 105,110" fill="none" stroke="#e5e7eb" strokeWidth="2" />
        
        {/* Book */}
        <rect x="130" y="130" width="40" height="50" fill="#1e40af" transform="rotate(-15 150 155)" stroke="#fff" strokeWidth="1"/>
        <text x="135" y="160" fontSize="8" fill="white" transform="rotate(-15 150 155)" fontWeight="bold">AID</text>
    </svg>
);

const AVATAR_COMPONENTS: Record<string, React.ComponentType> = {
    'tabby': TabbyViz,
    'abhijit': AbhijitViz,
    'kremeow': KremerViz,
    'purrketty': PikettyViz,
    'sencat': SenViz,
    'dambisa': DambisaViz
};

const AuntieMeowda = ({ state }: { state: 'idle' | 'shake' | 'tap' | 'glasses' | 'finger-wag' | 'jumpy' | 'receipts' | 'confused' | 'smug' | 'shocked' | 'happy' | 'talking' }) => (
     <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-lg">
        <path d="M20,60 Q50,55 80,60 L80,90 L20,90 Z" fill="#fff" />
        <path d="M30,90 Q50,40 70,90" fill="#a78bfa" /> 
        <circle cx="40" cy="80" r="2" fill="#fff" opacity="0.8"/>
        <circle cx="60" cy="70" r="2" fill="#fff" opacity="0.8"/>
        <g className={state === 'shake' ? 'animate-head-shake origin-center' : state === 'jumpy' ? 'animate-jumpy' : state === 'happy' ? 'animate-bounce' : ''} style={{transformOrigin: '50px 45px'}}>
            <circle cx="50" cy="45" r="20" fill="#fff" />
            <path d="M50,25 L45,35 L55,35 Z" fill="#fb923c" />
            <path d="M35,45 L40,45 L35,50 Z" fill="#fb923c" />
            <path d="M65,45 L60,45 L65,50 Z" fill="#fb923c" />
            <path d="M35,30 L30,15 L45,25" fill="#fff" />
            <path d="M35,30 L30,15 L45,25" fill="#fb923c" transform="scale(0.6) translate(20, 20)"/>
            <path d="M65,30 L70,15 L55,25" fill="#fff" />
             <path d="M65,30 L70,15 L55,25" fill="#fb923c" transform="scale(0.6) translate(45, 20)"/>
            <path d="M40,65 Q50,75 60,65" fill="none" stroke="#fb923c" strokeWidth="3" strokeDasharray="4 4" /> 
            <g className={state === 'glasses' ? 'animate-arm-move' : ''}>
                 <circle cx="43" cy="45" r="6" stroke="#000" strokeWidth="1" fillOpacity="0.2" fill="#fff"/>
                 <circle cx="57" cy="45" r="6" stroke="#000" strokeWidth="1" fillOpacity="0.2" fill="#fff"/>
                 <line x1="49" y1="45" x2="51" y2="45" stroke="#000" strokeWidth="1" />
            </g>
             <path d={state === 'shake' ? "M45,55 Q50,50 55,55" : state === 'receipts' || state === 'shocked' ? "M45,55 Q50,60 55,55" : state === 'smug' || state === 'happy' ? "M45,55 Q50,53 55,52" : state === 'talking' ? "M45,55 Q50,65 55,55" : "M45,55 Q50,58 55,55"} fill="none" stroke="#000" strokeWidth="1" />
        </g>
        <g className={state === 'finger-wag' ? 'opacity-100' : 'opacity-0'}>
            <path d="M70,80 L80,60" stroke="#fff" strokeWidth="4" />
            <rect x="78" y="55" width="4" height="10" fill="#fff" className="animate-finger-wag origin-bottom" style={{transformOrigin: '80px 65px'}}/>
        </g>
        <g className={state === 'receipts' ? 'opacity-100 animate-shake-hand' : 'opacity-0'}>
            <path d="M70,80 L85,70" stroke="#fff" strokeWidth="4" />
            <rect x="80" y="55" width="15" height="20" fill="#fefce8" stroke="#94a3b8" strokeWidth="0.5" transform="rotate(-10)"/>
            <line x1="82" y1="60" x2="92" y2="60" stroke="#94a3b8" strokeWidth="0.5" transform="rotate(-10 87.5 65)"/>
            <line x1="82" y1="65" x2="90" y2="65" stroke="#94a3b8" strokeWidth="0.5" transform="rotate(-10 87.5 65)"/>
            <line x1="82" y1="70" x2="88" y2="70" stroke="#94a3b8" strokeWidth="0.5" transform="rotate(-10 87.5 65)"/>
        </g>
        <path d="M65,90 L75,90 L75,95 L65,95 Z" fill="#fff" className={state === 'tap' ? 'animate-foot-tap origin-top-left' : ''} />
    </svg>
);

// --- Visualization Components ---
const GhostKittyAnim = () => (
    <div className="absolute top-0 right-[-30px] animate-float opacity-50 pointer-events-none">
        <svg width="60" height="60" viewBox="0 0 100 100">
            <path d="M20,80 Q20,20 50,20 Q80,20 80,80 Q80,90 90,90 L10,90 Q20,90 20,80" fill="#e2e8f0" opacity="0.8"/>
            <circle cx="35" cy="45" r="3" fill="#94a3b8" />
            <circle cx="65" cy="45" r="3" fill="#94a3b8" />
            <circle cx="50" cy="60" r="2" fill="none" stroke="#94a3b8" strokeWidth="2" />
        </svg>
    </div>
);

// --- NEW VISUALIZATIONS FOR FLOOD CASE STUDY ---

const FloodProblemViz = () => (
    <div className="relative w-full h-64 bg-slate-200 rounded-xl overflow-hidden shadow-inner">
        {/* Sky */}
        <div className="absolute top-0 w-full h-1/2 bg-slate-400">
            <div className="absolute top-4 left-10 text-6xl animate-pulse">⛈️</div>
            <div className="absolute top-8 right-20 text-6xl animate-pulse delay-700">⛈️</div>
        </div>
        {/* Land */}
        <div className="absolute bottom-0 w-full h-1/2 bg-amber-700"></div>
        
        {/* Houses */}
        <div className="absolute bottom-1/4 left-10 text-4xl">🏠</div>
        <div className="absolute bottom-1/4 right-20 text-4xl">🛖</div>
        
        {/* Water Rising Animation */}
        <div className="absolute bottom-0 w-full bg-blue-600/80 animate-rise" style={{ height: '0%', animation: 'rise 4s infinite alternate' }}></div>
        <style>{`
            @keyframes rise {
                0% { height: 10%; }
                100% { height: 60%; }
            }
        `}</style>
    </div>
);

const FloodSolutionViz = () => (
    <div className="grid grid-cols-1 gap-6 p-4 font-sans">
        {/* Traditional */}
        <div className="bg-slate-100 rounded-xl p-4 border border-slate-200 relative overflow-hidden">
            <h4 className="text-center font-bold text-slate-500 text-xs uppercase mb-4">Traditional Response</h4>
            <div className="flex items-center justify-between px-2 relative z-10">
                <div className="flex flex-col items-center">
                    <span className="text-3xl mb-1 grayscale opacity-50">🌊</span>
                    <span className="text-[10px] font-bold text-slate-400">Flood Hits</span>
                </div>
                <div className="flex-1 h-1 bg-red-200 mx-2 relative group">
                    <div className="absolute -top-3 w-full text-center text-[9px] text-red-400 font-bold">1-2 Months Delay</div>
                </div>
                <div className="flex flex-col items-center opacity-50">
                    <span className="text-3xl mb-1">💰</span>
                    <span className="text-[10px] font-bold text-slate-400">Aid Arrives</span>
                </div>
            </div>
        </div>

        {/* Anticipatory */}
        <div className="bg-emerald-50 rounded-xl p-4 border-2 border-emerald-100 relative overflow-hidden shadow-sm">
            <h4 className="text-center font-bold text-emerald-700 text-xs uppercase mb-4">Anticipatory Action</h4>
            <div className="flex items-center justify-between px-2 relative z-10">
                <div className="flex flex-col items-center">
                    <span className="text-3xl mb-1">📡</span>
                    <span className="text-[10px] font-bold text-emerald-600">Forecast</span>
                </div>
                <div className="w-8 h-1 bg-emerald-300 mx-1"></div>
                <div className="flex flex-col items-center animate-bounce">
                    <span className="text-3xl mb-1">💰</span>
                    <span className="text-[10px] font-bold text-emerald-800">Cash</span>
                </div>
                <div className="flex-1 h-1 bg-emerald-300 mx-2 relative">
                     <div className="absolute -top-3 w-full text-center text-[9px] text-emerald-500 font-bold">Before Disaster</div>
                </div>
                <div className="flex flex-col items-center">
                    <span className="text-3xl mb-1 grayscale opacity-70">🌊</span>
                    <span className="text-[10px] font-bold text-slate-500">Flood Hits</span>
                </div>
            </div>
            <div className="mt-4 text-center">
                <span className="bg-emerald-600 text-white text-[10px] font-bold px-3 py-1 rounded-full">Ready & Resilient</span>
            </div>
        </div>
    </div>
);

const FloodGapViz = () => (
    <div className="flex justify-center items-center gap-8 py-8">
        <div className="flex flex-col items-center p-4 bg-red-50 rounded-xl border border-red-100 w-32 text-center">
            <span className="text-4xl mb-2">🚨</span>
            <span className="text-xs font-bold text-red-800">False Alarm?</span>
            <span className="text-[10px] text-red-600 leading-tight mt-1">Cost of acting for nothing</span>
        </div>
        <div className="text-2xl text-slate-300">vs</div>
        <div className="flex flex-col items-center p-4 bg-blue-50 rounded-xl border border-blue-100 w-32 text-center">
             <span className="text-4xl mb-2">🎯</span>
             <span className="text-xs font-bold text-blue-800">Targeting</span>
             <span className="text-[10px] text-blue-600 leading-tight mt-1">Finding them in time</span>
        </div>
    </div>
);

const FloodRCTViz = () => (
    <div className="flex flex-col items-center gap-4 py-4">
        <span className="text-xs font-bold text-slate-500 uppercase">154 Unions Randomized</span>
        <div className="grid grid-cols-10 gap-1 p-2 bg-slate-100 rounded-lg">
            {[...Array(50)].map((_, i) => (
                <div 
                    key={i} 
                    className={`w-3 h-3 rounded-sm ${Math.random() > 0.5 ? 'bg-emerald-500' : 'bg-slate-400'}`}
                ></div>
            ))}
        </div>
        <div className="flex gap-8 w-full justify-center text-xs font-bold">
            <div className="flex items-center gap-2"><div className="w-3 h-3 bg-emerald-500 rounded-sm"></div> Treatment (Early Cash)</div>
            <div className="flex items-center gap-2"><div className="w-3 h-3 bg-slate-400 rounded-sm"></div> Control (Standard)</div>
        </div>
    </div>
);

const FloodResultsViz = () => (
    <div className="grid grid-cols-2 gap-3 py-4 font-sans">
        <div className="bg-emerald-50 p-3 rounded-xl border border-emerald-100 flex flex-col items-center text-center shadow-sm">
            <span className="text-2xl mb-1">🍲</span>
            <span className="text-[10px] font-bold text-emerald-800 uppercase tracking-wide mb-1">Food Security</span>
            <div className="text-xs font-bold text-emerald-700 font-display">FCS +2.4%</div>
            <div className="text-[9px] text-emerald-600 font-mono font-bold">rCSI -6.8%</div>
        </div>
        <div className="bg-blue-50 p-3 rounded-xl border border-blue-100 flex flex-col items-center text-center shadow-sm">
            <span className="text-2xl mb-1">🧠</span>
             <span className="text-[10px] font-bold text-blue-800 uppercase tracking-wide mb-1">Mental Health</span>
             <div className="text-xs font-bold text-blue-700 font-display">Life Sat +0.18 SD</div>
             <div className="text-[9px] text-blue-600 font-mono font-bold">PHQ-4 -0.10 SD</div>
        </div>
        <div className="bg-amber-50 p-3 rounded-xl border border-amber-100 flex flex-col items-center text-center shadow-sm">
            <span className="text-2xl mb-1">🐖</span>
             <span className="text-[10px] font-bold text-amber-800 uppercase tracking-wide mb-1">Savings</span>
             <div className="text-xs font-bold text-amber-700 font-display">+37%</div>
             <div className="text-[9px] text-amber-600 font-mono font-bold">(+3 USD)</div>
        </div>
        <div className="bg-rose-50 p-3 rounded-xl border border-rose-100 flex flex-col items-center text-center shadow-sm">
            <span className="text-2xl mb-1">📉</span>
             <span className="text-[10px] font-bold text-rose-800 uppercase tracking-wide mb-1">Borrowing</span>
             <div className="text-xs font-bold text-rose-700 font-display">-17%</div>
             <div className="text-[9px] text-rose-600 font-mono font-bold">(-9 USD)</div>
        </div>
    </div>
);

// --- Existing Visualizations ---

const SelectionBiasInteractive = ({ data }: { data: NonNullable<SlideContent['selectionBiasData']> }) => {
    const [hired, setHired] = useState<string[]>([]);
    const [showXRay, setShowXRay] = useState(false);
    
    const candidates = [
        { id: '1', name: "Felix", motivation: 95, type: 'high', emoji: '😼' },
        { id: '2', name: "Whiskers", motivation: 90, type: 'high', emoji: '😺' },
        { id: '3', name: "Luna", motivation: 85, type: 'high', emoji: '🐈' },
        { id: '4', name: "Garfield", motivation: 20, type: 'low', emoji: '😴' },
        { id: '5', name: "Chubbs", motivation: 30, type: 'low', emoji: '🛌' },
        { id: '6', name: "Lazybones", motivation: 15, type: 'low', emoji: '💤' },
    ];

    const toggleHired = (id: string) => {
        if (showXRay) return;
        setHired(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
    };

    const avgHired = hired.length > 0 ? Math.round(hired.reduce((acc, id) => acc + (candidates.find(c => c.id === id)?.motivation || 0), 0) / hired.length) : 0;
    const avgNotHired = candidates.filter(c => !hired.includes(c.id)).length > 0 
        ? Math.round(candidates.filter(c => !hired.includes(c.id)).reduce((acc, c) => acc + c.motivation, 0) / (candidates.length - hired.length)) 
        : 0;

    return (
        <div className="bg-slate-50 p-6 rounded-xl border border-slate-200">
            <h3 className="text-center font-bold text-slate-700 mb-4 uppercase tracking-wider">{data.scenario}</h3>
            
            {!showXRay && <p className="text-center text-sm text-slate-500 mb-4 italic">Click to recruit volunteers for the program.</p>}

            <div className="grid grid-cols-3 gap-4 mb-6">
                {candidates.map(c => (
                    <div 
                        key={c.id} 
                        onClick={() => toggleHired(c.id)}
                        className={`
                            relative flex flex-col items-center p-3 rounded-lg border-2 cursor-pointer transition-all
                            ${hired.includes(c.id) ? 'bg-blue-50 border-blue-500' : 'bg-white border-slate-200 hover:border-blue-300'}
                        `}
                    >
                        <div className={`text-4xl mb-2 ${c.type === 'low' && !showXRay ? 'grayscale opacity-70' : ''}`}>
                            {c.emoji}
                        </div>
                        <div className="text-xs font-bold text-slate-700">{c.name}</div>
                        
                        {showXRay && (
                            <div className="w-full mt-2">
                                <div className="h-1.5 w-full bg-slate-200 rounded-full overflow-hidden">
                                    <div 
                                        className={`h-full ${c.motivation > 50 ? 'bg-emerald-500' : 'bg-red-400'}`} 
                                        style={{ width: `${c.motivation}%` }}
                                    ></div>
                                </div>
                                <div className="text-[9px] text-center mt-1 text-slate-500 font-mono">Motiv: {c.motivation}</div>
                            </div>
                        )}
                        {hired.includes(c.id) && (
                            <div className="absolute -top-2 -right-2 bg-blue-500 text-white rounded-full p-0.5 shadow-sm">
                                <CheckIcon />
                            </div>
                        )}
                    </div>
                ))}
            </div>

            <div className="flex justify-center mb-6">
                <button 
                    onClick={() => { setShowXRay(true); playSound('success'); }}
                    disabled={hired.length === 0 || showXRay}
                    className="bg-indigo-600 text-white px-6 py-2 rounded-full font-bold shadow-lg hover:bg-indigo-500 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                >
                    {showXRay ? "X-Ray Active" : "Reveal Hidden Traits 👁️"}
                </button>
            </div>

            {showXRay && (
                <div className="bg-white p-4 rounded-lg border border-indigo-100 shadow-sm animate-fade-in-up">
                    <div className="flex justify-around items-end h-24">
                        <div className="flex flex-col items-center gap-1 w-1/2 border-r border-slate-100">
                            <div className="text-xs font-bold text-slate-400 uppercase">Recruited Avg</div>
                            <div className="text-3xl font-bold text-blue-600">{avgHired}</div>
                            <div className="h-full w-8 bg-blue-100 rounded-t relative">
                                <div className="absolute bottom-0 w-full bg-blue-500 transition-all duration-1000" style={{ height: `${avgHired}%` }}></div>
                            </div>
                        </div>
                        <div className="flex flex-col items-center gap-1 w-1/2">
                            <div className="text-xs font-bold text-slate-400 uppercase">Left Behind Avg</div>
                            <div className="text-3xl font-bold text-slate-500">{avgNotHired}</div>
                            <div className="h-full w-8 bg-slate-100 rounded-t relative">
                                <div className="absolute bottom-0 w-full bg-slate-400 transition-all duration-1000" style={{ height: `${avgNotHired}%` }}></div>
                            </div>
                        </div>
                    </div>
                    <div className="mt-4 text-xs text-center text-indigo-800 font-bold bg-indigo-50 p-2 rounded">
                        Analysis: You didn't measure the training impact. You measured the motivation they arrived with!
                    </div>
                </div>
            )}
        </div>
    );
};

const CounterfactualSlider = ({ data }: { data: NonNullable<SlideContent['counterfactualSliderData']> }) => {
    const [sliderVal, setSliderVal] = useState(0); // 0 = Reality, 100 = Counterfactual

    const tunaOpacity = 1 - (sliderVal / 100);
    const score = Math.round(95 - (10 * (sliderVal / 100)));
    const isReality = sliderVal < 50;

    return (
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
            <h3 className="text-center font-bold text-slate-800 mb-6 uppercase tracking-widest text-xs">
                The Time Machine: {data.subjectName}
            </h3>

            <div className="relative h-48 w-full bg-sky-100 rounded-lg overflow-hidden border border-sky-200 mb-6 flex justify-center items-end">
                {/* Sun (Constant) */}
                <div className="absolute top-4 right-4 text-5xl animate-spin-slow" style={{ animationDuration: '10s' }}>☀️</div>
                
                {/* Cat */}
                <div className="relative z-10 w-32 h-32 mb-2 transition-all" style={{ filter: isReality ? 'none' : 'grayscale(0.5) blur(0.5px)' }}>
                    <svg viewBox="0 0 100 100" className="w-full h-full">
                        <circle cx="50" cy="50" r="40" fill={isReality ? "#f97316" : "#cbd5e1"} />
                        <circle cx="35" cy="40" r="5" fill="black" />
                        <circle cx="65" cy="40" r="5" fill="black" />
                        <path d={isReality ? "M40,60 Q50,70 60,60" : "M40,65 Q50,55 60,65"} fill="none" stroke="black" strokeWidth="2" />
                    </svg>
                </div>

                {/* Tuna (Variable) */}
                <div className="absolute bottom-4 left-10 text-4xl transition-opacity duration-300" style={{ opacity: tunaOpacity }}>
                    🐟
                </div>

                {/* Ghost Overlay */}
                <div className="absolute inset-0 bg-white pointer-events-none mix-blend-overlay transition-opacity duration-300" style={{ opacity: sliderVal / 150 }}></div>
            
                {/* Score Badge */}
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full shadow-sm border border-slate-200">
                    <span className="text-xs font-bold text-slate-500 uppercase mr-2">Test Score</span>
                    <span className={`text-xl font-bold ${isReality ? 'text-green-600' : 'text-slate-600'}`}>{score}</span>
                </div>
            </div>

            <div className="flex items-center justify-between text-xs font-bold text-slate-400 uppercase mb-2">
                <span className="text-blue-600" style={{ opacity: isReality ? 1 : 0.5 }}>{data.treatment} (Reality)</span>
                <span className="text-slate-600" style={{ opacity: !isReality ? 1 : 0.5 }}>{data.treatment} Removed (Counterfactual)</span>
            </div>
            
            <input 
                type="range" 
                min="0" 
                max="100" 
                value={sliderVal} 
                onChange={(e) => setSliderVal(parseInt(e.target.value))}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
            
            <p className="text-center mt-4 text-sm text-slate-600 italic">
                {isReality 
                    ? "Reality: The kitten ate the tuna and the sun is shining." 
                    : "Counterfactual: If she HADN'T eaten the tuna... the sun would STILL be shining (Ceteris Paribus)."}
            </p>
        </div>
    );
};

const HistoryBiasGame = ({ data }: { data: NonNullable<SlideContent['historyBiasData']> }) => {
    const [revealed, setRevealed] = useState(false);
    const [choice, setChoice] = useState<'yes' | 'no' | null>(null);

    const handleChoice = (c: 'yes' | 'no') => {
        setChoice(c);
        if (c === 'yes') {
            playSound('incorrect');
            setTimeout(() => setRevealed(true), 1000);
        } else {
            playSound('correct');
            setRevealed(true);
        }
    };

    return (
        <div className="bg-slate-50 p-6 rounded-xl border border-slate-200 relative overflow-hidden">
            <h3 className="text-center font-bold text-slate-800 mb-6">{data.graphTitle}</h3>
            
            <div className="h-40 flex items-end justify-center gap-8 mb-6 px-8 relative">
                {/* 2022 Bar */}
                <div className="flex flex-col items-center w-16">
                    <div className="text-sm font-bold text-slate-500 mb-1">60</div>
                    <div className="w-full bg-slate-300 h-24 rounded-t-sm"></div>
                    <div className="mt-2 text-xs font-bold text-slate-400">2022</div>
                </div>
                {/* 2023 Bar */}
                <div className="flex flex-col items-center w-16">
                    <div className="text-sm font-bold text-green-600 mb-1">85</div>
                    <div className="w-full bg-green-500 h-32 rounded-t-sm relative">
                        <div className="absolute top-2 left-1/2 -translate-x-1/2 text-white text-[10px] font-bold">PROG</div>
                    </div>
                    <div className="mt-2 text-xs font-bold text-slate-400">2023</div>
                </div>
                
                {/* Trend Line */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none overflow-visible">
                    <line x1="35%" y1="35%" x2="65%" y2="15%" stroke="#94a3b8" strokeWidth="2" strokeDasharray="4 4" />
                </svg>
            </div>

            {!revealed ? (
                <div className="text-center">
                    <p className="text-sm text-slate-600 mb-4 font-bold">Scores went up 25 points! Is the program a success?</p>
                    <div className="flex justify-center gap-4">
                        <button onClick={() => handleChoice('yes')} className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-lg font-bold shadow-md transition-transform active:scale-95">Yes!</button>
                        <button onClick={() => handleChoice('no')} className="bg-slate-700 hover:bg-slate-800 text-white px-6 py-2 rounded-lg font-bold shadow-md transition-transform active:scale-95">Not Sure...</button>
                    </div>
                </div>
            ) : (
                <div className="animate-fade-in-up">
                    {choice === 'yes' ? (
                        <div className="bg-red-100 text-red-800 p-4 rounded-lg text-center font-bold mb-4 border border-red-200">
                            TRAP TRIGGERED!
                        </div>
                    ) : (
                        <div className="bg-green-100 text-green-800 p-4 rounded-lg text-center font-bold mb-4 border border-green-200">
                            Wise Choice!
                        </div>
                    )}
                    
                    <div className="bg-yellow-400 text-yellow-900 p-3 -mx-6 mb-4 transform -rotate-1 shadow-lg border-y-4 border-yellow-500 flex items-center justify-center gap-2">
                        <span className="text-2xl animate-pulse">🚨</span>
                        <span className="font-black uppercase tracking-widest">BREAKING NEWS</span>
                        <span className="text-2xl animate-pulse">🚨</span>
                    </div>
                    <p className="text-center text-sm font-bold text-slate-700">
                        {data.revelation}
                    </p>
                    <p className="text-center text-xs text-slate-500 mt-2">
                        (This is History Bias: External events caused the change, not the program.)
                    </p>
                </div>
            )}
        </div>
    );
};

const FeasibilityChecklistViz = () => (
    <div className="space-y-3 py-4">
        {[
            { icon: "❓", title: "1. Open Question", desc: "Is the answer unknown? Check literature." },
            { icon: "📏", title: "2. Right Size", desc: "Is it testable? Not too macro, not too obvious." },
            { icon: "⚙️", title: "3. Operational Readiness", desc: "Is the project stable and well-implemented?" },
            { icon: "🎲", title: "4. Counterfactual", desc: "Can we randomize or create a valid control group?" },
            { icon: "📊", title: "5. High-Quality Data", desc: "Do we have budget and access to measure it?" }
        ].map((item, i) => (
            <div key={i} className="flex items-center gap-4 bg-white p-4 rounded-xl border border-slate-200 shadow-sm hover:border-teal-300 transition-colors animate-fade-in-up" style={{animationDelay: `${i * 0.15}s`}}>
                <div className="w-12 h-12 flex items-center justify-center bg-teal-50 text-2xl rounded-full border border-teal-100 shrink-0">
                    {item.icon}
                </div>
                <div>
                    <h4 className="font-bold text-slate-800 text-sm">{item.title}</h4>
                    <p className="text-xs text-slate-500 font-medium">{item.desc}</p>
                </div>
            </div>
        ))}
    </div>
);

const ProcessFlowViz = () => (
    <div className="flex flex-col items-center gap-4 py-6">
        <div className="flex items-center gap-2">
            <div className="bg-slate-100 p-4 rounded-xl border border-slate-200 text-center w-32 shadow-sm">
                <div className="text-2xl mb-1">📋</div>
                <div className="text-xs font-bold text-slate-600">Plan</div>
            </div>
            <div className="text-slate-300">➜</div>
            <div className="bg-blue-50 p-4 rounded-xl border border-blue-200 text-center w-32 shadow-sm relative">
                <div className="text-2xl mb-1">🏦</div>
                <div className="text-xs font-bold text-blue-800">Bank Disbursement</div>
                <div className="absolute -top-2 -right-2 bg-green-500 text-white p-1 rounded-full shadow-md"><CheckIcon /></div>
            </div>
            <div className="text-slate-300">➜</div>
            <div className="bg-emerald-50 p-4 rounded-xl border border-emerald-200 text-center w-32 shadow-sm">
                <div className="text-2xl mb-1">🏢</div>
                <div className="text-xs font-bold text-emerald-800">Business Starts</div>
            </div>
        </div>
        <div className="text-xs text-slate-500 italic bg-white px-3 py-1 rounded-full border border-slate-100">
            Process Eval asks: "Did the money flow correctly?"
        </div>
    </div>
);

const MeowcroFinanceViz = () => (
    <div className="flex justify-center items-center gap-4 py-6">
        <div className="flex-1 bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col items-center">
            <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Input</div>
            <div className="text-4xl mb-2">💰</div>
            <div className="text-lg font-bold text-slate-800">500 Loans</div>
            <div className="text-[10px] text-green-600 font-bold bg-green-50 px-2 py-0.5 rounded-full mt-1">100% Delivered</div>
        </div>
        <div className="text-slate-300 font-bold text-xl">vs</div>
        <div className="flex-1 bg-slate-50 p-4 rounded-xl border border-slate-200 shadow-sm flex flex-col items-center relative overflow-hidden">
             <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">Outcome</div>
             <div className="w-full h-16 flex items-end justify-center gap-1 mb-1">
                 <div className="w-4 bg-slate-300 h-8"></div>
                 <div className="w-4 bg-slate-300 h-10"></div>
                 <div className="w-4 bg-slate-300 h-8"></div>
                 <div className="w-4 bg-slate-300 h-9"></div>
                 <div className="w-full h-0.5 bg-red-400 absolute bottom-8 left-0"></div>
             </div>
             <div className="text-xs font-bold text-slate-600">Profits: Flat</div>
             <div className="text-[10px] text-red-500 font-bold mt-1">No Change?</div>
        </div>
    </div>
);

const CorrelationViz = () => (
    <div className="flex flex-col items-center py-6 bg-white rounded-xl border border-slate-100 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-10"><div className="text-9xl">☀️</div></div>
        <h4 className="text-sm font-bold text-slate-800 mb-4 uppercase tracking-widest">Meowrabia Beach Data</h4>
        <div className="relative w-full h-48 px-8">
            <svg viewBox="0 0 300 150" className="w-full h-full overflow-visible">
                <line x1="30" y1="130" x2="280" y2="130" stroke="#e2e8f0" strokeWidth="1" />
                <line x1="30" y1="90" x2="280" y2="90" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="4 4"/>
                <line x1="30" y1="50" x2="280" y2="50" stroke="#e2e8f0" strokeWidth="1" strokeDasharray="4 4"/>
                <line x1="30" y1="10" x2="30" y2="130" stroke="#94a3b8" strokeWidth="1" />
                <text x="10" y="20" fontSize="8" fill="#94a3b8">High</text>
                <text x="10" y="130" fontSize="8" fill="#94a3b8">Low</text>
                <path d="M30,110 Q70,100 110,50 T190,40 T270,20" fill="none" stroke="#f59e0b" strokeWidth="3" className="animate-draw" strokeDasharray="1000" strokeDashoffset="1000" />
                <path d="M30,120 Q70,110 110,60 T190,50 T270,30" fill="none" stroke="#ef4444" strokeWidth="3" strokeDasharray="3 2" className="animate-draw" style={{animationDelay: '0.5s'}} />
            </svg>
        </div>
        <div className="bg-yellow-50 text-yellow-800 text-xs px-4 py-2 rounded-full font-bold mt-2 border border-yellow-100 flex items-center gap-2">
            <span>⚠️</span> Strong Correlation detected!
        </div>
    </div>
);

const ConfounderViz = () => (
    <div className="flex flex-col items-center py-8 bg-slate-50 rounded-xl border border-slate-200">
        <svg viewBox="0 0 300 200" className="w-full max-w-sm h-48">
            <defs>
                <marker id="arrowHead" markerWidth="10" markerHeight="7" refX="9" refY="3.5" orient="auto">
                    <polygon points="0 0, 10 3.5, 0 7" fill="#cbd5e1" />
                </marker>
            </defs>
            <g transform="translate(150, 40)">
                <circle r="30" fill="#dcfce7" stroke="#86efac" strokeWidth="2" className="animate-pulse" />
                <text x="0" y="-5" textAnchor="middle" fontSize="20">💰</text>
                <text x="0" y="15" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#166534">INCOME</text>
            </g>
            <g transform="translate(80, 160)">
                <rect x="-40" y="-20" width="80" height="40" rx="10" fill="white" stroke="#e2e8f0" strokeWidth="2" />
                <text x="0" y="5" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#475569">Education</text>
            </g>
            <g transform="translate(220, 160)">
                <rect x="-40" y="-20" width="80" height="40" rx="10" fill="white" stroke="#e2e8f0" strokeWidth="2" />
                <text x="0" y="5" textAnchor="middle" fontSize="12" fontWeight="bold" fill="#475569">Health</text>
            </g>
            <line x1="135" y1="65" x2="90" y2="135" stroke="#94a3b8" strokeWidth="2" markerEnd="url(#arrowHead)" strokeDasharray="5" className="animate-dash" />
            <line x1="165" y1="65" x2="210" y2="135" stroke="#94a3b8" strokeWidth="2" markerEnd="url(#arrowHead)" strokeDasharray="5" className="animate-dash" />
            <path d="M125,160 L175,160" stroke="#fca5a5" strokeWidth="2" strokeDasharray="5 5" />
            <text x="150" y="155" textAnchor="middle" fontSize="10" fill="#ef4444" fontWeight="bold">?</text>
        </svg>
        <p className="text-xs text-slate-500 italic mt-2">Income flow causes BOTH.</p>
    </div>
);

const HawthorneViz = () => (
    <div className="flex flex-col items-center py-6 bg-indigo-50 rounded-xl border border-indigo-100 relative overflow-hidden">
        <div className="absolute top-2 right-2 text-4xl animate-pulse">👁️</div>
        <div className="flex gap-4 items-end mt-8">
            <div className="flex flex-col items-center animate-bounce">
                <div className="text-4xl">🐱</div>
                <div className="w-12 h-1 bg-indigo-300 rounded-full mt-1"></div>
            </div>
            <div className="flex flex-col items-center animate-bounce" style={{animationDelay: '0.2s'}}>
                <div className="text-4xl">🐱</div>
                <div className="w-12 h-1 bg-indigo-300 rounded-full mt-1"></div>
            </div>
            <div className="flex flex-col items-center animate-bounce" style={{animationDelay: '0.4s'}}>
                <div className="text-4xl">🐱</div>
                <div className="w-12 h-1 bg-indigo-300 rounded-full mt-1"></div>
            </div>
        </div>
        <div className="mt-4 bg-white px-3 py-1 rounded-full text-xs font-bold text-indigo-600 border border-indigo-200 shadow-sm">
            Working hard because they are watched!
        </div>
    </div>
);

const ImpactStatViz = ({ data }: { data: NonNullable<SlideContent['visualData']>['impactStat'] }) => {
    if (!data) return null;
    return (
        <div className="flex flex-col items-center justify-center py-6 bg-white rounded-xl border border-slate-100 shadow-sm animate-fade-in-up">
            <div className={`text-6xl font-display font-bold mb-2 ${data.color}`}>{data.mainValue}</div>
            <div className="text-sm font-bold text-slate-700 uppercase tracking-widest mb-1">{data.label}</div>
            <div className="text-xs text-slate-500 italic max-w-xs text-center">{data.subtext}</div>
            <div className="flex gap-2 mt-4">
                 {[1,2,3].map(i => <div key={i} className="text-2xl animate-bounce" style={{animationDelay: i*0.1+'s'}}>🎓</div>)}
            </div>
        </div>
    );
};

const CaseSceneViz = ({ type }: { type: 'school-lunch' | 'farmer' | 'progresa' | 'pure-control' }) => {
    if (type === 'school-lunch') {
        return (
            <div className="flex justify-center items-center gap-6 py-6 bg-amber-50 rounded-xl border border-amber-100">
                <div className="text-center">
                     <div className="text-4xl mb-2">🏫</div>
                     <div className="text-xs font-bold text-amber-700">School</div>
                </div>
                <div className="flex flex-col items-center">
                    <div className="flex gap-2">
                        <span className="text-3xl animate-bounce delay-75">🐱</span>
                        <span className="text-3xl animate-bounce">🐱</span>
                    </div>
                    <div className="w-24 h-12 bg-white rounded-lg border border-amber-200 mt-2 flex items-center justify-center shadow-sm">
                        <span className="text-2xl">🐟</span>
                        <span className="text-xs font-bold text-amber-600 ml-1">Free Tuna</span>
                    </div>
                </div>
                 <div className="text-center">
                     <div className="text-4xl mb-2">📈</div>
                     <div className="text-xs font-bold text-green-700">Smart!</div>
                </div>
            </div>
        )
    }
    if (type === 'progresa') {
        return (
             <div className="flex justify-center items-center gap-4 py-6 bg-teal-50 rounded-xl border border-teal-100">
                 <div className="text-center opacity-60">
                    <div className="text-2xl">🏚️</div>
                    <div className="text-xs">Poverty</div>
                 </div>
                 <div className="text-teal-500 font-bold">➜</div>
                 <div className="flex flex-col items-center bg-white p-3 rounded-lg border border-teal-200 shadow-sm">
                     <span className="text-2xl">💰</span>
                     <span className="text-[10px] uppercase font-bold text-teal-700">Cash Transfer</span>
                     <span className="text-[9px] text-teal-500">(If School Attended)</span>
                 </div>
                 <div className="text-teal-500 font-bold">➜</div>
                 <div className="text-center">
                    <div className="text-4xl">🎓</div>
                     <div className="text-xs font-bold text-teal-700">Graduation</div>
                 </div>
            </div>
        )
    }
    if (type === 'farmer') {
        return (
            <div className="flex justify-center items-center gap-6 py-6 bg-emerald-50 rounded-xl border border-emerald-100">
                <div className="flex flex-col items-center">
                    <div className="text-4xl">🚜</div>
                    <div className="text-xs font-bold text-emerald-700 mt-1">Small Farm</div>
                </div>
                <div className="flex flex-col items-center">
                     <div className="text-2xl mb-1">⚖️</div>
                     <div className="bg-white px-2 py-1 rounded text-xs font-bold border border-emerald-200 shadow-sm">Fertilizer Subsidy</div>
                </div>
                <div className="flex flex-col items-center">
                    <div className="text-4xl">🏰</div>
                    <div className="text-xs font-bold text-emerald-700 mt-1">Rich Farm</div>
                </div>
            </div>
        )
    }
    if (type === 'pure-control') {
        return (
            <div className="flex justify-center items-center gap-8 py-6 bg-rose-50 rounded-xl border border-rose-100">
                <div className="flex flex-col items-center opacity-100">
                     <div className="text-4xl">🍲</div>
                     <div className="text-xs font-bold text-rose-700 mt-1">Treatment</div>
                     <div className="text-[10px] text-rose-500">Gets Food</div>
                </div>
                <div className="w-px h-12 bg-rose-200"></div>
                <div className="flex flex-col items-center opacity-50 grayscale">
                     <div className="text-4xl">🚫</div>
                     <div className="text-xs font-bold text-slate-500 mt-1">Pure Control</div>
                     <div className="text-[10px] text-slate-400">Gets Nothing</div>
                </div>
            </div>
        )
    }
    return null;
}

const MotivatedMouserViz = () => (
    <div className="grid grid-cols-2 gap-4">
        <div className="bg-orange-50 p-4 rounded-xl border border-orange-200 flex flex-col items-center">
            <h4 className="font-bold text-orange-800 mb-2">Participant (Felix)</h4>
            <div className="text-4xl animate-bounce">😼</div>
            <div className="text-xs text-orange-600 mt-2 text-center font-bold">Energetic & Motivated</div>
            <div className="w-16 h-1 bg-orange-300 mt-2 rounded-full"></div>
        </div>
        <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex flex-col items-center opacity-100">
            <h4 className="font-bold text-slate-600 mb-2">Non-Participant (Garfield)</h4>
            {/* Fat lazy orange cat visual */}
            <div className="relative w-16 h-16 flex items-center justify-center">
                 <svg viewBox="0 0 100 100" className="w-full h-full">
                    <ellipse cx="50" cy="60" rx="35" ry="25" fill="#f97316" /> {/* Fat body */}
                    <circle cx="50" cy="40" r="20" fill="#f97316" /> {/* Head */}
                    <path d="M35,25 L40,40 L50,30" fill="#f97316" /> {/* Ears */}
                    <path d="M65,25 L60,40 L50,30" fill="#f97316" />
                    <rect x="40" y="38" width="20" height="4" fill="#000" opacity="0.5" rx="2" /> {/* Closed eyes */}
                    <path d="M45,50 Q50,55 55,50" stroke="#000" fill="none" /> {/* Smug smile */}
                    <rect x="30" y="70" width="40" height="15" fill="#ef4444" rx="2" /> {/* Lasagna */}
                    <path d="M30,75 L70,75" stroke="#fbbf24" strokeWidth="2" strokeDasharray="4 4" />
                 </svg>
            </div>
            <div className="text-xs text-slate-500 mt-2 text-center font-bold">Loves Lasagna & Naps</div>
            <div className="text-2xl absolute mt-[-20px] ml-[30px] animate-pulse">zZz</div>
        </div>
    </div>
);

const SamplingViz = () => (
    <div className="flex flex-col items-center gap-4 py-4">
        <div className="flex justify-center items-center gap-2 p-3 bg-slate-100 rounded-lg border border-slate-200 w-full opacity-60">
             <div className="text-xs font-bold text-slate-500 w-20 text-right">All City Schools</div>
             <div className="flex gap-1 text-lg">🏫🏫🏠🏫🏠🏫</div>
        </div>
        <div className="text-slate-400 text-xs font-bold">⬇️ Filter: Eligible (Public)</div>
        <div className="flex justify-center items-center gap-2 p-3 bg-blue-50 rounded-lg border border-blue-100 w-full">
             <div className="text-xs font-bold text-blue-500 w-20 text-right">Eligible Pool</div>
             <div className="flex gap-1 text-lg">🏫🏫🏫🏫🏫</div>
        </div>
        <div className="text-blue-500 font-bold text-xs">⬇️ Random Sample</div>
        <div className="flex justify-center items-center gap-2 p-3 bg-emerald-50 rounded-lg border border-emerald-100 w-full shadow-md">
             <div className="text-xs font-bold text-emerald-600 w-20 text-right">Study Sample (200)</div>
             <div className="flex gap-1 text-xl animate-pulse">🏫 ✨</div>
        </div>
    </div>
);

const RCTFlowViz = () => (
    <div className="flex flex-col items-center gap-2 py-4">
         <div className="p-3 bg-emerald-50 rounded-lg border border-emerald-200 text-center font-bold text-emerald-800 w-48 shadow-sm">
             Study Sample (200)
         </div>
         <div className="h-8 w-0.5 bg-slate-300"></div>
         <div className="bg-white p-2 rounded-full border border-slate-200 shadow-sm z-10 animate-spin-slow">🪙</div>
         <div className="h-4 w-32 border-t border-x border-slate-300 rounded-t-lg"></div>
         <div className="flex gap-4 w-full justify-center">
             <div className="flex-1 bg-blue-50 p-3 rounded-lg border border-blue-200 text-center">
                 <div className="text-2xl mb-1">🎓</div>
                 <div className="text-xs font-bold text-blue-800">Treatment (100)</div>
                 <div className="text-[10px] text-blue-600">Small Class (15:1)</div>
             </div>
             <div className="flex-1 bg-slate-50 p-3 rounded-lg border border-slate-200 text-center">
                 <div className="text-2xl mb-1">🏫</div>
                 <div className="text-xs font-bold text-slate-800">Control (100)</div>
                 <div className="text-[10px] text-slate-600">Regular Class (30:1)</div>
             </div>
         </div>
    </div>
);

const ClusterViz = () => (
    <div className="flex flex-col gap-6 py-6 items-center">
        <div className="flex gap-8 justify-center">
            {/* Cluster A */}
            <div className="relative">
                <div className="w-32 h-32 rounded-full border-2 border-dashed border-green-400 bg-green-50 flex flex-wrap items-center justify-center p-4 gap-2 shadow-sm">
                    {/* All Green */}
                    <span className="text-xl">🍏</span><span className="text-xl">🍏</span>
                    <span className="text-xl">🍏</span><span className="text-xl">🍏</span>
                </div>
                <div className="text-center mt-2 font-bold text-green-700 text-xs">School A (Treated)</div>
            </div>

            {/* Cluster B */}
            <div className="relative">
                <div className="w-32 h-32 rounded-full border-2 border-dashed border-slate-400 bg-slate-50 flex flex-wrap items-center justify-center p-4 gap-2 shadow-sm">
                    {/* All Grey */}
                    <span className="text-xl grayscale opacity-50">🍎</span><span className="text-xl grayscale opacity-50">🍎</span>
                    <span className="text-xl grayscale opacity-50">🍎</span><span className="text-xl grayscale opacity-50">🍎</span>
                </div>
                <div className="text-center mt-2 font-bold text-slate-600 text-xs">School B (Control)</div>
            </div>
        </div>
        <div className="bg-blue-100 text-blue-800 px-4 py-2 rounded-lg text-xs font-bold border border-blue-200 max-w-xs text-center">
            No mixing! Spillovers are contained within the school.
        </div>
    </div>
);

const CounterfactualViz = ({ labelA, labelB }: { labelA: string, labelB: string }) => (
    <div className="flex justify-center items-center gap-8 py-6 relative">
        <div className="flex flex-col items-center bg-blue-50 p-4 rounded-lg border border-blue-200 shadow-sm z-10">
            <div className="text-4xl mb-2 animate-bounce">😺</div>
            <div className="text-sm font-bold text-blue-900">{labelA}</div>
            <div className="text-xs text-blue-600">Reality</div>
        </div>
        <div className="text-xl text-gray-300 font-serif italic">vs</div>
        <div className="flex flex-col items-center bg-gray-50 p-4 rounded-lg border border-dashed border-gray-300 opacity-60 relative">
            <GhostKittyAnim />
            <div className="text-4xl mb-2 grayscale blur-[1px]">👻</div>
            <div className="text-sm font-bold text-gray-600">{labelA}</div>
            <div className="text-xs text-gray-500">Counterfactual</div>
        </div>
    </div>
);

const NutritionViz = () => (
    <div className="flex justify-center items-center gap-6 py-6 bg-amber-50 rounded-xl border border-amber-100">
        <div className="flex flex-col items-center opacity-50">
            <div className="text-4xl mb-1">😿</div>
            <div className="w-16 h-2 bg-slate-200 rounded-full mt-2"></div>
            <span className="text-xs text-slate-400 font-bold mt-1">Stunted</span>
        </div>
        <div className="text-amber-500 font-bold text-xl">➜</div>
        <div className="flex flex-col items-center">
            <div className="text-5xl mb-1 animate-breathe">😸</div>
            <div className="w-16 h-2 bg-green-500 rounded-full mt-2"></div>
             <span className="text-xs text-green-600 font-bold mt-1">Healthy</span>
        </div>
        <div className="absolute top-2 right-2 text-xs bg-white px-2 py-1 rounded border border-amber-200 text-amber-600 font-bold">Goal: Early Nutrition</div>
    </div>
);

const StrategicFunnelViz = ({ data }: { data: NonNullable<SlideContent['visualData']>['funnelData'] }) => {
    if(!data) return null;
    return (
        <div className="flex flex-col items-center py-6">
            <div className="w-64 bg-slate-800 text-white p-3 rounded-t-lg text-center shadow-lg relative z-30">
                <span className="text-xs font-bold uppercase tracking-wider block text-slate-400 mb-1">Strategic Evaluation</span>
                <span className="font-bold text-sm">{data.top}</span>
            </div>
            <div className="w-0 h-0 border-l-[128px] border-r-[128px] border-t-[80px] border-l-transparent border-r-transparent border-t-slate-800/20 -mt-0.5 mb-2"></div>
            
            <div className="w-48 bg-teal-600 text-white p-3 rounded-lg text-center shadow-md relative z-20 -mt-16">
                 <span className="text-xs font-bold uppercase tracking-wider block text-teal-200 mb-1">Portfolio</span>
                 <span className="font-bold text-sm">{data.middle}</span>
            </div>
            <div className="w-1 bg-slate-300 h-8"></div>
            
            <div className="w-48 bg-white border-2 border-emerald-500 text-emerald-800 p-3 rounded-lg text-center shadow-sm relative z-10">
                 <span className="text-[10px] font-bold uppercase tracking-wider block text-emerald-600 mb-1">Impact Evaluation</span>
                 <span className="font-bold text-sm">{data.bottom}</span>
            </div>
        </div>
    );
};

const CSPViz = () => (
    <div className="flex justify-center gap-2 py-4">
        {['Infrastructure', 'Economy', 'Health', 'Human Capital'].map((pillar, i) => (
            <div key={i} className="flex-1 bg-slate-100 rounded-t-lg border-x border-t border-slate-300 flex flex-col items-center justify-end h-32 p-2 shadow-sm relative overflow-hidden group">
                 <div className={`absolute bottom-0 w-full h-1 bg-teal-500`}></div>
                 <span className="text-[10px] font-bold text-slate-500 text-center uppercase tracking-widest rotate-180 writing-mode-vertical" style={{writingMode: 'vertical-rl'}}>{pillar}</span>
            </div>
        ))}
        <div className="absolute bottom-0 w-full h-2 bg-slate-800 rounded"></div>
    </div>
);

const MatchingGame = ({ data }: { data: NonNullable<SlideContent['matchingData']> }) => {
    const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
    const [matches, setMatches] = useState<Record<string, string>>({});
    const [completed, setCompleted] = useState(false);

    const handleLeftClick = (id: string) => {
        if (!matches[id]) setSelectedLeft(id);
    };

    const handleRightClick = (id: string) => {
        if (selectedLeft) {
            if (selectedLeft === id) {
                 setMatches(prev => ({ ...prev, [selectedLeft]: id }));
                 setSelectedLeft(null);
            } else {
                alert("Try again!");
                setSelectedLeft(null);
            }
        }
    };
    
    useEffect(() => {
        if (Object.keys(matches).length === data.pairs.length) setCompleted(true);
    }, [matches, data]);

    return (
        <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
            {completed ? (
                <div className="text-center p-4">
                    <div className="text-4xl mb-2">🎉</div>
                    <div className="font-bold text-teal-600">All Matched!</div>
                </div>
            ) : (
                <div className="flex justify-between gap-8">
                    <div className="flex flex-col gap-2 flex-1">
                        {data.pairs.map(p => (
                            <button 
                                key={p.id} 
                                onClick={() => handleLeftClick(p.id)}
                                disabled={!!matches[p.id]}
                                className={`p-3 text-sm rounded-lg border text-left transition-all ${matches[p.id] ? 'bg-emerald-100 border-emerald-300 text-emerald-800' : selectedLeft === p.id ? 'bg-blue-100 border-blue-400 ring-2 ring-blue-200' : 'bg-white border-slate-200 hover:bg-slate-50'}`}
                            >
                                {p.left}
                            </button>
                        ))}
                    </div>
                    <div className="flex flex-col gap-2 flex-1">
                        {data.pairs.sort(() => Math.random() - 0.5).map(p => (
                             <button 
                                key={p.id} 
                                onClick={() => handleRightClick(p.id)}
                                disabled={Object.values(matches).includes(p.id)}
                                className={`p-3 text-sm rounded-lg border text-left transition-all ${Object.values(matches).includes(p.id) ? 'bg-emerald-100 border-emerald-300 text-emerald-800' : 'bg-white border-slate-200 hover:bg-slate-50'}`}
                            >
                                {p.right}
                            </button>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};

const BalanceTableViz = ({ data }: { data: NonNullable<SlideContent['visualData']>['balanceTable'] }) => {
    if (!data) return null;
    return (
        <div className="bg-white rounded-lg border border-slate-200 overflow-hidden shadow-sm my-4">
            <div className="bg-slate-100 px-4 py-2 border-b border-slate-200 font-bold text-xs uppercase tracking-wider text-slate-600">
                {data.title}
            </div>
            <table className="w-full text-sm">
                <thead>
                    <tr className="bg-slate-50 text-slate-500 text-left">
                        <th className="px-4 py-2 font-semibold">Characteristic</th>
                        <th className="px-4 py-2 font-semibold">Treatment</th>
                        <th className="px-4 py-2 font-semibold">Control</th>
                        <th className="px-4 py-2 font-semibold text-right">Diff</th>
                        <th className="px-4 py-2 font-semibold text-right">P-Value</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                    {data.rows.map((row, i) => (
                        <tr key={i} className={!row.isBalanced ? "bg-red-50" : ""}>
                            <td className="px-4 py-2 font-medium text-slate-700">{row.trait}</td>
                            <td className="px-4 py-2 text-slate-600">{row.treatmentMean}</td>
                            <td className="px-4 py-2 text-slate-600">{row.controlMean}</td>
                            <td className={`px-4 py-2 text-right font-bold ${!row.isBalanced ? "text-red-600" : "text-slate-400"}`}>{row.diff}</td>
                            <td className={`px-4 py-2 text-right font-mono text-xs ${!row.isBalanced ? "text-red-600 font-bold" : "text-slate-400"}`}>{row.pValue}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
            <div className={`px-4 py-3 text-sm font-bold border-t ${data.conclusion.includes("WRONG") ? "bg-red-100 text-red-800 border-red-200" : "bg-emerald-50 text-emerald-800 border-emerald-200"}`}>
                {data.conclusion}
            </div>
        </div>
    );
};


const RandomizationBalanceViz = ({ data }: { data: NonNullable<SlideContent['visualData']>['balanceData'] }) => {
    const [pool, setPool] = useState<string[]>([]);
    const [treatment, setTreatment] = useState<string[]>([]);
    const [control, setControl] = useState<string[]>([]);
    const [isAnimating, setIsAnimating] = useState(false);
    const [lotteryDone, setLotteryDone] = useState(false);

    // Initialize/Reset
    useEffect(() => {
        if(data) {
            setPool([...data.pool, ...data.treatment, ...data.control]); 
            setTreatment([]);
            setControl([]);
            setLotteryDone(false);
        }
    }, [data]);

    if (!data) return null;

    const runLottery = () => {
        setIsAnimating(true);
        setTreatment([]);
        setControl([]);
        setLotteryDone(false);

        // Simulate animation delay
        setTimeout(() => {
            // Forced Balance Logic (Stratified Randomization) to ensure 50/50 splits visually
            const sorted = [...pool].sort();
            const tItems: string[] = [];
            const cItems: string[] = [];
            
            sorted.forEach((item, index) => {
                if (index % 2 === 0) tItems.push(item);
                else cItems.push(item);
            });

            // Shuffle the results so they don't look sorted in the UI
            // Using simple random sort for visual effect
            setTreatment(tItems.sort(() => Math.random() - 0.5));
            setControl(cItems.sort(() => Math.random() - 0.5));
            
            setIsAnimating(false);
            setLotteryDone(true);
            playSound('success');
        }, 1000);
    };

    const calculateStats = (arr: string[]) => {
        if(arr.length === 0) return 0;
        const tractors = arr.filter(i => i === "🚜").length;
        const lions = arr.filter(i => i === "🦁").length;
        
        // Dynamic stats based on what we are measuring
        if (data.stats.trait.includes("Tractor")) {
             return Math.round((tractors / arr.length) * 100);
        } else {
             return Math.round((lions / arr.length) * 100);
        }
    };

    return (
        <div className="flex flex-col gap-6 py-4">
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 flex flex-col items-center">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">The Pool</span>
                <div className={`flex flex-wrap justify-center gap-2 text-2xl transition-opacity duration-500 ${lotteryDone ? 'opacity-30 grayscale' : 'opacity-100'}`}>
                    {pool.map((emoji, i) => <span key={i}>{emoji}</span>)}
                </div>
            </div>
            
            <div className="flex items-center justify-center">
                 <div className="w-px h-8 bg-slate-300"></div>
                 <button 
                    onClick={runLottery} 
                    disabled={isAnimating}
                    className="px-6 py-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-full z-10 shadow-lg active:scale-95 transition-all flex items-center gap-2"
                 >
                    {isAnimating ? "Shuffling..." : "RUN LOTTERY 🎲"}
                 </button>
                 <div className="w-px h-8 bg-slate-300"></div>
            </div>

            <div className="flex gap-4 min-h-[150px]">
                <div className="flex-1 bg-emerald-50 p-4 rounded-xl border border-emerald-100 flex flex-col items-center relative overflow-hidden transition-all duration-500">
                    <span className="text-xs font-bold text-emerald-700 uppercase mb-2">Treatment</span>
                    {isAnimating ? (
                        <div className="absolute inset-0 flex items-center justify-center bg-emerald-50/80"><div className="animate-spin text-2xl">🎲</div></div>
                    ) : (
                        <>
                            <div className="flex flex-wrap justify-center gap-2 text-2xl animate-fade-in-up">
                                {treatment.map((emoji, i) => <span key={i}>{emoji}</span>)}
                            </div>
                            {lotteryDone && <div className="mt-auto pt-2 text-xs font-bold text-emerald-700">{calculateStats(treatment)}% {data.stats.trait}</div>}
                        </>
                    )}
                </div>
                <div className="flex-1 bg-rose-50 p-4 rounded-xl border border-rose-100 flex flex-col items-center relative overflow-hidden transition-all duration-500">
                    <span className="text-xs font-bold text-rose-700 uppercase mb-2">Control</span>
                    {isAnimating ? (
                        <div className="absolute inset-0 flex items-center justify-center bg-rose-50/80"><div className="animate-spin text-2xl">🎲</div></div>
                    ) : (
                        <>
                            <div className="flex flex-wrap justify-center gap-2 text-2xl animate-fade-in-up">
                                {control.map((emoji, i) => <span key={i}>{emoji}</span>)}
                            </div>
                            {lotteryDone && <div className="mt-auto pt-2 text-xs font-bold text-rose-700">{calculateStats(control)}% {data.stats.trait}</div>}
                        </>
                    )}
                </div>
            </div>
            {lotteryDone && <div className="text-center text-xs text-slate-400 italic mt-2">Notice: Random assignment created balanced groups (50% split)!</div>}
        </div>
    );
};

const PhaseInViz = () => {
    const [year, setYear] = useState(0);

    return (
        <div className="bg-white p-6 rounded-xl border border-slate-200">
            <div className="flex flex-col gap-4 mb-6">
                <div className="flex items-center">
                    <span className="w-20 text-xs font-bold text-slate-500">Group A</span>
                    <div className={`flex-1 h-10 rounded-lg flex items-center justify-center text-xs font-bold transition-colors duration-500 ${year >= 1 ? 'bg-emerald-500 text-white' : 'bg-slate-200 text-slate-400'}`}>
                        {year >= 1 ? "TREATED" : "Waiting"}
                    </div>
                </div>
                <div className="flex items-center">
                    <span className="w-20 text-xs font-bold text-slate-500">Group B</span>
                    <div className={`flex-1 h-10 rounded-lg flex items-center justify-center text-xs font-bold transition-colors duration-500 ${year >= 2 ? 'bg-emerald-500 text-white' : 'bg-slate-200 text-slate-400'}`}>
                        {year >= 2 ? "TREATED" : "Control (Waiting)"}
                    </div>
                </div>
            </div>
            
            <div className="relative pt-6">
                <input 
                    type="range" 
                    min="0" 
                    max="2" 
                    step="1"
                    value={year} 
                    onChange={(e) => setYear(parseInt(e.target.value))}
                    className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                />
                <div className="flex justify-between text-xs font-bold text-slate-400 mt-2 uppercase tracking-wider">
                    <span>Start</span>
                    <span>Year 1 (Study)</span>
                    <span>Year 2 (Ethics)</span>
                </div>
            </div>
            
            <div className="mt-4 p-3 bg-blue-50 rounded-lg text-xs text-blue-800 text-center border border-blue-100">
                {year === 0 && "Everyone is waiting. Baseline survey."}
                {year === 1 && "Compare Treated A vs Control B. This is where we measure impact."}
                {year === 2 && "Everyone gets treatment."}
            </div>
        </div>
    );
};

const ITTViz = () => (
    <div className="bg-white p-4 rounded-lg border border-slate-200 text-center">
        <div className="inline-block relative">
            {/* The Big Circle (Assigned to Treat) */}
            <div className="w-48 h-48 border-4 border-blue-500 rounded-full flex flex-wrap items-center justify-center content-center gap-1 p-2 relative">
                <div className="absolute -top-3 bg-white px-2 text-blue-600 font-bold text-xs uppercase">Assigned to Treat</div>
                
                {/* Compliers */}
                <div className="flex flex-wrap gap-1 justify-center w-full">
                    {[...Array(6)].map((_, i) => <span key={`c${i}`} title="Took Pill" className="text-xl">💊</span>)}
                </div>
                
                {/* Non-Compliers */}
                <div className="flex flex-wrap gap-1 justify-center w-full mt-2 opacity-50 grayscale">
                    {[...Array(4)].map((_, i) => <span key={`nc${i}`} title="Refused Pill" className="text-xl">😿</span>)}
                </div>
            </div>
            {/* The Analysis Circle */}
            <div className="absolute inset-0 border-4 border-dashed border-red-400 rounded-full animate-pulse pointer-events-none"></div>
             <div className="absolute -bottom-3 left-1/2 transform -translate-x-1/2 bg-red-50 text-red-600 px-2 text-xs font-bold border border-red-200 rounded">Analyze ALL of them (ITT)</div>
        </div>
        <p className="mt-4 text-xs text-slate-600 text-left">
            <strong className="text-red-600">Don't exclude the refusers!</strong> If you only count cats who took the pill, you are comparing "Cooperative Cats" vs "Everyone", which introduces selection bias.
        </p>
    </div>
);

const RDDViz = ({ labelA, labelB }: { labelA: string, labelB: string }) => (
    <div className="relative h-48 bg-white rounded-xl border border-slate-200 p-6 flex items-end justify-center gap-2 shadow-sm">
        <div className="flex flex-col items-end gap-1.5">
             {[1,2,3].map(i => <div key={i} className="w-3 h-3 bg-slate-300 rounded-full" />)}
             <div className="text-xs text-slate-500 font-bold mt-2">{labelA}</div>
        </div>
        <div className="h-full w-px bg-red-400 border-l border-dashed mx-4 relative">
            <span className="absolute -top-3 -left-5 text-[10px] bg-red-50 text-red-600 px-2 py-0.5 rounded border border-red-100 uppercase tracking-wide font-bold">Cutoff</span>
        </div>
        <div className="flex flex-col items-start gap-1.5 pb-12">
             {[1,2,3,4,5,6].map(i => <div key={i} className="w-3 h-3 bg-emerald-500 rounded-full" />)}
             <div className="text-xs text-emerald-600 font-bold mt-2">{labelB}</div>
        </div>
         <svg className="absolute inset-0 w-full h-full pointer-events-none">
             <line x1="10%" y1="80%" x2="45%" y2="75%" stroke="#cbd5e1" strokeWidth="2" />
             <line x1="55%" y1="40%" x2="90%" y2="35%" stroke="#10b981" strokeWidth="2" />
         </svg>
    </div>
);

const DiDViz = ({ labelA, labelB }: { labelA: string, labelB: string }) => (
    <div className="relative h-48 bg-white rounded-xl border border-slate-200 p-4 shadow-sm">
        <div className="absolute left-4 top-4 text-xs font-bold text-slate-400 uppercase">Outcome</div>
        <div className="absolute right-4 bottom-4 text-xs font-bold text-slate-400 uppercase">Time</div>
        <svg viewBox="0 0 100 50" className="w-full h-full overflow-visible">
            {/* Grid */}
            <line x1="10" y1="45" x2="90" y2="45" stroke="#f1f5f9" strokeWidth="0.5" />
            <line x1="10" y1="25" x2="90" y2="25" stroke="#f1f5f9" strokeWidth="0.5" />

            <polyline points="10,40 50,38 90,36" fill="none" stroke="#94a3b8" strokeWidth="2" />
            <text x="92" y="36" fontSize="3" fill="#64748b" fontWeight="bold">{labelA}</text>
            
            <polyline points="10,30 50,28" fill="none" stroke="#0ea5e9" strokeWidth="2" />
            <polyline points="50,28 90,10" fill="none" stroke="#0ea5e9" strokeWidth="2" />
            <text x="92" y="10" fontSize="3" fill="#0ea5e9" fontWeight="bold">{labelB}</text>
            
            <polyline points="50,28 90,26" fill="none" stroke="#0ea5e9" strokeWidth="1" strokeDasharray="2" opacity="0.5" />
            <text x="92" y="26" fontSize="2.5" fill="#0ea5e9" opacity="0.5">Counterfactual</text>
            
            <line x1="50" y1="5" x2="50" y2="45" stroke="#ef4444" strokeWidth="0.5" strokeDasharray="2" />
            <text x="45" y="5" fontSize="2.5" fill="#ef4444">Intervention</text>
        </svg>
    </div>
);

const ComicStripViz = ({ data }: { data: NonNullable<SlideContent['comicData']> }) => (
    <div className="flex flex-col gap-4 bg-white p-4 rounded-xl border border-slate-200">
        {data.panels.map((panel, i) => (
            <div key={i} className={`flex gap-4 items-center ${i % 2 === 1 ? 'flex-row-reverse' : ''}`}>
                <div className="w-20 h-20 flex-shrink-0 bg-slate-100 rounded-full border border-slate-200 overflow-hidden relative">
                    {panel.speaker === 'Meowsal' ? (
                        <div className="absolute inset-0 top-2"><AnimatedMeowsal state={panel.expression as any} /></div>
                    ) : (
                        <div className="absolute inset-0 top-2 scale-125"><AuntieMeowda state={panel.expression as any} /></div>
                    )}
                </div>
                <div className={`flex-1 p-3 rounded-2xl text-sm border shadow-sm relative ${panel.speaker === 'Meowsal' ? 'bg-teal-50 border-teal-100 text-teal-900 rounded-tl-none' : 'bg-orange-50 border-orange-100 text-orange-900 rounded-tr-none'}`}>
                     <span className="text-[10px] font-bold uppercase block mb-1 opacity-50">{panel.speaker}</span>
                     "{panel.text}"
                </div>
            </div>
        ))}
    </div>
);

const ChapterSuccessModal = ({ onDismiss, score }: { onDismiss: () => void, score: number }) => {
    // ... existing implementation
    let message = "Good Effort!";
    if (score >= 500 + 30) message = "Perfect Score!"; // Base + Quiz
    else if (score >= 500 + 10) message = "Well Done!";
    else if (score >= 500) message = "Level Completed";

    return (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-900/80 backdrop-blur-sm">
            <div className="bg-white rounded-2xl p-8 max-w-sm w-full mx-4 flex flex-col items-center animate-blob relative overflow-hidden shadow-2xl">
                <div className="absolute inset-0 pointer-events-none">
                    {[...Array(20)].map((_, i) => (
                        <div key={i} className="absolute w-2 h-4 bg-amber-400 animate-confetti" 
                            style={{
                                left: Math.random() * 100 + '%',
                                animationDelay: Math.random() + 's',
                                backgroundColor: ['#fbbf24', '#0ea5e9', '#10b981'][Math.floor(Math.random()*3)]
                            }}/>
                    ))}
                </div>
                
                <div className="w-32 h-32 mb-4">
                    <AnimatedMeowsal state="happy" />
                </div>
                <h2 className="text-2xl font-display font-bold text-slate-800 text-center mb-2">{message}</h2>
                <p className="text-center text-slate-500 mb-6 text-sm">Credits Earned:</p>
                <div className="bg-slate-100 text-slate-800 px-6 py-2 rounded-full font-bold text-lg mb-6 flex items-center gap-2 border border-slate-200">
                    <FishIcon /> +{score}
                </div>
                
                <div className="w-full space-y-2">
                    <button onClick={onDismiss} className="w-full bg-slate-900 text-white py-3 rounded-lg font-bold shadow hover:bg-slate-800 transition-all">
                        Continue Learning
                    </button>
                </div>
            </div>
        </div>
    );
};

// --- Demo Video Generator ---
const DemoVideoPlayer = ({ onClose, language }: { onClose: () => void, language: Language }) => {
    const [status, setStatus] = useState<'idle'|'generating'|'downloading'|'ready'|'error'>('idle');
    const [videoUrl, setVideoUrl] = useState<string | null>(null);
    const [errorMsg, setErrorMsg] = useState("");
    const opNameRef = useRef<string>("");

    const generateVideo = async () => {
        setStatus('generating');
        try {
            const prompt = "A 3d cute cat wearing a sleek minister suit standing next to a whiteboard, explaining an app about impact evaluation. Animated style, vibrant colors, ultra realistic lighting, showing app features.";
            const res = await fetch('/api/generate-video', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ prompt })
            });
            if (!res.ok) throw new Error(await res.text());
            const data = await res.json();
            opNameRef.current = data.operationName;
            pollStatus();
        } catch (e: any) {
            setStatus('error');
            setErrorMsg(e.message || "Failed to generate video");
        }
    };

    const pollStatus = async () => {
        try {
            const res = await fetch('/api/video-status', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ operationName: opNameRef.current })
            });
            if (!res.ok) throw new Error("Failed to check status");
            const data = await res.json();
            if (data.done) {
                setStatus('downloading');
                downloadVideo();
            } else {
                setTimeout(pollStatus, 8000);
            }
        } catch (e: any) {
            setStatus('error');
            setErrorMsg(e.message || "Error checking video status");
        }
    };

    const downloadVideo = async () => {
        try {
            const res = await fetch('/api/video-download', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ operationName: opNameRef.current })
            });
            if (!res.ok) throw new Error("Failed to download video");
            const blob = await res.blob();
            setVideoUrl(URL.createObjectURL(blob));
            setStatus('ready');
        } catch (e: any) {
            setStatus('error');
            setErrorMsg(e.message || "Error downloading video");
        }
    };

    return (
        <div className="fixed inset-0 bg-slate-900/80 z-50 flex items-center justify-center p-4">
            <style>{`
                @keyframes slide {
                    0% { transform: translateX(-100%); }
                    100% { transform: translateX(300%); }
                }
                .animate-slide {
                    animation: slide 2s infinite ease-in-out;
                }
            `}</style>
            <div className="bg-white rounded-2xl w-full max-w-2xl overflow-hidden shadow-2xl">
                <div className="p-4 bg-slate-50 border-b border-slate-200 flex justify-between items-center bg-[#051c2c] text-white">
                    <h3 className="font-bold font-display">Application Demo (AI Generated)</h3>
                    <button onClick={onClose} className="text-slate-300 hover:text-white"><XIcon /></button>
                </div>
                <div className="p-8 flex flex-col items-center justify-center min-h-[400px]">
                    {status === 'idle' && (
                        <div className="text-center">
                            <div className="w-32 h-32 mx-auto mb-4"><AnimatedMeowsal state="idle" /></div>
                            <p className="text-slate-600 mb-6 max-w-md mx-auto">
                                Watch Minister Meowsal introduce the Academy! 
                                This demo showcases the learning objectives, the interactive AI-powered Chatbot that answers any questions, and the complete feature set of our program.
                            </p>
                            <button onClick={generateVideo} className="bg-teal-600 text-white px-6 py-3 rounded-full font-bold shadow-lg hover:bg-teal-500 hover:scale-105 transition">
                                Generate Demo Video
                            </button>
                            <p className="text-xs text-slate-400 mt-4 italic">Powered by Google Veo. Generation takes approx 2-3 minutes.</p>
                        </div>
                    )}
                    {status === 'generating' && (
                        <div className="text-center">
                            <div className="w-32 h-32 mx-auto mb-4 animate-bounce"><AnimatedMeowsal state="happy" /></div>
                            <div className="text-xl font-bold text-slate-700 animate-pulse">Filming the Demo...</div>
                            <p className="text-slate-500 mt-2">Meowsal is getting into character. This usually takes around 2-3 minutes.</p>
                            <div className="w-64 h-2 bg-slate-200 rounded-full mt-6 overflow-hidden mx-auto">
                                <div className="w-1/3 h-full bg-teal-500 rounded-full animate-slide"></div>
                            </div>
                        </div>
                    )}
                    {status === 'downloading' && (
                        <div className="text-center">
                            <div className="text-4xl animate-spin mb-4">🎬</div>
                            <div className="text-lg font-bold text-slate-700">Downloading video...</div>
                        </div>
                    )}
                    {status === 'ready' && videoUrl && (
                        <video controls autoPlay className="w-full rounded-lg shadow-md border border-slate-200 bg-black">
                            <source src={videoUrl} type="video/mp4" />
                            Your browser does not support the video tag.
                        </video>
                    )}
                    {status === 'error' && (
                        <div className="text-center text-red-600">
                            <div className="text-4xl mb-2">😿</div>
                            <div className="font-bold mb-2">Failed to generate demo</div>
                            <div className="text-sm bg-red-50 p-2 rounded">{errorMsg}</div>
                            <button onClick={() => setStatus('idle')} className="mt-4 bg-slate-200 text-slate-800 px-4 py-2 rounded font-bold hover:bg-slate-300">Try Again</button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default function App() {
  const [view, setView] = useState<ViewState>('landing');
  const [showDemoVideo, setShowDemoVideo] = useState(false);
  const [userName, setUserName] = useState("");
  const [language, setLanguage] = useState<Language>('en');
  const changeLanguage = (lang: Language) => {
    setLanguage(lang);
    const savedUser = localStorage.getItem('meowsal_user') || "";
    const savedData = localStorage.getItem('meowsal_data');
    let pointsVal = 0, compLevels: string[] = [], avId = null, starsVal = {};
    if (savedData) {
        try {
            const data = JSON.parse(savedData);
            pointsVal = data.points || 0;
            compLevels = data.completedLevels || [];
            avId = data.avatarId || null;
            starsVal = data.stars || {};
        } catch (e) {}
    }
    const newData = {
        points: pointsVal,
        completedLevels: compLevels,
        avatarId: avId,
        stars: starsVal,
        language: lang
    };
    localStorage.setItem('meowsal_data', JSON.stringify(newData));
  };

  const renderLanguageSelector = () => {
    return (
      <div className="flex bg-white/10 backdrop-blur rounded-full p-1 border border-white/10 shadow-sm z-30 relative justify-center">
          <button 
              onClick={() => changeLanguage('en')} 
              className={`px-3 py-1 text-xs font-bold rounded-full transition-all cursor-pointer ${language === 'en' ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-300 hover:text-white'}`}
          >
              EN
          </button>
          <button 
              onClick={() => changeLanguage('fr')} 
              className={`px-3 py-1 text-xs font-bold rounded-full transition-all cursor-pointer ${language === 'fr' ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-300 hover:text-white'}`}
          >
              FR
          </button>
          <button 
              onClick={() => changeLanguage('ar')} 
              className={`px-3 py-1 text-xs font-bold rounded-full transition-all cursor-pointer ${language === 'ar' ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-300 hover:text-white'}`}
          >
              العربية
          </button>
      </div>
    );
  };

  const renderLanguageSelectorLight = () => {
    return (
      <div className="flex bg-slate-100 rounded-full p-1 border border-slate-200 shadow-inner z-30 relative justify-center">
          <button 
              onClick={() => changeLanguage('en')} 
              className={`px-3 py-1 text-xs font-bold rounded-full transition-all cursor-pointer ${language === 'en' ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}
          >
              EN
          </button>
          <button 
              onClick={() => changeLanguage('fr')} 
              className={`px-3 py-1 text-xs font-bold rounded-full transition-all cursor-pointer ${language === 'fr' ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}
          >
              FR
          </button>
          <button 
              onClick={() => changeLanguage('ar')} 
              className={`px-3 py-1 text-xs font-bold rounded-full transition-all cursor-pointer ${language === 'ar' ? 'bg-white text-slate-800 shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}
          >
              العربية
          </button>
      </div>
    );
  };
  const [selectedAvatarId, setSelectedAvatarId] = useState<string | null>(null);

  const [currentChapterId, setCurrentChapterId] = useState<string | null>(null);
  const [currentLevelId, setCurrentLevelId] = useState<string | null>(null);
  const [slideIndex, setSlideIndex] = useState(0);
  const [points, setPoints] = useState(0); 
  const [stars, setStars] = useState<Record<string, number>>({});
  const [completedLevels, setCompletedLevels] = useState<string[]>([]);
  const [showCelebration, setShowCelebration] = useState(false);
  const [lastQuizScore, setLastQuizScore] = useState(0);
  
  // Quiz State
  const [quizIndex, setQuizIndex] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [hasAnswered, setHasAnswered] = useState(false);
  const [showFeedback, setShowFeedback] = useState(false);
  const [selectedQuizOption, setSelectedQuizOption] = useState<number | null>(null);
  
  // Chat State
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  
  // AI Analysis State
  const [aiModalOpen, setAiModalOpen] = useState(false);
  const [aiModalContent, setAiModalContent] = useState("");
  const [aiModalLoading, setAiModalLoading] = useState(false);
  const [aiModalTitle, setAiModalTitle] = useState("");
  
  // Translation State
  const [translationCache, setTranslationCache] = useState<Record<string, SlideContent>>({});
  const [isTranslating, setIsTranslating] = useState(false);

  // Character States
  const [meowsalState, setMeowsalState] = useState<'idle' | 'talking' | 'happy' | 'skeptical'>('idle');
  const [auntieState, setAuntieState] = useState<'idle' | 'shake' | 'tap' | 'glasses' | 'finger-wag' | 'jumpy' | 'receipts' | 'confused' | 'smug' | 'shocked' | 'happy' | 'talking'>('idle');
  
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  
  // Music Ref
  const musicRef = useRef<{ stop: () => void } | null>(null);

  // Chat Scroll Ref and Auto-Scroll effect
  const chatEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
      if (isChatOpen && chatEndRef.current) {
          setTimeout(() => {
              chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
          }, 80);
      }
  }, [messages, isLoading, isChatOpen]);

  // --- Persistence Effect ---
  useEffect(() => {
    // Load state from localStorage on mount
    const savedUser = localStorage.getItem('meowsal_user');
    const savedData = localStorage.getItem('meowsal_data');
    if (savedUser) setUserName(savedUser);
    if (savedData) {
        try {
            const data = JSON.parse(savedData);
            setPoints(data.points || 0);
            setCompletedLevels(data.completedLevels || []);
            setSelectedAvatarId(data.avatarId || null);
            setStars(data.stars || {});
            setLanguage(data.language || 'en'); // Load saved language
            // If user has a name and avatar, go to dashboard
            if (savedUser && data.avatarId) {
                setView('dashboard');
            }
        } catch (e) { console.error("Failed to load save data", e); }
    }
  }, []);

  useEffect(() => {
    // Save state to localStorage whenever critical data changes
    if (userName) localStorage.setItem('meowsal_user', userName);
    const data = {
        points,
        completedLevels,
        avatarId: selectedAvatarId,
        stars,
        language
    };
    localStorage.setItem('meowsal_data', JSON.stringify(data));
  }, [userName, points, completedLevels, selectedAvatarId, stars, language]);

  useEffect(() => {
    if (scrollContainerRef.current) {
        scrollContainerRef.current.scrollTop = 0;
    }
  }, [slideIndex, view]);

  useEffect(() => {
    const slide = getCurrentSlideContent();
    if (slide?.skepticalInterruption) {
        setAuntieState(slide.skepticalInterruption.animation);
    } else {
        setAuntieState('idle');
    }
  }, [slideIndex, currentLevelId, translationCache]);

  // --- Music Effect ---
  useEffect(() => {
      const slide = getCurrentSlideContent();
      
      // Stop previous music if any
      if (musicRef.current) {
          musicRef.current.stop();
          musicRef.current = null;
      }

      // Start new music if needed
      if (slide?.backgroundMusic === 'factory-beat') {
          const player = playFactoryMusic();
          if (player) {
              musicRef.current = player;
          }
      }

      return () => {
          if (musicRef.current) {
              musicRef.current.stop();
              musicRef.current = null;
          }
      };
  }, [slideIndex, currentLevelId, currentChapterId, language]);

  // --- Dynamic Translation Logic ---
  useEffect(() => {
      const originalSlide = getCurrentSlideContent(true); // Get raw slide (English potentially)
      if (!originalSlide || language === 'en') return;

      const cacheKey = `${language}-${originalSlide.id}`;
      if (translationCache[cacheKey]) return; // Already cached

      const translateSlide = async () => {
          setIsTranslating(true);
          try {
              const response = await fetch("/api/gemini/translate", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({ language, originalSlide })
              });
              if (!response.ok) throw new Error("Server error");
              const data = await response.json();
              if (data.text) {
                  const cleanJson = data.text.trim().replace(/^```json\s*/i, "").replace(/```\s*$/, "").trim();
                  const translated = JSON.parse(cleanJson);
                  if (translated && translated.content) {
                      setTranslationCache(prev => ({...prev, [cacheKey]: translated}));
                  }
              }
          } catch (e) {
              console.error("Translation failed", e);
          } finally {
              setIsTranslating(false);
          }
      };
      
      // Debounce translation slightly
      const timer = setTimeout(translateSlide, 500);
      return () => clearTimeout(timer);

  }, [slideIndex, currentLevelId, language]);

  // --- Dynamic Quiz Translation Logic ---
  useEffect(() => {
      if (view !== 'quiz' || language === 'en') return;
      
      const currentChapter = ACADEMY_MODULES[language].find(c => c.id === currentChapterId);
      const currentLevel = currentChapter?.levels.find(l => l.id === currentLevelId);
      const originalQuestion = currentLevel?.quiz?.[quizIndex];
      
      if (!originalQuestion) return;
      
      const cacheKey = `${language}-${currentLevelId}-quiz-${quizIndex}`;
      if (translationCache[cacheKey]) return; // Already cached
      
      const translateQuiz = async () => {
          setIsTranslating(true);
          try {
              const response = await fetch("/api/gemini/translate", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify({ language, originalSlide: originalQuestion })
              });
              if (!response.ok) throw new Error("Server error");
              const data = await response.json();
              if (data.text) {
                  const cleanJson = data.text.trim().replace(/^```json\s*/i, "").replace(/```\s*$/, "").trim();
                  const translated = JSON.parse(cleanJson);
                  if (translated && (translated.question || translated.options)) {
                      setTranslationCache(prev => ({...prev, [cacheKey]: translated}));
                  }
              }
          } catch (e) {
              console.error("Quiz translation failed", e);
          } finally {
              setIsTranslating(false);
          }
      };
      
      const timer = setTimeout(translateQuiz, 300);
      return () => clearTimeout(timer);
  }, [view, quizIndex, currentLevelId, language]);


  // Set direction based on language
  useEffect(() => {
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
  }, [language]);

  const handleStart = () => setView('login');

  const handleLogin = () => {
      if (userName.trim()) setView('avatar-selection');
  };

  const handleAvatarSelect = (id: string) => {
      setSelectedAvatarId(id);
      setView('intro');
  };

  const handleEnterAcademy = () => setView('dashboard');

  const handleLevelSelect = (chapterId: string, levelData: LevelData) => {
      if (levelData.locked) return; // Do nothing if locked
      setCurrentChapterId(chapterId);
      setCurrentLevelId(levelData.id);
      setSlideIndex(0);
      setView('lesson');
  };

  const getCurrentSlideContent = (skipTranslation = false) => {
      // 1. Try to find the slide in the current language module structure
      const ch = ACADEMY_MODULES[language].find(c => c.id === currentChapterId);
      const lv = ch?.levels.find(l => l.id === currentLevelId);
      const originalSlide = lv?.slides[slideIndex];

      if (skipTranslation || language === 'en') return originalSlide;

      // 2. Check translation cache
      const cacheKey = `${language}-${originalSlide?.id}`;
      if (translationCache[cacheKey]) return translationCache[cacheKey];

      // 3. Fallback to original (English usually)
      return originalSlide;
  };

  const handleNextSlide = () => {
      const currentChapter = ACADEMY_MODULES[language].find(c => c.id === currentChapterId);
      const currentLevel = currentChapter?.levels.find(l => l.id === currentLevelId);
      
      if (currentLevel && slideIndex < currentLevel.slides.length - 1) {
          setSlideIndex(prev => prev + 1);
          setMeowsalState('idle');
      } else {
          // Check if there is a quiz for this level
          if (currentLevel?.quiz && currentLevel.quiz.length > 0) {
              setQuizIndex(0);
              setQuizScore(0);
              setHasAnswered(false);
              setShowFeedback(false);
              setSelectedQuizOption(null);
              setView('quiz');
          } else {
              finishLevel(0);
          }
      }
  };

  const finishLevel = (qScore: number) => {
      playSound('success');
      const levelBasePoints = 500;
      const totalPoints = levelBasePoints + qScore;
      
      if (currentLevelId && !completedLevels.includes(currentLevelId)) {
          setCompletedLevels(prev => [...prev, currentLevelId]);
          setPoints(prev => prev + totalPoints); 
          const starCount = qScore > 10 ? 3 : qScore > 5 ? 2 : 1;
          setStars(prev => ({ ...prev, [currentLevelId]: starCount }));
      }
      setLastQuizScore(totalPoints);
      setShowCelebration(true);
  };

  const handlePrevSlide = () => {
      if (slideIndex > 0) setSlideIndex(prev => prev - 1);
  };

  const handleQuizAnswer = (index: number, isCorrect: boolean) => {
      if (isCorrect) playSound('correct');
      else playSound('incorrect');

      setHasAnswered(true);
      setShowFeedback(true);
      setSelectedQuizOption(index);
      if (isCorrect) setQuizScore(prev => prev + 5); 
  };

  const handleNextQuestion = () => {
      const currentChapter = ACADEMY_MODULES[language].find(c => c.id === currentChapterId);
      const currentLevel = currentChapter?.levels.find(l => l.id === currentLevelId);
      
      if (currentLevel?.quiz && quizIndex < currentLevel.quiz.length - 1) {
          setQuizIndex(prev => prev + 1);
          setHasAnswered(false);
          setShowFeedback(false);
          setSelectedQuizOption(null);
      } else {
          // Quiz finished
          finishLevel(quizScore);
      }
  };

   const handleSendMessage = async () => {
       if (!input.trim()) return;
       const userMsg: ChatMessage = { id: 'msg-' + Date.now() + '-' + Math.random().toString(36).substring(2, 9), role: 'user', text: input, timestamp: Date.now() };
       setMessages(prev => [...prev, userMsg]);
       setInput("");
       setIsLoading(true);
       setMeowsalState('talking');

       let currentSlideTitle = 'Unknown';
       let slideContent = 'N/A';
       try {
           const currentSlideContent = getCurrentSlideContent();
           if (currentSlideContent) {
               currentSlideTitle = currentSlideContent.title || 'Unknown';
               slideContent = currentSlideContent.content || 'N/A';
           }
       } catch (err) {}

       try {
           const response = await fetch("/api/gemini/chat", {
               method: "POST",
               headers: { "Content-Type": "application/json" },
               body: JSON.stringify({
                   language,
                   currentSlideTitle,
                   currentLevelId,
                   slideContent,
                   userMessage: userMsg.text
               })
           });
           if (!response.ok) throw new Error("Server error");
           const data = await response.json();
           const text = data.text || UI_TRANSLATIONS[language].analyzing;
           setMessages(prev => [...prev, { id: 'msg-model-' + Date.now() + '-' + Math.random().toString(36).substring(2, 9), role: 'model', text, timestamp: Date.now() }]);
           
           if (text.includes("?") || text.includes("Hmm") || text.includes("مواء")) setMeowsalState('skeptical');
           else if (text.includes("Great") || text.includes("Correct") || text.includes("ممتاز") || text.includes("رائع")) setMeowsalState('happy');
           else setMeowsalState('idle');

       } catch (e) {
           let fallbackReply = "Meow! My server connection is taking a quick catnap. But don't worry, my scientific brain is fully functional! For any doubts on randomization, bias, RCTs or evaluation methods, feel free to ask. What can I evaluate for you today? 🐾";
           
           const msg = userMsg.text.toLowerCase();
           if (language === 'ar') {
               fallbackReply = "مواء! يبدو أن اتصال خادمي متعطل مؤقتاً، ولكن لا تقلق، عقلي العلمي يعمل بكامل طاقته! إذا كان لديك أي شكوك بخصوص التوزيع العشوائي، انحياز الاختيار أو RCTs، فلا تتردد في طرحها. 🐾";
           } else if (msg.includes("random") || msg.includes("rct")) {
               fallbackReply = "Meow! Random allocation is the ultimate tool. By assigning individuals randomly, baseline characteristics balance out, leaving zero selection bias! 🐾";
           } else if (msg.includes("bias")) {
               fallbackReply = "Meow! Selection bias is our archenemy. It occurs when treatment and comparison groups differ systematically before the program even starts. 🐱";
           } else if (msg.includes("auntie") || msg.includes("meowda")) {
               fallbackReply = "Auntie Meowda wants raw receipts, but we give her randomized control trials (RCTs)! That quietens her doubts immediately! 👵";
           }

           setMessages(prev => [...prev, { id: 'msg-fallback-' + Date.now() + '-' + Math.random().toString(36).substring(2, 9), role: 'model', text: fallbackReply, timestamp: Date.now() }]);
       } finally {
           setIsLoading(false);
           setTimeout(() => setMeowsalState('idle'), 3000);
       }
   };

  const handleChallengeAnswer = (isCorrect: boolean, feedback: string) => {
      if (isCorrect) {
          playSound('correct');
          setMeowsalState('happy');
          setAuntieState('glasses');
      } else {
          playSound('incorrect');
          setMeowsalState('skeptical');
          setAuntieState('jumpy'); 
      }
      alert(feedback);
      if (isCorrect) {
           setTimeout(handleNextSlide, 1000);
      }
  };

  const renderLeaderboard = () => {
      const userAvatar = AVATAR_PROFILES[language].find(a => a.id === selectedAvatarId);
      const currentEntry: LeaderboardEntry = {
          name: userName,
          score: points,
          avatar: userAvatar?.image || "👤",
          isUser: true
      };
      
      const allEntries = [...DUMMY_LEADERBOARD, currentEntry].sort((a, b) => b.score - a.score);
      const t = UI_TRANSLATIONS[language];

      return (
          <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 relative">
              <div className="absolute top-6 left-6">
                  <button onClick={() => setView('dashboard')} className="p-2 hover:bg-slate-100 rounded-full text-slate-500 bg-white border border-slate-200">
                      <XIcon />
                  </button>
              </div>
              
              <div className="w-full max-w-md bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-100">
                  <div className="bg-gradient-to-r from-amber-400 to-orange-500 p-6 text-white text-center">
                      <div className="text-4xl mb-2">🏆</div>
                      <h2 className="text-2xl font-bold">{t.hallOfFame}</h2>
                      <p className="text-amber-100 text-sm">{t.topEvaluators}</p>
                  </div>
                  <div className="p-4">
                      {allEntries.map((entry, idx) => (
                          <div 
                            key={idx} 
                            className={`flex items-center gap-4 p-4 rounded-xl mb-2 transition-all ${entry.isUser ? 'bg-amber-50 border-2 border-amber-300 transform scale-105 shadow-md' : 'bg-white border border-slate-100 hover:bg-slate-50'}`}
                          >
                              <div className={`w-8 h-8 flex items-center justify-center rounded-full font-bold ${idx < 3 ? 'text-white' : 'text-slate-400'} ${idx === 0 ? 'bg-amber-400' : idx === 1 ? 'bg-slate-400' : idx === 2 ? 'bg-amber-700' : 'bg-slate-100'}`}>
                                  {idx + 1}
                              </div>
                              <div className="text-2xl">{entry.avatar}</div>
                              <div className="flex-1">
                                  <div className="font-bold text-slate-800 flex items-center gap-2">
                                      {entry.name}
                                      {entry.isUser && <span className="text-[10px] bg-amber-200 text-amber-800 px-1.5 rounded uppercase">{t.you}</span>}
                                  </div>
                                  <div className="text-xs text-slate-400 font-medium">{t.evaluatorTitle}</div>
                              </div>
                              <div className="font-bold text-slate-700 flex items-center gap-1">
                                  <FishIcon /> {entry.score}
                              </div>
                          </div>
                      ))}
                  </div>
              </div>
          </div>
      );
  };

  const renderLanding = () => {
    const t = UI_TRANSLATIONS[language];
    return (
    <div className="min-h-screen bg-[#051c2c] text-white flex flex-col items-center justify-center p-6 relative overflow-hidden font-sans">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-slate-800 to-[#051c2c] z-0"></div>
        <FloatingShapes />
        
        <div className="z-10 text-center max-w-2xl">
            <h1 className="text-6xl font-display font-bold mb-4 tracking-tight">
                {t.appTitle}
            </h1>
            <div className="w-24 h-1 bg-teal-400 mx-auto mb-6 rounded-full"></div>
            <p className="text-xl text-slate-300 mb-8 font-light leading-relaxed">
                {t.tagline}
            </p>
            <div className="flex justify-center mb-8 relative z-20">
                {renderLanguageSelector()}
            </div>
            <div className="w-48 h-48 mx-auto mb-8 relative animate-float">
                <AnimatedMeowsal state="idle" />
            </div>
            <div className="flex flex-col gap-4 items-center">
                <button onClick={handleStart} className="bg-white text-[#051c2c] px-10 py-4 rounded-lg font-bold text-lg shadow-lg hover:bg-teal-50 hover:scale-105 transition-all duration-300 w-full max-w-xs">
                    {t.enterBtn}
                </button>
                <button onClick={() => setShowDemoVideo(true)} className="bg-transparent border border-white/30 text-white px-8 py-3 rounded-lg font-bold hover:bg-white/10 transition-all duration-300 w-full max-w-xs flex items-center justify-center gap-2">
                    <span className="text-xl">🎬</span> Watch App Demo
                </button>
            </div>
        </div>
        {showDemoVideo && <DemoVideoPlayer onClose={() => setShowDemoVideo(false)} language={language} />}
    </div>
  )};

  const renderLogin = () => {
      const t = UI_TRANSLATIONS[language];
      return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6 relative">
          <div className="absolute top-6 left-6">
              <button onClick={() => setView('landing')} className="p-2 hover:bg-slate-100 rounded-full text-slate-500 bg-white border border-slate-200">
                  {language === 'ar' ? <ChevronRight /> : <ChevronLeft />}
              </button>
          </div>
          <div className="max-w-md w-full bg-white rounded-2xl p-8 shadow-xl text-center">
              <div className="flex justify-center mb-6">
                  {renderLanguageSelectorLight()}
              </div>
              <h2 className="text-2xl font-bold text-slate-800 mb-6">{t.loginTitle}</h2>
              <input 
                type="text" 
                placeholder={t.namePlaceholder} 
                className="w-full p-4 rounded-lg border border-slate-300 mb-6 text-lg focus:ring-2 focus:ring-teal-500 outline-none"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
              />
              <button 
                onClick={handleLogin}
                disabled={!userName.trim()}
                className="w-full bg-slate-900 text-white py-3 rounded-lg font-bold disabled:opacity-50"
              >
                  {t.continueBtn}
              </button>
          </div>
      </div>
  )};

  const renderAvatarSelection = () => {
      const t = UI_TRANSLATIONS[language];
      return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 relative">
          <div className="absolute top-6 left-6">
              <button onClick={() => setView('login')} className="p-2 hover:bg-slate-100 rounded-full text-slate-500 bg-white border border-slate-200">
                  {language === 'ar' ? <ChevronRight /> : <ChevronLeft />}
              </button>
          </div>
          <h2 className="text-3xl font-bold text-slate-800 mb-8 text-center">{t.chooseIdentity}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl w-full">
              {AVATAR_PROFILES[language].map((avatar, index) => {
                  const AvatarComponent = AVATAR_COMPONENTS[avatar.id];
                  return (
                  <div 
                    key={avatar.id}
                    onClick={() => handleAvatarSelect(avatar.id)}
                    className="bg-white p-6 rounded-xl border-2 border-slate-100 hover:border-teal-500 hover:shadow-xl cursor-pointer transition-all group flex flex-col items-center text-center relative overflow-hidden"
                  >
                      <div className="w-32 h-32 mb-4 rounded-full overflow-hidden bg-slate-50 relative border-2 border-slate-100 shadow-inner group-hover:scale-105 transition-transform">
                          {AvatarComponent ? <AvatarComponent /> : <div className="text-6xl pt-6">{avatar.image}</div>}
                      </div>
                      <h3 className="font-bold text-lg text-slate-800">{avatar.name}</h3>
                      <p className="text-xs text-teal-600 font-bold uppercase tracking-wider mb-1">Real Name: {avatar.realName}</p>
                      <p className="text-xs text-slate-400 font-bold uppercase tracking-wider mb-2">{avatar.origin}</p>
                      <p className="text-sm text-slate-600 mb-4 h-20 overflow-hidden">{avatar.description}</p>
                      <div className="mt-auto bg-slate-50 px-3 py-1 rounded-full text-xs font-bold text-slate-500 border border-slate-200">
                          🏆 {avatar.award}
                      </div>
                  </div>
              )})}
          </div>
      </div>
  )};

  const renderIntro = () => {
    const t = UI_TRANSLATIONS[language];
    return (
    <div className="min-h-screen bg-[#051c2c] flex items-center justify-center p-6 relative">
        <div className="absolute top-6 left-6 z-20">
              <button onClick={() => setView('avatar-selection')} className="p-2 hover:bg-white/10 rounded-full text-white/50 border border-white/10">
                  {language === 'ar' ? <ChevronRight /> : <ChevronLeft />}
              </button>
        </div>
        <div className="max-w-3xl w-full bg-[#0f283d]/90 backdrop-blur-md rounded-2xl p-8 border border-white/5 shadow-2xl z-10 animate-fade-in-up">
             <div className="flex flex-col md:flex-row items-center gap-8">
                 <div className="w-40 h-40 flex-shrink-0">
                     <AnimatedMeowsal state="talking" />
                 </div>
                 <div className="text-slate-200">
                     <h2 className="text-3xl font-display font-bold mb-4 text-white">{t.welcome}, {userName}.</h2>
                     <p className="mb-4 text-lg leading-relaxed font-light">
                         {t.introText1} {AVATAR_PROFILES[language].find(a => a.id === selectedAvatarId)?.realName} would be proud.
                     </p>
                     <p className="mb-6 text-lg leading-relaxed font-light">
                         <strong className="text-teal-400 font-semibold">{t.introText2}</strong>
                     </p>
                     <button onClick={handleEnterAcademy} className="flex items-center gap-2 bg-teal-600 hover:bg-teal-500 text-white px-6 py-3 rounded-lg font-bold transition-all shadow-lg">
                         {t.beginJourney} {language === 'ar' ? <ChevronLeft/> : <ChevronRight />}
                     </button>
                 </div>
             </div>
        </div>
    </div>
  )};

  const renderDashboard = () => {
      const userAvatar = AVATAR_PROFILES[language].find(a => a.id === selectedAvatarId);
      const AvatarComponent = selectedAvatarId ? AVATAR_COMPONENTS[selectedAvatarId] : null;

      return (
      <div className="min-h-screen bg-slate-50 pb-24 font-sans relative overflow-x-hidden">
          <div className="sticky top-0 z-50 bg-white/80 backdrop-blur-md shadow-sm px-6 py-4 flex justify-between items-center border-b border-slate-100 transition-all">
              <div className="flex items-center gap-3">
                  <button onClick={() => setView('landing')} className="p-2 hover:bg-slate-100 rounded-full text-slate-500 bg-white border border-slate-200 shadow-sm mr-1">
                      {language === 'ar' ? <ChevronRight /> : <ChevronLeft />}
                  </button>
                  <div className="w-10 h-10 border border-slate-200 rounded-full overflow-hidden bg-white p-1 flex items-center justify-center text-2xl shadow-sm">
                      {AvatarComponent ? <AvatarComponent /> : userAvatar?.image}
                  </div>
                  <div className="flex flex-col">
                    <span className="font-bold text-slate-800 text-sm">{userName}</span>
                    <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">{userAvatar?.name}</span>
                  </div>
              </div>
              <div className="flex items-center gap-3">
                  {renderLanguageSelectorLight()}
                  <div className="flex items-center gap-1 bg-slate-100 text-slate-700 px-4 py-1.5 rounded-full font-bold text-sm border border-slate-200 shadow-inner">
                      <FishIcon /> {points}
                  </div>
                  <button onClick={() => setView('leaderboard')} className="flex items-center gap-1 bg-amber-100 text-amber-700 px-3 py-1.5 rounded-full font-bold text-sm border border-amber-200 hover:bg-amber-200 transition-colors shadow-sm">
                      <TrophyIcon />
                  </button>
              </div>
          </div>
          
          <div className="w-full max-w-lg mx-auto pt-8 space-y-12">
              {ACADEMY_MODULES[language].map((chapter, cIndex) => {
                  const BgComponent = CHAPTER_COMPONENTS[chapter.id];
                  return (
                      <div key={chapter.id} className="relative w-full px-6">
                          <div className={`rounded-3xl overflow-hidden shadow-xl border border-white/50 backdrop-blur-sm ${chapter.bgGradient} bg-opacity-60 transition-transform duration-300 hover:shadow-2xl`}>
                               <div className="h-40 relative overflow-hidden">
                                  {BgComponent && <BgComponent />}
                                  <div className="absolute inset-0 bg-gradient-to-t from-white/90 via-white/40 to-transparent"></div>
                                  <div className="absolute bottom-4 left-6 z-10">
                                       <span className={`inline-block px-3 py-1 rounded-full text-[10px] font-bold text-white mb-2 uppercase tracking-widest shadow-sm ${chapter.themeColor}`}>{chapter.landmark}</span>
                                       <h2 className="text-2xl font-display font-bold text-slate-800 leading-tight">{chapter.title}</h2>
                                  </div>
                               </div>

                               <div className="flex flex-col items-center py-8 gap-8 relative z-10">
                                  {chapter.levels.map((level, lIndex) => {
                                      const isCompleted = completedLevels.includes(level.id);
                                      // Alternate left/right slightly for a winding path effect
                                      const xOffset = Math.sin(lIndex * 2.5) * 20; 
                                      const isLocked = level.locked;

                                      return (
                                          <div key={level.id} className="relative flex flex-col items-center group w-full" style={{ transform: `translateX(${language === 'ar' ? -xOffset : xOffset}px)` }}>
                                               {lIndex < chapter.levels.length - 1 && (
                                                    <div className="absolute top-14 h-16 w-0.5 border-l-2 border-dashed border-slate-300 -z-10 origin-top" style={{ transform: `rotate(${-xOffset * 0.5}deg) scaleY(1.4)` }}></div>
                                               )}
                                               
                                               <button
                                                  onClick={() => handleLevelSelect(chapter.id, level)}
                                                  disabled={isLocked}
                                                  className={`
                                                      w-16 h-16 rounded-full flex flex-col items-center justify-center text-2xl 
                                                      transition-all transform hover:scale-110 active:scale-95
                                                      border-[4px] shadow-lg relative z-10
                                                      ${isLocked ? 'bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed opacity-80' : 
                                                        isCompleted ? 'bg-emerald-500 border-emerald-200 text-white ring-4 ring-emerald-50' : 'bg-white border-white text-slate-700 ring-4 ring-slate-50'}
                                                  `}
                                               >
                                                   {isLocked ? <LockIcon /> : isCompleted ? <CheckIcon /> : <span>{level.icon}</span>}
                                               </button>
                                               
                                               <div className="mt-2 flex flex-col items-center max-w-[200px]">
                                                   <div className={`text-xs font-bold px-3 py-1.5 rounded-xl text-center backdrop-blur-sm border shadow-sm transition-colors ${isLocked ? 'text-slate-400 bg-slate-50/50 border-slate-100' : 'text-slate-700 bg-white/80 border-slate-200 group-hover:border-teal-300'}`}>
                                                       {level.title}
                                                   </div>
                                                   {!isLocked && (
                                                       <div className="flex gap-0.5 mt-1">
                                                            {[1,2,3].map(s => <StarIcon key={s} filled={isCompleted && (stars[level.id] || 0) >= s} />)}
                                                       </div>
                                                   )}
                                               </div>
                                          </div>
                                      );
                                  })}
                               </div>
                          </div>
                      </div>
                  );
              })}
          </div>
      </div>
  )};

  const renderQuiz = () => {
    const t = UI_TRANSLATIONS[language];
    // Use raw slide retrieval for quiz questions if not translated yet
    const currentChapter = ACADEMY_MODULES[language].find(c => c.id === currentChapterId);
    const currentLevel = currentChapter?.levels.find(l => l.id === currentLevelId);
    
    // Attempt to find translated quiz from cache using a virtual slide ID
    // We mock a 'slide' object for the quiz to check cache
    const quizCacheKey = `${language}-${currentLevelId}-quiz-${quizIndex}`;
    
    let question = currentLevel?.quiz?.[quizIndex];
    if (language !== 'en' && question) {
        const cacheKey = `${language}-${currentLevelId}-quiz-${quizIndex}`;
        if (translationCache[cacheKey]) {
            question = translationCache[cacheKey] as unknown as QuizQuestion;
        }
    }
    
    // Simple quiz translation check (in a real app, we'd cache this properly too)
    // For now, we rely on the English fallback if translation isn't instant
    
    if (!question) return <div>Loading...</div>;

    return (
        <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center p-6 relative overflow-hidden font-sans">
             <div className="absolute top-6 left-6 z-20">
                  <button onClick={() => setView('dashboard')} className="p-2 hover:bg-white/10 rounded-full text-white/50 border border-white/10">
                      <XIcon />
                  </button>
             </div>
             <div className="z-10 w-full max-w-lg bg-white rounded-2xl p-8 shadow-2xl">
                 <div className="flex justify-between items-center mb-6 border-b border-slate-100 pb-4">
                      <div className="text-slate-400 font-bold text-xs uppercase tracking-widest">
                          Assessment {quizIndex + 1} / {currentLevel?.quiz?.length}
                      </div>
                      <div className="w-10 h-10">
                          <AnimatedMeowsal state="skeptical" />
                      </div>
                 </div>
                 
                 <h2 className="text-lg font-bold text-slate-800 mb-8 leading-relaxed">
                     {question.question}
                 </h2>

                 <div className="space-y-3">
                     {question.options.map((opt, idx) => {
                         let btnClass = "w-full p-4 rounded-lg border text-left font-semibold transition-all text-sm ";
                         if (hasAnswered) {
                             if (idx === question.correctIndex) {
                                 btnClass += "bg-emerald-100 border-emerald-500 text-emerald-900 ";
                             } else if (idx === selectedQuizOption) {
                                 btnClass += "bg-red-100 border-red-500 text-red-900 ";
                             } else {
                                 btnClass += "bg-slate-50 border-slate-200 text-slate-400 opacity-50 ";
                             }
                         } else {
                             btnClass += "bg-white border-slate-200 hover:border-blue-400 hover:bg-blue-50 text-slate-600 ";
                         }

                         return (
                            <button
                                key={idx}
                                disabled={hasAnswered}
                                onClick={() => handleQuizAnswer(idx, idx === question.correctIndex)}
                                className={btnClass}
                            >
                                {opt}
                            </button>
                         );
                     })}
                 </div>

                 {showFeedback && (
                     <div className="mt-6 animate-fade-in-up">
                        <div className={`p-4 rounded-lg border ${selectedQuizOption === question.correctIndex ? 'bg-slate-50 border-slate-200' : 'bg-red-50 border-red-200'}`}>
                            <p className="text-sm font-bold text-slate-800 mb-1">
                                {selectedQuizOption === question.correctIndex ? t.correct : t.incorrect}
                            </p>
                            <p className="text-sm text-slate-600">
                                {question.explanation}
                            </p>
                            <button 
                                onClick={handleNextQuestion}
                                className="mt-4 w-full bg-slate-900 text-white py-3 rounded-lg font-bold"
                            >
                                {quizIndex < (currentLevel?.quiz?.length || 0) - 1 ? t.nextQuestion : t.finishQuiz}
                            </button>
                        </div>
                     </div>
                 )}
             </div>
        </div>
    );
  };

  const renderLesson = () => {
      const t = UI_TRANSLATIONS[language];
      const slide = getCurrentSlideContent();
      if (!slide) return <div>Error</div>;
      const currentChapter = ACADEMY_MODULES[language].find(c => c.id === currentChapterId);

      return (
          <div className="flex flex-col h-[100dvh] bg-slate-50 relative overflow-hidden font-sans">
              <div className={`flex-none flex items-center justify-between px-4 py-3 bg-white border-b border-slate-200 shadow-sm z-20`}>
                  <button onClick={() => setView('dashboard')} className="p-2 hover:bg-slate-100 rounded-full text-slate-500">
                      <XIcon />
                  </button>
                  <div className="flex flex-col items-center">
                       <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{currentChapter?.title}</span>
                       <div className="w-32 h-1 bg-slate-100 rounded-full mt-1 overflow-hidden">
                           <div 
                                className={`h-full transition-all duration-500 ${currentChapter?.themeColor}`} 
                                style={{ width: `${((slideIndex + 1) / (currentChapter?.levels.find(l => l.id === currentLevelId)?.slides.length || 1)) * 100}%` }}
                           />
                       </div>
                  </div>
                  <div className="w-8 h-8 opacity-0"></div> 
              </div>

              <div 
                ref={scrollContainerRef}
                className="flex-1 overflow-y-auto p-6 pb-40 relative scroll-smooth"
              >
                  <div className="flex items-end gap-4 mb-6 sticky top-0 z-10 pointer-events-none">
                       <div className="w-20 h-20 -mb-1 filter drop-shadow-lg pointer-events-auto">
                           <AnimatedMeowsal state={meowsalState} />
                       </div>
                       <div className="bg-white px-5 py-3 rounded-2xl rounded-bl-none shadow-md border border-slate-100 max-w-[80%] animate-fade-in-up pointer-events-auto relative">
                           {isTranslating && (
                               <span className="absolute -top-2 -right-2 bg-blue-100 text-blue-800 text-[10px] px-2 py-0.5 rounded-full font-bold border border-blue-200 animate-pulse">Translating...</span>
                           )}
                           {language !== 'en' && !isTranslating && (
                               <span className="absolute -top-2 -right-2 bg-indigo-100 text-indigo-800 text-[10px] px-2 py-0.5 rounded-full font-bold border border-indigo-200">AI Translated</span>
                           )}
                           <h2 className="text-base font-bold text-slate-800">{slide.title}</h2>
                       </div>
                  </div>

                  <div className="max-w-xl mx-auto space-y-6">
                      
                      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                        
                        {slide.type === 'text' && (
                            <div className="prose prose-slate prose-lg">
                                <p className="text-slate-600 leading-relaxed text-base">
                                    <TextRenderer text={slide.content} />
                                </p>
                            </div>
                        )}
                        
                        {slide.type === 'summary' && (
                            <div className="bg-amber-50 border-l-4 border-amber-400 p-6 rounded-r-lg">
                                <h3 className="text-lg font-bold text-amber-900 mb-2 flex items-center gap-2">
                                    <span>🔑</span> {t.keyConcepts}
                                </h3>
                                <p className="text-amber-800 leading-relaxed text-sm"><TextRenderer text={slide.content} /></p>
                            </div>
                        )}

                        {slide.type === 'comic-strip' && slide.comicData && (
                            <ComicStripViz data={slide.comicData} />
                        )}

                        {slide.type === 'comparison' && slide.visualData && slide.visualData.comparisonData && (
                            <div className="space-y-4">
                                <p className="text-slate-600 text-sm mb-4"><TextRenderer text={slide.content} /></p>
                                <div className={`grid grid-cols-1 ${slide.visualData.comparisonData.middleTitle ? 'sm:grid-cols-3' : 'sm:grid-cols-2'} gap-4`}>
                                    <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                                        <h4 className="text-slate-800 font-bold mb-2 text-center text-sm">{slide.visualData.comparisonData.leftTitle}</h4>
                                        <p className="text-xs text-slate-600 leading-relaxed"><TextRenderer text={slide.visualData.comparisonData.leftText} /></p>
                                    </div>

                                    {slide.visualData.comparisonData.middleTitle && (
                                        <div className="bg-indigo-50 p-4 rounded-xl border border-indigo-100">
                                            <h4 className="text-indigo-900 font-bold mb-2 text-center text-sm">{slide.visualData.comparisonData.middleTitle}</h4>
                                            <p className="text-xs text-indigo-800 leading-relaxed"><TextRenderer text={slide.visualData.comparisonData.middleText || ''} /></p>
                                        </div>
                                    )}

                                    <div className="bg-teal-50 p-4 rounded-xl border border-teal-100">
                                        <h4 className="text-teal-900 font-bold mb-2 text-center text-sm">{slide.visualData.comparisonData.rightTitle}</h4>
                                        <p className="text-xs text-teal-800 leading-relaxed"><TextRenderer text={slide.visualData.comparisonData.rightText} /></p>
                                    </div>
                                </div>
                            </div>
                        )}

                        {slide.type === 'strategic-funnel' && slide.visualData && (
                            <div>
                                <p className="mb-6 text-slate-600 text-sm"><TextRenderer text={slide.content} /></p>
                                <StrategicFunnelViz data={slide.visualData.funnelData} />
                            </div>
                        )}
                        
                        {slide.type === 'motivated-mouser-viz' && (
                            <div>
                                <p className="mb-6 text-slate-600 text-sm"><TextRenderer text={slide.content} /></p>
                                <MotivatedMouserViz />
                            </div>
                        )}
                        
                        {slide.type === 'sampling-viz' && (
                            <div>
                                <p className="mb-6 text-slate-600 text-sm"><TextRenderer text={slide.content} /></p>
                                <SamplingViz />
                            </div>
                        )}
                        
                        {slide.type === 'rct-flow-viz' && (
                            <div>
                                <p className="mb-6 text-slate-600 text-sm"><TextRenderer text={slide.content} /></p>
                                <RCTFlowViz />
                            </div>
                        )}
                        
                        {slide.type === 'cluster-viz' && (
                            <div>
                                <p className="mb-6 text-slate-600 text-sm"><TextRenderer text={slide.content} /></p>
                                <ClusterViz />
                            </div>
                        )}
                        
                        {slide.type === 'impact-stat-viz' && slide.visualData?.impactStat && (
                            <div>
                                <p className="mb-6 text-slate-600 text-sm"><TextRenderer text={slide.content} /></p>
                                <ImpactStatViz data={slide.visualData.impactStat} />
                            </div>
                        )}
                        
                        {slide.type === 'correlation-viz' && (
                             <div>
                                <p className="mb-6 text-slate-600 text-sm"><TextRenderer text={slide.content} /></p>
                                <CorrelationViz />
                             </div>
                        )}

                        {slide.type === 'confounder-viz' && (
                             <div>
                                <p className="mb-6 text-slate-600 text-sm"><TextRenderer text={slide.content} /></p>
                                <ConfounderViz />
                             </div>
                        )}
                        
                        {slide.type === 'hawthorne-viz' && (
                             <div>
                                <p className="mb-6 text-slate-600 text-sm"><TextRenderer text={slide.content} /></p>
                                <HawthorneViz />
                             </div>
                        )}
                        
                        {slide.type === 'case-visual' && slide.visualData && (
                            <div>
                                <p className="mb-6 text-slate-600 text-sm"><TextRenderer text={slide.content} /></p>
                                {slide.visualData.imgA && <CaseSceneViz type={slide.visualData.imgA as any} />}
                            </div>
                        )}

                        {slide.type === 'process-flow-viz' && (
                             <div>
                                <p className="mb-6 text-slate-600 text-sm"><TextRenderer text={slide.content} /></p>
                                <ProcessFlowViz />
                             </div>
                        )}
                        
                        {slide.type === 'meowcro-viz' && (
                             <div>
                                <p className="mb-6 text-slate-600 text-sm"><TextRenderer text={slide.content} /></p>
                                <MeowcroFinanceViz />
                             </div>
                        )}

                        {/* Visualization Wrappers */}
                        {slide.type === 'counterfactual-diagram' && slide.visualData && (
                            <div>
                                <p className="mb-6 text-slate-600 text-sm"><TextRenderer text={slide.content} /></p>
                                <CounterfactualViz labelA={slide.visualData.labelA || ''} labelB={slide.visualData.labelB || ''} />
                            </div>
                        )}
                        
                        {slide.type === 'nutrition-viz' && (
                            <div>
                                <p className="mb-6 text-slate-600 text-sm"><TextRenderer text={slide.content} /></p>
                                <NutritionViz />
                            </div>
                        )}
                        
                        {slide.type === 'phase-in-viz' && (
                             <div>
                                <p className="mb-6 text-slate-600 text-sm"><TextRenderer text={slide.content} /></p>
                                <PhaseInViz />
                             </div>
                        )}
                        
                        {slide.type === 'itt-viz' && (
                             <div>
                                <p className="mb-6 text-slate-600 text-sm"><TextRenderer text={slide.content} /></p>
                                <ITTViz />
                             </div>
                        )}

                        {slide.type === 'randomization-viz' && slide.visualData?.balanceData && (
                            <div>
                                <p className="mb-4 text-slate-600 text-sm"><TextRenderer text={slide.content} /></p>
                                <RandomizationBalanceViz data={slide.visualData.balanceData} />
                            </div>
                        )}
                        
                        {slide.type === 'csp-viz' && (
                             <div>
                                <p className="mb-6 text-slate-600 text-sm"><TextRenderer text={slide.content} /></p>
                                <CSPViz />
                             </div>
                        )}
                        
                        {slide.type === 'matching-game' && slide.matchingData && (
                             <div>
                                <p className="mb-6 text-slate-600 text-sm"><TextRenderer text={slide.content} /></p>
                                <MatchingGame data={slide.matchingData} />
                             </div>
                        )}
                        
                        {slide.type === 'balance-table' && slide.visualData?.balanceTable && (
                             <div>
                                <p className="mb-6 text-slate-600 text-sm"><TextRenderer text={slide.content} /></p>
                                <BalanceTableViz data={slide.visualData.balanceTable} />
                             </div>
                        )}

                        {/* NEW FLOOD CASE STUDY VISUALIZATIONS */}
                        
                        {slide.type === 'flood-problem' && (
                            <div>
                                <p className="mb-6 text-slate-600 text-sm"><TextRenderer text={slide.content} /></p>
                                <FloodProblemViz />
                            </div>
                        )}
                        {slide.type === 'flood-solution' && (
                            <div>
                                <p className="mb-6 text-slate-600 text-sm"><TextRenderer text={slide.content} /></p>
                                <FloodSolutionViz />
                            </div>
                        )}
                        {slide.type === 'flood-gap' && (
                            <div>
                                <p className="mb-6 text-slate-600 text-sm"><TextRenderer text={slide.content} /></p>
                                <FloodGapViz />
                            </div>
                        )}
                        {slide.type === 'flood-rct' && (
                            <div>
                                <p className="mb-6 text-slate-600 text-sm"><TextRenderer text={slide.content} /></p>
                                <FloodRCTViz />
                            </div>
                        )}
                        {slide.type === 'flood-results' && (
                            <div>
                                <p className="mb-6 text-slate-600 text-sm"><TextRenderer text={slide.content} /></p>
                                <FloodResultsViz />
                            </div>
                        )}

                        {/* NEW INTERACTIVE VISUALIZATIONS */}
                        {slide.type === 'selection-bias-interactive' && slide.selectionBiasData && (
                            <div>
                                <p className="mb-6 text-slate-600 text-sm"><TextRenderer text={slide.content} /></p>
                                <SelectionBiasInteractive data={slide.selectionBiasData} />
                            </div>
                        )}

                        {slide.type === 'counterfactual-slider' && slide.counterfactualSliderData && (
                            <div>
                                <p className="mb-6 text-slate-600 text-sm"><TextRenderer text={slide.content} /></p>
                                <CounterfactualSlider data={slide.counterfactualSliderData} />
                            </div>
                        )}

                        {slide.type === 'history-bias-game' && slide.historyBiasData && (
                            <div>
                                <p className="mb-6 text-slate-600 text-sm"><TextRenderer text={slide.content} /></p>
                                <HistoryBiasGame data={slide.historyBiasData} />
                            </div>
                        )}

                        {slide.type === 'challenge' && slide.challengeData && (
                            <div className="space-y-4">
                                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                                    <p className="text-slate-800 italic font-serif text-center">"{slide.challengeData.statement}"</p>
                                </div>
                                <div className="space-y-2">
                                    {slide.challengeData.options.map((option, idx) => (
                                        <button
                                            key={idx}
                                            onClick={() => handleChallengeAnswer(option.isCorrect, option.feedback)}
                                            className="w-full text-left p-3 rounded-lg border border-slate-200 hover:border-teal-500 hover:bg-teal-50 transition-all font-semibold text-slate-600 text-sm"
                                        >
                                            {option.text}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                      </div>

                      {/* Auntie Meowda Interruption Overlay - Moved Below */}
                      {slide.skepticalInterruption && (
                        <div className="bg-orange-50 p-5 rounded-xl border border-orange-100 flex gap-4 animate-fade-in-up shadow-sm mt-6">
                            <div className="w-16 h-16 flex-shrink-0">
                                <AuntieMeowda state={auntieState} />
                            </div>
                            <div className="flex-1">
                                <h4 className="text-orange-900 font-bold text-xs uppercase tracking-wide mb-2">{t.auntieObject}</h4>
                                <div className="bg-white p-3 rounded-lg text-slate-700 italic text-sm mb-3 border border-orange-100 shadow-sm relative">
                                    <div className="absolute -left-2 top-4 w-2 h-2 bg-white border-l border-b border-orange-100 transform rotate-45"></div>
                                    "{slide.skepticalInterruption.statement}"
                                </div>
                                <div className="text-sm text-slate-600">
                                    <span className="font-bold text-teal-600">{t.ministerResponse} </span> {slide.skepticalInterruption.rebuttal}
                                </div>
                            </div>
                        </div>
                      )}

                      {slide.funFact && (
                        <div className="bg-slate-800 text-white p-4 rounded-xl shadow-lg flex items-start gap-4">
                            <div className="text-2xl">💡</div>
                            <div>
                                <h4 className="text-[10px] font-bold text-teal-300 uppercase tracking-widest mb-1">{t.impactFact}</h4>
                                <p className="text-sm text-slate-300 leading-snug">{slide.funFact}</p>
                            </div>
                        </div>
                      )}
                  </div>
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-4 bg-white/90 backdrop-blur border-t border-slate-200 flex justify-between items-center z-30">
                  <button 
                      onClick={handlePrevSlide} 
                      disabled={slideIndex === 0}
                      className={`p-3 rounded-full flex items-center justify-center transition-all ${slideIndex === 0 ? 'text-slate-300 bg-slate-50' : 'text-slate-600 bg-white shadow-sm border border-slate-200 hover:bg-slate-50'}`}
                  >
                      {language === 'ar' ? <ChevronRight /> : <ChevronLeft />}
                  </button>
                  <button 
                    onClick={() => setIsChatOpen(true)}
                    className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-white px-5 py-2 rounded-full font-bold shadow-lg hover:shadow-xl hover:scale-105 transition-all text-sm group"
                  >
                    <span className="w-5 h-5 rounded-full overflow-hidden bg-white/10 p-0.5 inline-flex items-center justify-center">
                      <AnimatedMeowsal state={meowsalState} />
                    </span>
                    <span>{t.askMinister}</span>
                  </button>
                  <button 
                      onClick={handleNextSlide}
                      className="p-3 rounded-full flex items-center justify-center transition-all bg-teal-600 text-white shadow-md hover:bg-teal-500 hover:scale-105"
                  >
                       {language === 'ar' ? <ChevronLeft /> : <ChevronRight />}
                  </button>
              </div>
          </div>
      );
  };

  const renderAskMinisterChatbot = () => {
      const t = UI_TRANSLATIONS[language];
      const isRtl = language === 'ar';
      
      return (
          <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/50 backdrop-blur-sm transition-all duration-300 animate-fade-in">
              {/* Tap backdrop to close */}
              <div className="absolute inset-0 cursor-pointer" onClick={() => setIsChatOpen(false)} />
              
              <div className="relative w-full sm:max-w-md h-full bg-white shadow-2xl flex flex-col z-10 transition-transform duration-300 animate-slide-left">
                  {/* Drawer Header */}
                  <div className="bg-slate-800 p-4 text-white flex justify-between items-center shadow-md">
                      <div className="flex items-center gap-3">
                          <div className="w-12 h-12 bg-white/10 rounded-full p-1 overflow-hidden border border-white/20">
                              <AnimatedMeowsal state={isLoading ? 'talking' : meowsalState} />
                          </div>
                          <div>
                              <h3 className="font-bold text-sm text-teal-300">Minister Meowsal</h3>
                              <span className="text-[10px] text-emerald-400 flex items-center gap-1.5 font-semibold">
                                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                                  {t.askMinister} (Online)
                              </span>
                          </div>
                      </div>
                      <button 
                          onClick={() => setIsChatOpen(false)} 
                          className="p-1.5 hover:bg-white/10 rounded-full transition-colors text-slate-300 hover:text-white"
                      >
                          <XIcon />
                      </button>
                  </div>

                  {/* Message Stream */}
                  <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50 scrollbar-hide">
                      {messages.length === 0 && (
                          <div className="text-center p-6 mt-16 space-y-5 flex flex-col items-center">
                              <div className="w-20 h-20 filter drop-shadow-md">
                                  <AnimatedMeowsal state="idle" />
                              </div>
                              <div className="space-y-2 max-w-xs">
                                  <h4 className="font-bold text-slate-800 text-sm">{language === 'ar' ? 'اطرح أي سؤال!' : 'Ask any doubts!'}</h4>
                                  <p className="text-xs text-slate-500 leading-relaxed">
                                      {language === 'ar' 
                                        ? 'اسألني عن التوزيع العشوائي، انحياز الاختيار، الـ RCTs، أو أي أمر علمي وسأجيبك بدقة وحس فكاهي متميز!'
                                        : 'Ask me about Randomization, RCTs, Selection Bias, or statistical significance, and I will evaluate it with strict econometrics logic!'}
                                  </p>
                              </div>
                          </div>
                      )}
                      
                      {messages.map((msg) => (
                          <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-fade-in`}>
                              <div className={`max-w-[85%] p-3.5 rounded-2xl text-sm leading-relaxed whitespace-pre-wrap ${
                                  msg.role === 'user' 
                                      ? 'bg-teal-600 text-white rounded-br-none shadow-md shadow-teal-600/15' 
                                      : 'bg-white border border-slate-200 text-slate-800 rounded-bl-none shadow-sm'
                              }`}>
                                  {msg.role !== 'user' && (
                                      <span className="block text-[10px] font-bold text-teal-600 mb-1">
                                          Minister Meowsal
                                      </span>
                                  )}
                                  <TextRenderer text={msg.text} />
                              </div>
                          </div>
                      ))}

                      {isLoading && (
                          <div className="flex justify-start">
                              <div className="bg-white border border-slate-200 p-3.5 rounded-2xl rounded-bl-none shadow-sm flex items-center gap-1.5 animate-pulse">
                                  <span className="text-xs text-slate-400 font-semibold">{language === 'ar' ? 'الوزير يكتب' : 'Minister is evaluating'}</span>
                                  <span className="w-1.5 h-1.5 bg-teal-500 rounded-full animate-bounce"></span>
                                  <span className="w-1.5 h-1.5 bg-teal-500 rounded-full animate-bounce delay-75"></span>
                                  <span className="w-1.5 h-1.5 bg-teal-500 rounded-full animate-bounce delay-150"></span>
                              </div>
                          </div>
                      )}
                      <div ref={chatEndRef} />
                  </div>

                  {/* Drawer Footer Input */}
                  <div className="p-4 bg-white border-t border-slate-100 flex gap-2">
                      <input 
                          type="text" 
                          className="flex-1 border border-slate-200 rounded-full px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all text-slate-700 bg-slate-50"
                          placeholder={t.askPlaceholder}
                          value={input}
                          onChange={(e) => setInput(e.target.value)}
                          onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                      />
                      <button 
                          onClick={handleSendMessage} 
                          disabled={!input.trim() || isLoading}
                          className="bg-teal-600 text-white p-3 rounded-full hover:bg-teal-500 hover:scale-105 active:scale-95 transition-all duration-200 disabled:opacity-50 disabled:pointer-events-none shadow-lg shadow-teal-600/25 flex items-center justify-center w-11 h-11"
                      >
                          <SendIcon />
                      </button>
                  </div>
              </div>
          </div>
      );
  };

  return (
    <>
      {showCelebration && (
          <ChapterSuccessModal 
            score={lastQuizScore} 
            onDismiss={() => {
                setShowCelebration(false);
                setView('dashboard');
            }}
          />
      )}

      {view === 'landing' && renderLanding()}
      {view === 'login' && renderLogin()}
      {view === 'avatar-selection' && renderAvatarSelection()}
      {view === 'intro' && renderIntro()}
      {view === 'dashboard' && renderDashboard()}
      {view === 'lesson' && renderLesson()}
      {view === 'quiz' && renderQuiz()}
      {view === 'leaderboard' && renderLeaderboard()}

      {/* Floating Ask Minister Chatbot Button for Dashboard and Quiz Views */}
      {['dashboard', 'quiz'].includes(view) && (
        <button
          onClick={() => setIsChatOpen(true)}
          className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 bg-slate-800 hover:bg-slate-700 text-white rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all duration-300 border-2 border-slate-700/50 group"
          title={UI_TRANSLATIONS[language].askMinister}
        >
          <div className="w-10 h-10 overflow-hidden rounded-full flex items-center justify-center relative bg-white/10 p-0.5">
            <AnimatedMeowsal state={meowsalState === 'idle' ? 'talking' : meowsalState} />
          </div>
          <span className="absolute right-16 bg-slate-900/90 backdrop-blur-sm text-white text-[11px] px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap font-bold shadow-md border border-slate-700">
            {UI_TRANSLATIONS[language].askMinister}
          </span>
        </button>
      )}

      {/* Ask Minister Chatbot Modal Sliding Drawer */}
      {isChatOpen && renderAskMinisterChatbot()}
    </>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root') as HTMLElement);
root.render(<App />);
