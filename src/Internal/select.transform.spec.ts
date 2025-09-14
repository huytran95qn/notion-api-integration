import { SelectOption, SelectPropertyValue } from "@notionhq/client/build/src/api-types";
import { transformValueSelectProperty } from "./select.transform";
import { Expose } from 'class-transformer';

class SelectOptionTest {
	@Expose({ name: "id" })
	id: string = "";

	@Expose({ name: "name" })
	name: string = "";

	@Expose({ name: "color" })
	color: string = "";
}

describe('transformValueSelectPropertyValue', () => {
	it('should return the selected option name', () => {
		const select: SelectOption = { id: "option-id", name: "Option 1", color: "default" };
		const value: SelectPropertyValue = {
			id: "test-id",
			type: "select",
			select
		};
		const transformValue = transformValueSelectProperty(value, SelectOptionTest);
		expect(transformValue).toBeInstanceOf(SelectOptionTest);
		expect(transformValue).toEqual({ id: "option-id", name: "Option 1", color: "default" });
	});

	it('should throw an error if value is not a SelectPropertyValue', () => {
        expect(() => transformValueSelectProperty({
			type: "select",
			select: undefined as unknown as SelectOption,
			id: ""
		})).toThrow();
    });
});