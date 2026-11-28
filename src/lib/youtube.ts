export function toYouTubeEmbed(url: string) {
	try {
		const u = new URL(url);
		if (u.hostname.includes('youtu.be')) {
			const id = u.pathname.replace('/', '');
			return id ? `https://www.youtube.com/embed/${id}` : url;
		}
		const id = u.searchParams.get('v');
		if (id) return `https://www.youtube.com/embed/${id}`;
		if (u.pathname.includes('/embed/')) return url;
	} catch {
		/* ignore */
	}
	return url;
}
