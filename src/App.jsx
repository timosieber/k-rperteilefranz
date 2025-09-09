import React, { useMemo, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ChevronLeft, ChevronRight, RotateCcw, Sparkles, Shuffle, Type, ListChecks, Repeat, RefreshCw, BookOpenCheck, BarChart3, Eye } from "lucide-react";
import { motion } from "framer-motion";

// --- Datenbasis --------------------------------------------------------------
const ENTRIES = [
  { de: "Kopf", fr: "la tête" },
  { de: "Gesicht", fr: "le visage" },
  { de: "Stirn", fr: "le front" },
  { de: "Augenbraue", fr: "le sourcil" },
  { de: "Auge", fr: "l’œil" },
  { de: "Augenlid", fr: "la paupière" },
  { de: "Wimpern", fr: "les cils" },
  { de: "Ohr", fr: "l’oreille" },
  { de: "Wange", fr: "la joue" },
  { de: "Nase", fr: "le nez" },
  { de: "Nasenloch", fr: "la narine" },
  { de: "Mund", fr: "la bouche" },
  { de: "Lippe", fr: "la lèvre" },
  { de: "Zahn", fr: "la dent" },
  { de: "Zunge", fr: "la langue" },
  { de: "Kiefer", fr: "la mâchoire" },
  { de: "Kinn", fr: "le menton" },
  { de: "Hals", fr: "le cou" },
  { de: "Nacken", fr: "la nuque" },
  { de: "Kehle", fr: "la gorge" },
  { de: "Schulter", fr: "l’épaule" },
  { de: "Rücken", fr: "le dos" },
  { de: "Brust(korb)", fr: "la poitrine / le thorax" },
  { de: "Brustwarze", fr: "le mamelon" },
  { de: "Bauch", fr: "le ventre" },
  { de: "Taille", fr: "la taille" },
  { de: "Hüfte", fr: "la hanche" },
  { de: "Bauchnabel", fr: "le nombril" },
  { de: "Arm", fr: "le bras" },
  { de: "Ellbogen", fr: "le coude" },
  { de: "Handgelenk", fr: "le poignet" },
  { de: "Hand", fr: "la main" },
  { de: "Handfläche", fr: "la paume" },
  { de: "Finger", fr: "le doigt" },
  { de: "Fingernagel", fr: "l’ongle" },
  { de: "Daumen", fr: "le pouce" },
  { de: "Zeigefinger", fr: "l’index" },
  { de: "Mittelfinger", fr: "le majeur" },
  { de: "Ringfinger", fr: "l’annulaire" },
  { de: "kleiner Finger", fr: "l’auriculaire" },
  { de: "Bein", fr: "la jambe" },
  { de: "Oberschenkel", fr: "la cuisse" },
  { de: "Knie", fr: "le genou" },
  { de: "Wade", fr: "le mollet" },
  { de: "Knöchel", fr: "la cheville" },
  { de: "Fuß", fr: "le pied" },
  { de: "Ferse", fr: "le talon" },
  { de: "Fußsohle", fr: "la plante du pied" },
  { de: "Zeh", fr: "l’orteil" },
];

const normalizeFr = (s) => s.trim().replaceAll("’", "'").replaceAll("œ", "oe").replace(/\s+/g, " ").toLowerCase();
const normalizeDe = (s) => s.trim().replaceAll("ß", "ss").replace(/\s+/g, " ").toLowerCase();

const shuffle = (arr) => { const a = [...arr]; for (let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]];} return a; };
const makeOptions = (correct, pool, n=4) => shuffle([correct, ...shuffle(pool.filter(x=>x!==correct)).slice(0,n-1)]);
const keyOf = (entry) => entry.de;

