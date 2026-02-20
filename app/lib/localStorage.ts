import { SavedList, SavedSearch, Note } from '@/app/types';

// --- Notes ---
export function getNotes(companyId: string): Note[] {
    if (typeof window === 'undefined') return [];
    try {
        const raw = localStorage.getItem(`notes_${companyId}`);
        return raw ? JSON.parse(raw) : [];
    } catch {
        return [];
    }
}

export function addNote(companyId: string, content: string): Note {
    const notes = getNotes(companyId);
    const note: Note = {
        id: crypto.randomUUID(),
        companyId,
        content,
        createdAt: new Date().toISOString(),
    };
    notes.unshift(note);
    localStorage.setItem(`notes_${companyId}`, JSON.stringify(notes));
    return note;
}

// --- Lists ---
export function getLists(): SavedList[] {
    if (typeof window === 'undefined') return [];
    try {
        const raw = localStorage.getItem('saved_lists');
        return raw ? JSON.parse(raw) : getDefaultLists();
    } catch {
        return getDefaultLists();
    }
}

function getDefaultLists(): SavedList[] {
    return [
        {
            id: 'list-1',
            name: 'AI/ML Watchlist',
            description: 'Top AI companies to track',
            companyIds: ['nebula-ai', 'scout-health'],
            createdAt: new Date(Date.now() - 7 * 86400000).toISOString(),
            updatedAt: new Date(Date.now() - 86400000).toISOString(),
            type: 'watchlist',
        },
        {
            id: 'list-2',
            name: 'Portfolio Candidates',
            description: 'Series A companies targeting',
            companyIds: ['finflow', 'growthbase', 'ecostruct'],
            createdAt: new Date(Date.now() - 14 * 86400000).toISOString(),
            updatedAt: new Date(Date.now() - 3 * 86400000).toISOString(),
            type: 'list',
        },
    ];
}

export function saveLists(lists: SavedList[]) {
    localStorage.setItem('saved_lists', JSON.stringify(lists));
}

export function createList(name: string, description: string): SavedList {
    const lists = getLists();
    const newList: SavedList = {
        id: `list-${crypto.randomUUID()}`,
        name,
        description,
        companyIds: [],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        type: 'list',
    };
    lists.push(newList);
    saveLists(lists);
    return newList;
}

export function addCompanyToList(listId: string, companyId: string) {
    const lists = getLists();
    const list = lists.find((l) => l.id === listId);
    if (list && !list.companyIds.includes(companyId)) {
        list.companyIds.push(companyId);
        list.updatedAt = new Date().toISOString();
        saveLists(lists);
    }
}

export function removeCompanyFromList(listId: string, companyId: string) {
    const lists = getLists();
    const list = lists.find((l) => l.id === listId);
    if (list) {
        list.companyIds = list.companyIds.filter((id) => id !== companyId);
        list.updatedAt = new Date().toISOString();
        saveLists(lists);
    }
}

export function isCompanySaved(companyId: string): boolean {
    if (typeof window === 'undefined') return false;
    const lists = getLists();
    return lists.some((l) => l.companyIds.includes(companyId));
}

// --- Saved Searches ---
export function getSavedSearches(): SavedSearch[] {
    if (typeof window === 'undefined') return [];
    try {
        const raw = localStorage.getItem('saved_searches');
        return raw ? JSON.parse(raw) : getDefaultSearches();
    } catch {
        return getDefaultSearches();
    }
}

function getDefaultSearches(): SavedSearch[] {
    return [
        {
            id: 'search-1',
            name: 'Series A Fintech',
            criteria: 'London • Pre-money > $10M',
            filters: { stage: ['Series A'], industry: ['Fintech'], location: 'London' },
            resultCount: 142,
            lastRun: new Date(Date.now() - 2 * 3600000).toISOString(),
            autoUpdate: true,
            createdAt: new Date(Date.now() - 30 * 86400000).toISOString(),
            heroImage: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=800&q=60',
        },
        {
            id: 'search-2',
            name: 'SaaS B2B > $5M ARR',
            criteria: 'Global • Bootstrapped',
            filters: { stage: ['Seed', 'Series A'], industry: ['SaaS'], minARR: 5000000 },
            resultCount: 86,
            lastRun: new Date(Date.now() - 86400000).toISOString(),
            autoUpdate: true,
            createdAt: new Date(Date.now() - 20 * 86400000).toISOString(),
        },
        {
            id: 'search-3',
            name: 'GenAI Healthcare',
            criteria: 'Europe • Seed Stage',
            filters: { stage: ['Seed'], industry: ['HealthTech', 'AI'] },
            resultCount: 45,
            lastRun: new Date(Date.now() - 7 * 86400000).toISOString(),
            autoUpdate: false,
            createdAt: new Date(Date.now() - 15 * 86400000).toISOString(),
        },
        {
            id: 'search-4',
            name: 'DeepTech Energy',
            criteria: 'USA • Research Phase',
            filters: { stage: ['Pre-Seed', 'Seed'], industry: ['CleanTech'] },
            resultCount: 308,
            lastRun: new Date(Date.now() - 14 * 86400000).toISOString(),
            autoUpdate: false,
            createdAt: new Date(Date.now() - 45 * 86400000).toISOString(),
        },
    ];
}

export function saveSearches(searches: SavedSearch[]) {
    localStorage.setItem('saved_searches', JSON.stringify(searches));
}

export function createSavedSearch(
    name: string,
    criteria: string,
    filters: Record<string, unknown>
): SavedSearch {
    const searches = getSavedSearches();
    const newSearch: SavedSearch = {
        id: `search-${crypto.randomUUID()}`,
        name,
        criteria,
        filters,
        resultCount: 0,
        lastRun: new Date().toISOString(),
        autoUpdate: false,
        createdAt: new Date().toISOString(),
    };
    searches.push(newSearch);
    saveSearches(searches);
    return newSearch;
}

// --- CSV Export ---
export function exportListToCSV(companies: { id: string; name: string; domain: string; industry: string[]; fundingStage: string }[]) {
    const headers = ['Name', 'Domain', 'Industry', 'Funding Stage'];
    const rows = companies.map((c) => [c.name, c.domain, c.industry.join(', '), c.fundingStage]);
    const csv = [headers, ...rows].map((r) => r.map((v) => `"${v}"`).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'companies.csv';
    a.click();
    URL.revokeObjectURL(url);
}
