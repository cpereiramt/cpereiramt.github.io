'use client';
import { useEffect, useState } from 'react';
import { Monitor, Moon, Sun } from 'lucide-react';
type Theme = 'system' | 'dark' | 'light';
const key = 'portfolio-theme';
function apply(theme: Theme){ if(theme==='system')document.documentElement.removeAttribute('data-theme'); else document.documentElement.dataset.theme=theme; }
export default function ThemeToggle(){
 const [theme,setTheme]=useState<Theme>('system');
 useEffect(()=>{try{const saved=localStorage.getItem(key);if(saved==='light'||saved==='dark'||saved==='system'){setTheme(saved);apply(saved);}}catch{}},[]);
 const Icon=theme==='dark'?Moon:theme==='light'?Sun:Monitor;
 const next=theme==='system'?'light':theme==='light'?'dark':'system';
 return <button type="button" className="theme-toggle" aria-label={'Current theme: '+theme+'. Switch to '+next} title={'Theme: '+theme} onClick={()=>{setTheme(next);apply(next);try{localStorage.setItem(key,next)}catch{}}}><Icon size={18} aria-hidden="true"/><span>{theme}</span></button>;
}
