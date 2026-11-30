export type Page<T> = {
  content: T[];
  empty: boolean;
  first: boolean;
  last: boolean;
  number: number;
  number_of_elements: number;
  size: number;
  total_elements: number;
  total_pages: number;
};

export type PageParams = {
  page?: number;
  size?: number;
  sort?: string;
};