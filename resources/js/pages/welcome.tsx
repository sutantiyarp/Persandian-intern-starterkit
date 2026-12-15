import { AchievementSection } from '@/components/AchievementSection';
import { CsirtWebinarSection } from '@/components/CsirtWebinarSection';
import { DiskominfoGuideModal } from '@/components/DiskominfoGuideModal';
import { DiskominfoSection } from '@/components/DiskominfoSection';
import { Footer } from '@/components/Footer';
import { HeroSection } from '@/components/HeroSection';
import { LaravelSetupGuideModal } from '@/components/LaravelSetupGuideModal';
import { Navbar } from '@/components/Navbar';
import { PersandianServicesSection } from '@/components/PersandianServicesSection';
import { RegulationSection } from '@/components/RegulationSection';
import {
    type Achievement,
    type InternshipGuideSection,
    type InternshipSchedule,
    type PersandianServicesContent,
    type PortalLayoutContent,
    type Regulation,
} from '@/types';
import { useState } from 'react';

interface WelcomeProps {
    persandianServices: PersandianServicesContent;
    internshipSchedule: InternshipSchedule;
    portalLayout: PortalLayoutContent;
    logoUrl?: string | null;
    webinarEditionCount?: number;
    achievements?: Achievement[];
    regulations?: Regulation[];
    internshipGuidelines?: InternshipGuideSection[];
}

export default function Welcome({
    persandianServices,
    internshipSchedule,
    portalLayout,
    logoUrl,
    webinarEditionCount,
    achievements = [],
    regulations = [],
    internshipGuidelines = [],
}: WelcomeProps) {
    const [isLaravelGuideOpen, setIsLaravelGuideOpen] = useState(false);
    const [isGuideOpen, setIsGuideOpen] = useState(false);
    return (
        <div className="portal-page relative min-h-screen bg-[#0a122a] [overflow-wrap:anywhere] text-[#dbe1ff] selection:bg-cyan-500/30 selection:text-cyan-200">
            {/* Background Subtle Cyber Grid Matrix */}
            <div className="pointer-events-none fixed inset-0 bg-[linear-gradient(to_right,rgba(56,189,248,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(56,189,248,0.03)_1px,transparent_1px)] bg-[size:48px_48px]" />

            {/* Top Navigation */}
            <Navbar
                content={portalLayout}
                logoUrl={logoUrl}
                onOpenLaravelGuide={() => setIsLaravelGuideOpen(true)}
                onOpenGuide={() => setIsGuideOpen(true)}
            />

            {/* Main Content Layout */}
            <main className="relative">
                {/* 1. Hero Onboarding Section */}
                <HeroSection webinarEditionCount={webinarEditionCount} />

                {/* 2. Diskominfo Jatim Institutional Overview & Tabs */}
                <DiskominfoSection />

                {/* 3. Tugas, Fungsi & Layanan Bidang Persandian */}
                <PersandianServicesSection content={persandianServices} />

                {/* 4. Jatim-CSIRT & Arsip Bedah Ruang Siber */}
                <CsirtWebinarSection />

                {/* 5. Regulasi SOTK & Kebijakan Keamanan Siber */}
                <RegulationSection regulations={regulations} />

                {/* 6. Berita & Prestasi Bidang Persandian */}
                <AchievementSection achievements={achievements} />
            </main>

            {/* Footer */}
            <Footer content={portalLayout} logoUrl={logoUrl} />

            {/* Modals & Dialogs */}
            <LaravelSetupGuideModal isOpen={isLaravelGuideOpen} onClose={() => setIsLaravelGuideOpen(false)} />
            <DiskominfoGuideModal
                schedule={internshipSchedule}
                isOpen={isGuideOpen}
                onClose={() => setIsGuideOpen(false)}
                guidelines={internshipGuidelines}
            />
        </div>
    );
}
