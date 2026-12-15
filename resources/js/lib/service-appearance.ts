import { Bell, BookOpen, FileText, Globe, Headphones, Lock, Network, Server, Settings, Shield, Users, Zap } from 'lucide-react';

export const serviceIconOptions = [
    { value: 'Shield', label: 'Perisai', icon: Shield },
    { value: 'Lock', label: 'Gembok', icon: Lock },
    { value: 'Zap', label: 'Petir', icon: Zap },
    { value: 'FileText', label: 'Dokumen', icon: FileText },
    { value: 'Users', label: 'Pengguna', icon: Users },
    { value: 'Globe', label: 'Internet', icon: Globe },
    { value: 'Server', label: 'Server', icon: Server },
    { value: 'Network', label: 'Jaringan', icon: Network },
    { value: 'BookOpen', label: 'Buku', icon: BookOpen },
    { value: 'Settings', label: 'Pengaturan', icon: Settings },
    { value: 'Bell', label: 'Pemberitahuan', icon: Bell },
    { value: 'Headphones', label: 'Bantuan', icon: Headphones },
] as const;

export const serviceColorOptions = [
    {
        value: 'cyan',
        label: 'Sian',
        dot: 'bg-cyan-400',
        icon: 'border-cyan-500/40 bg-cyan-950/80 text-cyan-400 shadow-[0_0_12px_rgba(56,189,248,0.2)]',
        footer: 'text-cyan-400/90',
    },
    {
        value: 'blue',
        label: 'Biru',
        dot: 'bg-blue-400',
        icon: 'border-blue-500/40 bg-blue-950/80 text-blue-400 shadow-[0_0_12px_rgba(59,130,246,0.2)]',
        footer: 'text-blue-400/90',
    },
    {
        value: 'amber',
        label: 'Kuning',
        dot: 'bg-amber-400',
        icon: 'border-amber-500/40 bg-amber-950/80 text-amber-400 shadow-[0_0_12px_rgba(245,158,11,0.2)]',
        footer: 'text-amber-400/90',
    },
    {
        value: 'emerald',
        label: 'Hijau',
        dot: 'bg-emerald-400',
        icon: 'border-emerald-500/40 bg-emerald-950/80 text-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.2)]',
        footer: 'text-emerald-400/90',
    },
    {
        value: 'violet',
        label: 'Ungu',
        dot: 'bg-violet-400',
        icon: 'border-violet-500/40 bg-violet-950/80 text-violet-400 shadow-[0_0_12px_rgba(167,139,250,0.2)]',
        footer: 'text-violet-400/90',
    },
    {
        value: 'rose',
        label: 'Merah Muda',
        dot: 'bg-rose-400',
        icon: 'border-rose-500/40 bg-rose-950/80 text-rose-400 shadow-[0_0_12px_rgba(251,113,133,0.2)]',
        footer: 'text-rose-400/90',
    },
    {
        value: 'orange',
        label: 'Oranye',
        dot: 'bg-orange-400',
        icon: 'border-orange-500/40 bg-orange-950/80 text-orange-400 shadow-[0_0_12px_rgba(251,146,60,0.2)]',
        footer: 'text-orange-400/90',
    },
    {
        value: 'slate',
        label: 'Abu-abu',
        dot: 'bg-slate-400',
        icon: 'border-slate-500/40 bg-slate-800/80 text-slate-300 shadow-[0_0_12px_rgba(148,163,184,0.2)]',
        footer: 'text-slate-300/90',
    },
] as const;
