import type { ReactNode } from 'react';
import { Code, Table, TableBody, TableCell, TableHead, TableRow } from 'kalki-ui';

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
  if (rows.length === 0) return null;

  return (
    <div tabIndex={0} role="region" aria-label={caption} className="api-table-region rounded-xl">
      <Table aria-label={caption}>
        <TableHead className="border-b border-border/80 bg-muted/50">
          <TableRow className="hover:bg-transparent">
            <TableCell isHeader scope="col">{nameHeader}</TableCell>
            <TableCell isHeader scope="col">Type</TableCell>
            <TableCell isHeader scope="col">Default</TableCell>
            <TableCell isHeader scope="col">Description</TableCell>
          </TableRow>
        </TableHead>
        <TableBody className="divide-y divide-border/70">
          {rows.map((row) => (
            <TableRow key={row.name} className="border-border/70">
              <TableCell isHeader scope="row" className="whitespace-nowrap font-mono text-[13px] font-semibold">
                {row.name}
              </TableCell>
              <TableCell>
                <Code variant="primary" size="sm" className="whitespace-normal break-words">
                  {row.type}
                </Code>
              </TableCell>
              <TableCell className="whitespace-nowrap font-mono text-[12px] text-muted-foreground">
                {row.default ?? '—'}
              </TableCell>
              <TableCell className="leading-relaxed text-muted-foreground">
                {row.description}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
