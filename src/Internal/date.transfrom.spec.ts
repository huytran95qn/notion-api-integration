import { transformValueDatePropertyValue } from './date.transfrom';
import type { DatePropertyValue } from "@notionhq/client/build/src/api-types";

describe('transformValueDatePropertyValue', () => {
	it('should return a Date object when start is provided', () => {
		const startDate = '2023-09-14T12:00:00.000Z'
		const value: DatePropertyValue = {
			id: 'test',
			type: 'date',
			date: {
				start: startDate,
				end: undefined
			}
		};
		const result = transformValueDatePropertyValue(value);
		expect(result).toBeInstanceOf(Date);
		expect(result?.toISOString()).toBe(startDate);
	});

	it('should return undefined when value is undefined', () => {
		const result = transformValueDatePropertyValue(undefined);
		expect(result).toBeUndefined();
	});

	it('should return undefined when date is undefined', () => {
		const value: DatePropertyValue = {
			id: 'test',
			type: 'date',
			date: undefined as unknown
		} as DatePropertyValue;
		const result = transformValueDatePropertyValue(value);
		expect(result).toBeUndefined();
	});

	it('should return undefined when start is undefined', () => {
		const value = {
			id: 'test',
			type: 'date',
			date: {
				start: undefined as unknown,
				end: null as unknown,
				time_zone: null as unknown,
			}
		} as DatePropertyValue;
		const result = transformValueDatePropertyValue(value);
		expect(result).toBeUndefined();
	});
});