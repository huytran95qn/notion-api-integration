import { TitleInputPropertyValue } from '@notionhq/client/build/src/api-types';
import { transformValueTitleInputPropertyValue } from './title.transform';

describe('transformValueTitleInputPropertyValue', () => {
  it('should return the plain text of the first title part', () => {
    const value: TitleInputPropertyValue = {
      id: "test-id",
      type: "title",
      title: [
        {
          type: "text",
          text: { content: "Hello", link: undefined },
          plain_text: "Hello",
          href: undefined
        }
      ]
    };
    expect(transformValueTitleInputPropertyValue(value)).toBe("Hello");
  });

  it('should return empty string if title array is empty', () => {
    const value: TitleInputPropertyValue = {
      id: "test-id",
      type: "title",
      title: []
    };
    expect(transformValueTitleInputPropertyValue(value)).toBe("");
  });

  it('should concatenate multiple title parts', () => {
    const value: TitleInputPropertyValue = {
      id: "test-id",
      type: "title",
      title: [
        { type: "text", text: { content: "Hello", link: undefined }, plain_text: "Hello", href: undefined },
        { type: "text", text: { content: " World", link: undefined }, plain_text: " World", href: undefined }
      ]
    };
    expect(transformValueTitleInputPropertyValue(value)).toBe("Hello World");
  });
});