import type { ReactNode } from 'react';

export interface PropRow {
  name: string;
  type: string;
  default?: string;
  description: ReactNode;
}

export function PropTable({
  caption,
  rows,
  nameHeader = 'Name',
}: {
  caption: string;
  rows: PropRow[];
  nameHeader?: string;
}) {
  if (rows.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-border px-4 py-6 text-center text-sm text-muted-foreground">
        No matching entries for your filter.
      </div>
    );
  }

  return (
    <div
      className="api-table-wrap"
      tabIndex={0}
      role="region"
      aria-label={caption}
    >
      <table className="api-table">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr>
            <th scope="col">{nameHeader}</th>
            <th scope="col">Type</th>
            <th scope="col">Default</th>
            <th scope="col">Description</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.name}>
              <th scope="row">{row.name}</th>
              <td data-label="Type">
                <code className="inline-block max-w-[16rem] whitespace-pre-wrap break-words rounded-md bg-[var(--brand-soft)] px-1.5 py-0.5 font-mono text-[11.5px] text-[var(--brand-fg)]">
                  {row.type}
                </code>
              </td>
              <td data-label="Default" className="font-mono text-[12px] text-muted-foreground">
                {row.default ?? '—'}
              </td>
              <td data-label="Description" className="leading-relaxed text-muted-foreground">
                {row.description}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
