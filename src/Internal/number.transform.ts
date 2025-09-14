import { NumberPropertyValue } from "@notionhq/client/build/src/api-types";

export function transformValueNumberPropertyValue(value: NumberPropertyValue): number {
	return value.number;
}