export default function VokabelTrainerKoerperV2(){
  const [mode, setMode] = useState("mc");
  const [dir, setDir] = useState("de->fr");
  const [items, setItems] = useState(()=>shuffle(ENTRIES));
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [wasCorrect, setWasCorrect] = useState(null);
  const [input, setInput] = useState("");
  const [mistakes, setMistakes] = useState({}); // { [de]: count }
  const [showMistakes, setShowMistakes] = useState(false);

  const current = items[index];
  const q = dir === "de->fr" ? current.de : current.fr;
  const a = dir === "de->fr" ? current.fr : current.de;

  const options = useMemo(()=>{
    if (mode!=="mc") return [];
    const pool = dir === "de->fr" ? ENTRIES.map(e=>e.fr) : ENTRIES.map(e=>e.de);
    return makeOptions(a, pool, 4);
  },[mode,dir,a]);

  const total = items.length; const progress = Math.round((index/total)*100);
  const currentMistakeCount = mistakes[keyOf(current)] || 0;

  const registerMistake = ()=> setMistakes(m=>({ ...m, [keyOf(current)]: (m[keyOf(current)]||0)+1 }));

  const checkTyped = ()=>{
    let ok=false;
    if (dir==="de->fr"){ ok = normalizeFr(input)===normalizeFr(a); }
    else { ok = normalizeDe(input)===normalizeDe(a); }
    setAnswered(true); setWasCorrect(ok);
    if (ok) setScore(s=>s+1); else registerMistake();
  };

  const checkMC = (choice)=>{
    const ok = dir==="de->fr" ? (normalizeFr(choice)===normalizeFr(a)) : (normalizeDe(choice)===normalizeDe(a));
    setAnswered(true); setWasCorrect(ok);
    if (ok) setScore(s=>s+1); else registerMistake();
  };

  const next = ()=>{ const n=index+1; if(n<total){ setIndex(n); setAnswered(false); setWasCorrect(null); setInput(""); } };
  const restart = ()=>{ setItems(shuffle(ENTRIES)); setIndex(0); setScore(0); setAnswered(false); setWasCorrect(null); setInput(""); };
  const flipDir = ()=>{ setDir(d=>d==="de->fr"?"fr->de":"de->fr"); setIndex(0); setScore(0); setAnswered(false); setWasCorrect(null); setInput(""); setItems(shuffle(ENTRIES)); };
  const switchMode = ()=>{ setMode(m=>m==="mc"?"type":"mc"); setAnswered(false); setWasCorrect(null); setInput(""); };
  const finished = index>=total-1 && answered;

  const practiceMistakes = ()=>{
    const list = Object.entries(mistakes).filter(([,c])=>c>0).flatMap(([k,c])=>{
      const e = ENTRIES.find(x=>keyOf(x)===k); return Array(c).fill(e);
    });
    if (!list.length) return;
    setItems(shuffle(list)); setIndex(0); setScore(0); setAnswered(false); setWasCorrect(null); setInput("");
  };
  const resetMistakes = ()=> setMistakes({});

  return (
    <div className="min-h-screen w-full bg-white sm:bg-slate-50 p-4 sm:p-6">
      <div className="max-w-md mx-auto space-y-4">
        <div className="flex items-center justify-between">
          <div className="text-xl font-semibold">Körperteile Trainer</div>
          <div className="text-sm tabular-nums">{score}/{total}</div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <Button className="w-full" variant="secondary" onClick={switchMode}>
            {mode==="mc"? <Type className="h-4 w-4 mr-2"/> : <ListChecks className="h-4 w-4 mr-2"/>}
            {mode==="mc"? "Schreiben" : "Multiple Choice"}
          </Button>
          <Button className="w-full" variant="secondary" onClick={flipDir}>
            <Repeat className="h-4 w-4 mr-2"/>{dir==="de->fr"? "DE→FR" : "FR→DE"}
          </Button>
          <Button variant="secondary" onClick={restart}><Shuffle className="h-4 w-4 mr-2"/> Neu mischen</Button>
        </div>

        <Card className="rounded-2xl shadow-sm">
          <CardContent className="p-5 sm:p-6">
            <div className="flex items-center justify-between mb-3">
              <div className="text-sm text-slate-500">Frage {index+1} / {total}</div>
              <div className="flex items-center gap-2">
                <div className="text-xs text-slate-500 flex items-center"><BarChart3 className="h-3.5 w-3.5 mr-1"/>Fehler: <span className="ml-1 font-medium">{currentMistakeCount}</span></div>
                <div className="w-28 h-2 bg-slate-200 rounded-full overflow-hidden"><div className="h-full bg-slate-900" style={{width:`${progress}%`}}/></div>
              </div>
            </div>

            <motion.div initial={{opacity:0,y:6}} animate={{opacity:1,y:0}} className="text-2xl sm:text-3xl font-bold text-center leading-snug min-h-[3.5rem]">{q}</motion.div>

            {mode==="mc"? (
              <div className="mt-5 grid grid-cols-1 gap-3">
                {options.map(opt=>{
                  const isCorrect = dir==="de->fr" ? (normalizeFr(opt)===normalizeFr(a)) : (normalizeDe(opt)===normalizeDe(a));
                  return (
                    <Button key={opt} className={`h-14 text-base justify-start whitespace-normal py-3 px-4 rounded-2xl ${answered?(isCorrect?"ring-2 ring-green-600":"opacity-60"):""}`} variant="outline" disabled={answered} onClick={()=>checkMC(opt)}>{opt}</Button>
                  );
                })}
              </div>
            ) : (
              <div className="mt-5 space-y-3">
                <Input className="h-14 text-lg rounded-2xl" placeholder={dir==="de->fr"?"Antwort auf Französisch":"Antwort auf Deutsch"} value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>{ if(e.key==="Enter"&&!answered) checkTyped(); if(e.key==="Enter"&&answered) next(); }} autoFocus/>
                <div className="flex gap-2">
                  <Button className="flex-1 h-12" onClick={()=> answered? next(): checkTyped()}>{answered? (<><ChevronRight className="h-4 w-4 mr-2"/>Weiter</>):(<><Sparkles className="h-4 w-4 mr-2"/>Prüfen</>)}</Button>
                  <Button variant="secondary" className="h-12" onClick={restart}><RotateCcw className="h-4 w-4"/></Button>
                </div>
              </div>
            )}

            {answered && (<motion.div initial={{opacity:0}} animate={{opacity:1}} className="mt-4 text-center">{wasCorrect? (<div className="text-green-700 font-medium">Richtig</div>):(<div className="text-red-700 font-medium">Falsch • Korrekt: <span className="font-semibold">{a}</span></div>)}</motion.div>)}

            <div className="mt-4 flex items-center justify-between">
              <Button variant="ghost" disabled={index===0} onClick={()=>setIndex(i=>Math.max(0,i-1))}><ChevronLeft className="h-4 w-4 mr-2"/>Zurück</Button>
              {!finished? (<Button onClick={answered? next: ()=>{}} disabled={!answered}>Weiter <ChevronRight className="h-4 w-4 ml-2"/></Button>):(<Button onClick={restart}>Neu starten</Button>)}
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-2xl shadow-sm">
          <CardContent className="p-4 sm:p-5 space-y-3">
            <div className="flex items-center justify-between">
              <div className="text-sm font-medium flex items-center"><BookOpenCheck className="h-4 w-4 mr-2"/>Fehlertraining</div>
              <div className="text-sm text-slate-500">Gesamtfehler: {Object.values(mistakes).reduce((a,b)=>a+b,0)}</div>
            </div>
            <div className="flex flex-col gap-3">
              <Button className="w-full h-12" onClick={practiceMistakes} disabled={Object.keys(mistakes).length===0}><Eye className="h-4 w-4 mr-2"/>Nur Fehler üben</Button>
              <Button className="w-full h-12" variant="secondary" onClick={()=>setShowMistakes(v=>!v)}>{showMistakes?"Liste verbergen":"Fehlerliste zeigen"}</Button>
              <Button className="w-full h-12" variant="destructive" onClick={resetMistakes}>Zurücksetzen</Button>
            </div>
            {showMistakes && (
              <div className="max-h-56 overflow-auto border rounded-xl p-3 text-sm">
                {Object.entries(mistakes).length===0? (<div className="text-slate-500">Noch keine Fehler.</div>) : (
                  <ul className="space-y-2">
                    {Object.entries(mistakes).sort((a,b)=>b[1]-a[1]).map(([k,c])=>{
                      const e = ENTRIES.find(x=>keyOf(x)===k);
                      return (
                        <li key={k} className="flex items-center justify-between">
                          <div>
                            <div className="font-medium">{e.de}</div>
                            <div className="text-slate-500">{e.fr}</div>
                          </div>
                          <div className="px-2 py-1 rounded-lg bg-slate-200 text-slate-800 tabular-nums">{c}</div>
                        </li>
                      );
                    })}
                  </ul>
                )}
              </div>
            )}
            <div className="text-xs text-slate-500">"Nur Fehler üben" erstellt eine neue Session, in der jedes falsch beantwortete Wort so oft vorkommt wie seine Fehlerzahl.</div>
          </CardContent>
        </Card>

        <div className="text-xs text-slate-500 text-center leading-relaxed">Streng: Jeder Fehler ist falsch. Nur bei <span className="font-medium">deutscher</span> Eingabe gilt <span className="font-mono">ß ≡ ss</span>. Französisch braucht korrekte Akzente.</div>
      </div>
    </div>
  );
}
