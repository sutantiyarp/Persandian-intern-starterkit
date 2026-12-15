export interface StatMetric {
    id: string;
    value: string;
    label: string;
}

export type InternshipGuideItem = {
    title?: string | null;
    text: string;
    link_label?: string | null;
    link_url?: string | null;
};

export type InternshipGuideSection = {
    id: string;
    layout?: 'text' | 'boxes';
    title: string;
    icon: string;
    items: InternshipGuideItem[];
};

export interface SubTabContent {
    id: string;
    label: string;
    badge: string;
    title: string;
    description: string;
    highlights: string[];
    graphicTitle: string;
    graphicSubtitle?: string;
    backgroundImage?: string;
}

export type PersandianCard = {
    id: string;
    category: string;
    subtitle?: string | null;
    iconName: 'Shield' | 'Lock' | 'Zap' | 'FileText' | 'Users' | 'Globe' | 'Server' | 'Network' | 'BookOpen' | 'Settings' | 'Bell' | 'Headphones';
    accentColor: 'cyan' | 'blue' | 'amber' | 'emerald' | 'violet' | 'rose' | 'orange' | 'slate';
    items: {
        title?: string | null;
        description: string;
    }[];
    footerRef?: string | null;
};

export type PersandianServicesContent = {
    badge: string;
    title: string;
    description: string;
    cards: PersandianCard[];
};

export interface WebinarEpisode {
    id: string;
    editionRoman: string;
    title: string;
    date: string;
    theme: string;
    speaker: string;
    mc: string;
    moderator: string;
    coreNote: string;
    thumbnailUrl: string;
    recordingUrl?: string;
    materialsUrl?: string;
    certificateUrl?: string;
    topics?: string[];
}

export interface Regulation {
    id: number;
    badge: string;
    file_meta: string | null;
    title: string;
    description: string;
    key_points_title: string | null;
    key_points: string[];
    download_label: string;
    file_url: string;
    is_regional: boolean;
    sort_order: number;
}

export interface Achievement {
    id: number;
    image_url: string;
    image_urls?: string[] | null;
    description: string;
    posted_at: string;
}
export type InternshipScheduleDay = { day: string; dayIndex: number; time: string; isWfh: boolean };
export type InternshipSchedule = {
    eyebrow: string;
    title: string;
    schedule_title: string;
    icon: string;
    today_label: string;
    days: InternshipScheduleDay[];
};
export type PortalLink = { label: string; url: string };
export type PortalLayoutContent = {
    use_logo: boolean;
    logo_url: string | null;
    brand: string;
    badge: string;
    guide_label: string;
    header_links: PortalLink[];
    description: string;
    copyright: string;
    quick_title: string;
    quick_links: PortalLink[];
    references_title: string;
    reference_links: PortalLink[];
    contact_title: string;
    email_label: string;
    email: string;
    phone_label: string;
    phone: string;
    address: string;
};
