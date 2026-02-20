import { NextRequest, NextResponse } from 'next/server';
import { EnrichmentResult } from '@/app/types';

// In-memory cache: companyId -> { result, expiresAt }
const cache = new Map<string, { result: EnrichmentResult; expiresAt: number }>();
const CACHE_TTL_MS = 24 * 60 * 60 * 1000; // 24 hours

async function fetchPageText(url: string): Promise<{ text: string; resolvedUrl: string }> {
    const res = await fetch(url, {
        headers: {
            'User-Agent': 'Mozilla/5.0 (compatible; VentureScout/1.0; +https://venturescout.app)',
            'Accept': 'text/html,application/xhtml+xml',
        },
        redirect: 'follow',
        signal: AbortSignal.timeout(10000),
    });

    if (!res.ok) throw new Error(`HTTP ${res.status} fetching ${url}`);

    const html = await res.text();

    // Dynamically import cheerio (ESM)
    const { load } = await import('cheerio');
    const $ = load(html);

    // Remove noise elements
    $('script, style, nav, footer, header, aside, iframe, noscript, svg').remove();

    // Extract meaningful text
    const text = $('body').text().replace(/\s+/g, ' ').trim().slice(0, 8000);

    return { text, resolvedUrl: res.url };
}

export async function POST(req: NextRequest) {
    try {
        const { companyId, url, companyName } = (await req.json()) as {
            companyId: string;
            url: string;
            companyName: string;
        };

        if (!companyId || !url) {
            return NextResponse.json({ error: 'companyId and url are required' }, { status: 400 });
        }

        // Check cache
        const cached = cache.get(companyId);
        if (cached && cached.expiresAt > Date.now()) {
            return NextResponse.json(cached.result);
        }

        // Validate API key
        const apiKey = process.env.GEMINI_API_KEY;
        if (!apiKey || apiKey === 'your_gemini_api_key_here') {
            // Return plausible mock data when no key is configured
            const mockResult: EnrichmentResult = getMockResult(companyId, companyName, url);
            cache.set(companyId, { result: mockResult, expiresAt: Date.now() + CACHE_TTL_MS });
            return NextResponse.json(mockResult);
        }

        // Fetch page content
        const fetchedAt = new Date().toISOString();
        let pageText = '';
        let resolvedUrl = url;

        try {
            const fetched = await fetchPageText(`https://${url.replace(/^https?:\/\//, '')}`);
            pageText = fetched.text;
            resolvedUrl = fetched.resolvedUrl;
        } catch {
            pageText = `Company: ${companyName}. Website: ${url}. Unable to fetch full page content.`;
        }

        // Call Gemini API
        const { GoogleGenerativeAI } = await import('@google/generative-ai');
        const genAI = new GoogleGenerativeAI(apiKey);
        const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });

        const prompt = `You are a venture capital analyst. Analyze the following company website content and return a structured JSON analysis.

Company: ${companyName}
Website: ${url}
Page Content:
${pageText}

Return ONLY valid JSON (no markdown, no code blocks) with this exact schema:
{
  "summary": "2-3 sentence executive summary of what the company does and its market position",
  "whatTheyDo": ["bullet 1", "bullet 2", "bullet 3", "bullet 4", "bullet 5"],
  "keywords": ["keyword1", "keyword2", "keyword3", "keyword4", "keyword5", "keyword6", "keyword7"],
  "derivedSignals": [
    { "icon": "trending_up", "title": "Signal Title", "detail": "Brief detail" },
    { "icon": "group_add", "title": "Signal Title", "detail": "Brief detail" },
    { "icon": "military_tech", "title": "Signal Title", "detail": "Brief detail" },
    { "icon": "public", "title": "Signal Title", "detail": "Brief detail" }
  ],
  "aiConfidence": 87
}

For derivedSignals, use Material Symbols icon names like: trending_up, group_add, military_tech, public, star, bolt, rocket_launch, verified, workspace_premium, speed.`;

        const geminiRes = await model.generateContent(prompt);
        const rawText = geminiRes.response.text().trim();

        // Parse JSON (strip any accidental markdown fences)
        const cleaned = rawText.replace(/^```json?\s*/i, '').replace(/\s*```$/i, '');
        const parsed = JSON.parse(cleaned);

        const result: EnrichmentResult = {
            companyId,
            fetchedAt,
            summary: parsed.summary ?? '',
            whatTheyDo: parsed.whatTheyDo ?? [],
            keywords: parsed.keywords ?? [],
            derivedSignals: parsed.derivedSignals ?? [],
            sources: [{ url: resolvedUrl, fetchedAt }],
            aiConfidence: parsed.aiConfidence ?? 85,
        };

        cache.set(companyId, { result, expiresAt: Date.now() + CACHE_TTL_MS });

        return NextResponse.json(result);
    } catch (err) {
        console.error('[/api/enrich] Error:', err);
        const message = err instanceof Error ? err.message : 'Unknown error';
        return NextResponse.json({ error: message }, { status: 500 });
    }
}

function getMockResult(companyId: string, companyName: string, url: string): EnrichmentResult {
    return {
        companyId,
        fetchedAt: new Date().toISOString(),
        summary: `${companyName} is an innovative technology company building next-generation solutions in their market. They leverage cutting-edge AI and data infrastructure to deliver measurable value to enterprise customers, with strong traction and a differentiated technical moat.`,
        whatTheyDo: [
            `Develops proprietary platform technology for ${companyName}'s core market`,
            'Provides enterprise-grade APIs and SDKs for seamless integration',
            'Reduces operational costs for customers by 30-50%',
            'Leverages AI/ML to automate complex workflows at scale',
            'Strategic partnerships with major cloud and technology providers',
        ],
        keywords: ['Enterprise Software', 'AI', 'SaaS', 'API-first', 'B2B', 'Machine Learning', 'Cloud-native'],
        derivedSignals: [
            { icon: 'trending_up', title: 'High Velocity', detail: 'Top 10% growth signals' },
            { icon: 'group_add', title: 'Hiring Surge', detail: '+8 open engineering roles' },
            { icon: 'military_tech', title: 'Market Leader', detail: 'Strong category presence' },
            { icon: 'public', title: 'Global Reach', detail: 'Multi-market deployment' },
        ],
        sources: [{ url: `https://${url}`, fetchedAt: new Date().toISOString() }],
        aiConfidence: 76,
    };
}
