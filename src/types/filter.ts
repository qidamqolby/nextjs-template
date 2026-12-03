export type FilterValue = string | number | boolean | undefined;

export type Filter = {
  key?: string;
  startDate?: string;
  endDate?: string;
  column?: string;
  direction?: "asc" | "desc";
  currentPath?: string;
  [key: string]: FilterValue;
};
