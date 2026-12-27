import type { ReactNode } from "react";

/** Missing data is always named, never shown as zero. */
export function NotRecorded() {
  return <span className="whitespace-nowrap italic text-muted-foreground">Not recorded</span>;
}
export const orNotRecorded = (value: ReactNode) => (value === null || value === undefined || value === "" ? <NotRecorded /> : value);

export interface ReportColumn<T> {
  label: string;
  cell: (row: T) => ReactNode;
  align?: "right";
  /** On-screen controls that must not print. */
  screenOnly?: boolean;
}

/** Table on wide screens and paper; labelled rows on phones (see .report-table in styles.css). */
export function ReportTable<T>({ label, columns, rows, rowKey, empty, footer }: {
  label: string; columns: ReportColumn<T>[]; rows: T[]; rowKey: (row: T) => string; empty: string; footer?: ReactNode;
}) {
  if (!rows.length) return <p className="py-2 text-sm text-muted-foreground">{empty}</p>;
  const cls = (c: ReportColumn<T>) => [c.align === "right" ? "num" : "", c.screenOnly ? "no-print" : ""].join(" ").trim();
  return (
    <table className="report-table" aria-label={label}>
      <thead>
        <tr>{columns.map(c => <th key={c.label} scope="col" className={cls(c)}>{c.screenOnly ? <span className="sr-only">{c.label}</span> : c.label}</th>)}</tr>
      </thead>
      <tbody>
        {rows.map(r => (
          <tr key={rowKey(r)}>
            {columns.map(c => <td key={c.label} className={cls(c)} data-label={c.screenOnly ? "" : c.label}><span className="min-w-0 break-words">{c.cell(r)}</span></td>)}
          </tr>
        ))}
      </tbody>
      {footer && <tfoot>{footer}</tfoot>}
    </table>
  );
}

export function ReportSection({ title, note, action, children }: { title: string; note?: ReactNode; action?: ReactNode; children: ReactNode }) {
  return (
    <section className="report-section border-t border-border pt-5">
      <div className="mb-3 flex flex-wrap items-end justify-between gap-2">
        <div>
          <h2 className="text-lg font-semibold tracking-tight">{title}</h2>
          {note && <p className="mt-0.5 max-w-3xl text-sm text-muted-foreground">{note}</p>}
        </div>
        {action && <div className="no-print">{action}</div>}
      </div>
      {children}
    </section>
  );
}

/** Heading that only appears on paper. */
export function PrintHeading({ title, detail }: { title: string; detail: string }) {
  return (
    <div className="print-only hidden border-b border-border pb-2">
      <div className="text-xl font-bold">Camauto Rentals — {title}</div>
      <div>{detail}</div>
    </div>
  );
}

const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
export const usdOrMissing = (n: number | null | undefined) => (n === null || n === undefined ? <NotRecorded /> : usd.format(n));
