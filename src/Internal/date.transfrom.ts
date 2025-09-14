import { DatePropertyValue } from "@notionhq/client/build/src/api-types";

export function transformValueDatePropertyValue(
	value?: DatePropertyValue
): Date | undefined {
	const {
		start
	} = value?.date ?? {};

	return start
		? new Date(start)
		: undefined;
}