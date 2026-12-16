import debug from "debug";

export const log = debug("vrchat");

/**
 * Stands in for a secret in debug output.
 */
export const redacted = "[redacted]";

/**
 * Copies a value for a debug log, replacing each of the given properties with `[redacted]`.
 * A property that is `undefined` stays `undefined`, so the log still shows which ones were set.
 * Debug logs often end up in bug reports and CI output, so they should not hold credentials or session tokens.
 *
 * @param value - The value to copy. Arrays are copied item by item, and other non-objects are returned as they are.
 * @param keys - The names of the properties that hold secrets.
 * @returns A shallow copy of the value with those properties redacted.
 */
export function redact(value: unknown, keys: ReadonlyArray<string>): unknown {
	if (Array.isArray(value)) return value.map((item) => redact(item, keys));
	if (typeof value !== "object" || value === null) return value;

	return Object.fromEntries(
		Object
			.entries(value)
			.map(([key, entry]) => [key, entry !== undefined && keys.includes(key) ? redacted : entry])
	);
}
