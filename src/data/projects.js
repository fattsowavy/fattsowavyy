// Add `demo`, `github`, and `image` (imported from src/assets/projects) when available.
export const projects = [
    {
        title: 'ICLabs Lab Chatbot',
        period: 'Aug 2025 – Present',
        description:
            'An information chatbot for the ICLabs computer laboratory at FIKOM UMI. It answers students’ questions about practicum schedules, labs and PC specs, rules, SOPs and assistants, using data synced hourly from the ICLabs API and typo-tolerant Indonesian keyword matching.',
        technologies: ['Python', 'FastAPI', 'RapidFuzz', 'Preact', 'TypeScript', 'Tailwind CSS'],
        demo: '',
        github: 'https://github.com/TUBES-CA-25/lab-chatbot',
        image: null,
    },
    {
        title: 'Laboratory Loan System',
        period: 'Jan 2026',
        description:
            'A web-based system that digitizes equipment and laboratory reservations, with modules for loan applications, approval, and usage monitoring.',
        technologies: ['PHP Native', 'MySQL', 'Bootstrap'],
        demo: 'https://iclabs.fikom.umi.ac.id/peminjaman-ruangan/',
        github: '',
        image: null,
    },
];
