// @noEmit: true

// https://github.com/microsoft/TypeScript/issues/65752

interface Pair<A, B> {
	readonly a: A;
	readonly b: B;
}

function f<T, U, E>(left: Pair<T, E>, right: Pair<U, E>): T | null {
	const ok: Pair<T | null, E> = left;
	const bad: Pair<T | null, E> = right; // Error
	return bad.a;
}

const n: number | null = f<number, string, boolean>(
	{ a: 1, b: true },
	{ a: "not a number", b: true }
);
if (n !== null) {
	n.toFixed(); // TypeError: n.toFixed is not a function
}

// // The reverse: a failure is reused too.
function g<T, U, E>(
	left: Pair<T, E>,
	right: Pair<U, E>,
	pick: { (p: Pair<T | null, E>): 1; (p: unknown): 2 },
): void {
	const two: 2 = pick(right);
	const one: 1 = pick(left);
}
