export function formatNumber(value: string | number): string {
  return (Number(value) || 0).toLocaleString();
}
