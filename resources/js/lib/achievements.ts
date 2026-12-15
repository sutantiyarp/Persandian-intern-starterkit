const postingDateFormatter = new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
});

export function formatPostingDate(date: string): string {
    const postingDate = new Date(`${date}T00:00:00Z`);
    return Number.isNaN(postingDate.getTime()) ? 'Tanggal Postingan' : postingDateFormatter.format(postingDate);
}
