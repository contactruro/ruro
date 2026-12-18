export type Book = {
  slug: string;
  name: string;
  kind: string;
  domain: string;
  url: string;
  image: string;
  imageAlt: string;
  /** Left page, first spread: labelled paragraphs. */
  front: { label: string; text: string }[];
  /** Left page, second spread. */
  backTitle: string;
  back: string[];
  note?: string;
};
