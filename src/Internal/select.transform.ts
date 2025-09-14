import { SelectPropertyValue } from "@notionhq/client/build/src/api-types";
import { ClassConstructor, plainToClass } from "class-transformer";

export function transformValueSelectProperty<T>(
	value: SelectPropertyValue,
	clazz?: ClassConstructor<T>
): T {
	if (clazz) {
		return plainToClass(
			clazz,
			value.select
		);
	}

	throw Error("Parse data error");
}