import {
    DatePropertyValue,
    NumberPropertyValue,
    PropertyValueBase,
    RichTextInputPropertyValue,
    SelectPropertyValue,
    TitleInputPropertyValue,
} from '@notionhq/client/build/src/api-types';
import { ClassConstructor, Transform, TransformFnParams, TransformOptions } from 'class-transformer';

import { NotionTypes } from '../Constants/default-notion-type.enum';
import { transformValueDatePropertyValue } from '../Internal/date.transfrom';
import { transformValueNumberPropertyValue } from '../Internal/number.transform';
import { transformValueSelectProperty } from '../Internal/select.transform';
import { transformValueTitleInputPropertyValue } from '../Internal/title.transform';

export function TransformNotion<T = unknown>(
	clazz?: ClassConstructor<T>,
	options: TransformOptions = {},
): PropertyDecorator {
	const transformFn: (params: TransformFnParams) => any = (params: TransformFnParams) =>  {
		const value = (params.value ?? {}) as PropertyValueBase;

		switch (value.type) {
			case NotionTypes.Number:
				return transformValueNumberPropertyValue(value as NumberPropertyValue);
			
			case NotionTypes.Title:
				return transformValueTitleInputPropertyValue(value as TitleInputPropertyValue);

			case NotionTypes.RichText:
				return transformValueTitleInputPropertyValue(value as RichTextInputPropertyValue);

			case NotionTypes.Date:
				return transformValueDatePropertyValue(value as DatePropertyValue);

			case NotionTypes.Select:
				return transformValueSelectProperty<T>(
					value as SelectPropertyValue,
					clazz
				);

			default:
				break;
		}
	};

	return Transform(
		transformFn,
		options
	);
} 