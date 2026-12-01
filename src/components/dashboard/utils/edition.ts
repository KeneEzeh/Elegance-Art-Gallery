export type EditionInfo = {
	editionSize?: number;
	remaining?: number;
	soldOut?: boolean;
};

export const copiesLeft = (art: EditionInfo): number => {
	if (typeof art.remaining === "number") {
		return Math.max(0, art.remaining);
	}
	if (art.soldOut) {
		return 0;
	}
	return art.editionSize ?? 1;
};

export const isSoldOut = (art: EditionInfo): boolean => copiesLeft(art) <= 0;

export const editionLabel = (art: EditionInfo): string => {
	const size = art.editionSize ?? 1;
	const left = copiesLeft(art);
	if (left <= 0) {
		return size > 1 ? "Edition sold out" : "Original";
	}
	if (size <= 1) {
		return "Original";
	}
	return `${left} of ${size} remaining`;
};
