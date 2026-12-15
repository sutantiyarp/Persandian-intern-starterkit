import {
    BookOpen,
    ClipboardList,
    Clock,
    FileCheck,
    FileText,
    GraduationCap,
    Info,
    ListChecks,
    PenLine,
    ShieldCheck,
    Users,
    type LucideIcon,
} from 'lucide-react';

const icons: Record<string, LucideIcon> = {
    'clipboard-list': ClipboardList,
    'book-open': BookOpen,
    'file-text': FileText,
    'list-checks': ListChecks,
    'graduation-cap': GraduationCap,
    'shield-check': ShieldCheck,
    clock: Clock,
    info: Info,
    users: Users,
    'pen-line': PenLine,
    'file-check': FileCheck,
};

export function GuideIcon({ name, className = 'size-4 shrink-0 text-cyan-400' }: { name: string; className?: string }) {
    if (name === 'none') return null;
    const Icon = icons[name] ?? ClipboardList;
    return <Icon aria-hidden="true" className={className} />;
}
