export function isEmptyBody(body: string | undefined) {
	if (!body) return true;
	return !body.replace(/<!--[\s\S]*?-->/g, '').trim();
}

export function formatRange(start: string, end?: string, current?: boolean) {
	const label = (value: string) => {
		if (/^\d{4}-\d{2}$/.test(value)) {
			const [y, m] = value.split('-');
			const month = new Date(Number(y), Number(m) - 1).toLocaleString('en-US', { month: 'short' });
			return `${month} ${y}`;
		}
		return value;
	};
	if (current) return `${label(start)} – Present`;
	if (end) return `${label(start)} – ${label(end)}`;
	return label(start);
}

export function uniqueTags(entries: { data: { tags: string[] } }[]) {
	return [...new Set(entries.flatMap((e) => e.data.tags))].sort((a, b) => a.localeCompare(b));
}

export function formatWorkCategory(category: 'full-time' | 'extracurricular') {
	return category === 'extracurricular' ? 'Extracurricular' : 'Full-time';
}

export function readingTime(body: string | undefined) {
	if (!body) return '1 min read';
	const cleaned = body.replace(/<!--[\s\S]*?-->/g, '').replace(/[#*_`>\[\]()-]/g, ' ').trim();
	const words = cleaned ? cleaned.split(/\s+/).length : 0;
	const minutes = Math.max(1, Math.round(words / 220));
	return `${minutes} min read`;
}
