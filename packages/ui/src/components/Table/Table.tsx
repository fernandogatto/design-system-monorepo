import { useMemo, useState } from "react";
import type { ReactNode } from "react";
import { ChevronDownIcon } from "@ds/icons";
import "./Table.css";

export interface TableColumn<T> {
  key: string;
  header: string;
  /** Renderiza o conteúdo da célula; recebe a linha inteira. */
  render?: (row: T) => ReactNode;
  sortable?: boolean;
  /** Função de comparação usada quando sortable é true. */
  sortFn?: (a: T, b: T) => number;
}

export interface TableProps<T> {
  columns: TableColumn<T>[];
  data: T[];
  /** Chave única de cada linha, usada como React key. */
  rowKey: (row: T) => string;
  emptyMessage?: string;
}

type SortState = { key: string; direction: "asc" | "desc" } | null;

export function Table<T>({ columns, data, rowKey, emptyMessage = "Nenhum registro encontrado" }: TableProps<T>) {
  const [sort, setSort] = useState<SortState>(null);

  const sortedData = useMemo(() => {
    if (!sort) return data;
    const column = columns.find((c) => c.key === sort.key);
    if (!column?.sortFn) return data;
    const sorted = [...data].sort(column.sortFn);
    return sort.direction === "asc" ? sorted : sorted.reverse();
  }, [data, sort, columns]);

  function toggleSort(column: TableColumn<T>) {
    if (!column.sortable) return;
    setSort((prev) => {
      if (prev?.key !== column.key) return { key: column.key, direction: "asc" };
      if (prev.direction === "asc") return { key: column.key, direction: "desc" };
      return null;
    });
  }

  return (
    <div className="ds-table-wrapper">
      <table className="ds-table">
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column.key}>
                {column.sortable ? (
                  <button
                    type="button"
                    className="ds-table__sort-button"
                    onClick={() => toggleSort(column)}
                  >
                    {column.header}
                    <ChevronDownIcon
                      size={14}
                      className={[
                        "ds-table__sort-icon",
                        sort?.key === column.key ? `ds-table__sort-icon--${sort.direction}` : "",
                      ]
                        .filter(Boolean)
                        .join(" ")}
                    />
                  </button>
                ) : (
                  column.header
                )}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sortedData.length === 0 && (
            <tr>
              <td className="ds-table__empty" colSpan={columns.length}>
                {emptyMessage}
              </td>
            </tr>
          )}
          {sortedData.map((row) => (
            <tr key={rowKey(row)}>
              {columns.map((column) => (
                <td key={column.key}>
                  {column.render ? column.render(row) : String((row as Record<string, unknown>)[column.key] ?? "")}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
