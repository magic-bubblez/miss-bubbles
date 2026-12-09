/** YYYY-MM-DD, the date format shown everywhere on the site. */
export const isoDate = (date: Date): string => date.toISOString().slice(0, 10);
