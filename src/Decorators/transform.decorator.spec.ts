import { Expose, plainToInstance, Transform } from "class-transformer";
import { TransformNotion } from "./transform.decorator";
import { NotionTypes } from "../Constants/default-notion-type.enum";

// Mocks for Notion property values
const numberValue = { id: "1", type: NotionTypes.Number, number: 123 };
const titleValue = { id: "2", type: NotionTypes.Title, title: [{ plain_text: "Title" }] };
const richTextValue = { id: "3", type: NotionTypes.RichText, rich_text: [{ plain_text: "Rich" }] };
const dateValue = { id: "4", type: NotionTypes.Date, date: { start: "2023-01-01T00:00:00.000Z" } };
const selectValue = { id: "5", type: NotionTypes.Select, select: { id: "s1", name: "Option", color: "default" } };

// Dummy class for select option
class SelectOptionTest {
	@Expose({ name: "id" })
	id!: string;

	@Expose({ name: "name" })
	name!: string;

	@Expose({ name: "color" })
	color!: string;
}

// Test class using the decorator
class TestClass {
	@Expose({ name: "number" })
	@TransformNotion<number>()
	number!: number;

	@Expose({ name: "title" })
	@TransformNotion<string>()
	title!: string;

	@Expose({ name: "richText" })
	@TransformNotion<string>()
	richText!: string;

	@Expose({ name: "date" })
	@TransformNotion<Date>()
	date!: Date;

	@Expose({ name: "select" })
	@TransformNotion(SelectOptionTest)
	select!: SelectOptionTest;
}

describe("TransformNotion", () => {
	it("transforms NumberPropertyValue correctly", () => {
		const obj = { number: numberValue };
		const instance = plainToInstance(TestClass, obj);
		expect(instance.number).toBe(123);
	});

	it("transforms TitleInputPropertyValue correctly", () => {
		const obj = { title: titleValue };
		const instance = plainToInstance(TestClass, obj);
		expect(instance.title).toBe("Title");
	});

	it("transforms RichTextInputPropertyValue correctly", () => {
		const obj = { richText: richTextValue };
		const instance = plainToInstance(TestClass, obj);
		expect(instance.richText).toBe("Rich");
	});

	it("transforms DatePropertyValue correctly", () => {
		const obj = { date: dateValue };
		const instance = plainToInstance(TestClass, obj);
		expect(instance.date).toEqual(new Date("2023-01-01T00:00:00.000Z"));
	});

	it("transforms SelectPropertyValue correctly", () => {
		const obj = { select: selectValue };
		const instance = plainToInstance(TestClass, obj);
		expect(instance.select).toBeInstanceOf(SelectOptionTest);
		expect(instance.select).toEqual({ id: "s1", name: "Option", color: "default" });
	});
});