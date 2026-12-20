export default async function handler(request, response) {
    if (request.method !== 'GET') {
        response.setHeader('Allow', 'GET');
        return response.status(405).json({ error: 'Method not allowed' });
    }

    try {
        const githubResponse = await fetch(
            'https://github.com/users/foysalahamed2002/contributions',
            { headers: { 'User-Agent': 'portfolio-official' } },
        );

        if (!githubResponse.ok) {
            return response.status(githubResponse.status).json({ error: 'Unable to load GitHub contributions' });
        }

        const html = await githubResponse.text();
        const contributionMatch = html.match(
            /<h2[^>]*js-contribution-activity-description[^>]*>([\s\S]*?)<\/h2>/i,
        );
        const contributionCount = contributionMatch
            ? contributionMatch[1].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim()
            : '';

        const contributions = [];
        const tooltipMap = new Map();
        const tooltipPattern = /<tool-tip[^>]*for="([^"]+)"[^>]*>([\s\S]*?)<\/tool-tip>/gi;
        let tooltipMatch;

        while ((tooltipMatch = tooltipPattern.exec(html)) !== null) {
            tooltipMap.set(
                tooltipMatch[1],
                tooltipMatch[2].replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim(),
            );
        }

        const cellPattern = /<td[^>]*id="([^"]*contribution-day[^"]*)"[^>]*data-date="([^"]*)"[^>]*data-level="(\d)"[^>]*>/gi;
        let cellMatch;

        while ((cellMatch = cellPattern.exec(html)) !== null) {
            contributions.push({
                id: cellMatch[1],
                date: cellMatch[2],
                level: Number(cellMatch[3]),
                tooltip: tooltipMap.get(cellMatch[1]) || '',
            });
        }

        contributions.sort((a, b) => a.date.localeCompare(b.date));

        response.setHeader('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400');
        return response.status(200).json({
            contributionCount,
            contributions,
        });
    } catch {
        return response.status(502).json({ error: 'Unable to load GitHub contributions' });
    }
}
