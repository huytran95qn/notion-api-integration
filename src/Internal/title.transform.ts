import { RichTextInputPropertyValue, TitleInputPropertyValue } from "@notionhq/client/build/src/api-types";

export function transformValueTitleInputPropertyValue(
	value: TitleInputPropertyValue | RichTextInputPropertyValue
): string {
	const items = "rich_text" in value
		? value.rich_text
		: value.title;

	return items.reduce((acc, cur) => {
		acc += (cur.plain_text ?? "")
		return acc;
	}, "");
}