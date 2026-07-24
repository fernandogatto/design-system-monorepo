import { useCallback, useId, useRef, useState } from "react";
import { UploadIcon, FileIcon, TrashIcon } from "@ds/icons";
import "./Upload.css";

export interface UploadFileItem {
  id: string;
  file: File;
}

export interface UploadProps {
  /** Chamado sempre que a lista de arquivos muda. */
  onFilesChange?: (files: File[]) => void;
  /** Tipos aceitos, ex: "image/*,.pdf". */
  accept?: string;
  /** Permite múltiplos arquivos. @default true */
  multiple?: boolean;
  /** Tamanho máximo por arquivo, em bytes. */
  maxSizeBytes?: number;
  label?: string;
}

function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function Upload({
  onFilesChange,
  accept,
  multiple = true,
  maxSizeBytes,
  label = "Arraste arquivos aqui ou clique para selecionar",
}: UploadProps) {
  const [items, setItems] = useState<UploadFileItem[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const inputId = useId();

  const addFiles = useCallback(
    (fileList: FileList | null) => {
      if (!fileList) return;
      const incoming = Array.from(fileList);

      if (maxSizeBytes) {
        const tooLarge = incoming.find((f) => f.size > maxSizeBytes);
        if (tooLarge) {
          setError(`"${tooLarge.name}" excede o tamanho máximo de ${formatBytes(maxSizeBytes)}`);
          return;
        }
      }
      setError(null);

      setItems((prev) => {
        const next = multiple
          ? [...prev, ...incoming.map((file) => ({ id: `${file.name}-${file.size}-${Math.random()}`, file }))]
          : incoming.slice(0, 1).map((file) => ({ id: `${file.name}-${file.size}-${Math.random()}`, file }));
        onFilesChange?.(next.map((i) => i.file));
        return next;
      });
    },
    [maxSizeBytes, multiple, onFilesChange]
  );

  function removeFile(id: string) {
    setItems((prev) => {
      const next = prev.filter((i) => i.id !== id);
      onFilesChange?.(next.map((i) => i.file));
      return next;
    });
  }

  return (
    <div className="ds-upload">
      <label
        htmlFor={inputId}
        className={["ds-upload__dropzone", isDragging ? "ds-upload__dropzone--dragging" : ""]
          .filter(Boolean)
          .join(" ")}
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setIsDragging(false);
          addFiles(e.dataTransfer.files);
        }}
      >
        <UploadIcon size={24} />
        <span>{label}</span>
        <input
          ref={inputRef}
          id={inputId}
          type="file"
          accept={accept}
          multiple={multiple}
          className="ds-upload__input"
          onChange={(e) => addFiles(e.target.files)}
        />
      </label>

      {error && <p className="ds-upload__error">{error}</p>}

      {items.length > 0 && (
        <ul className="ds-upload__list">
          {items.map((item) => (
            <li key={item.id} className="ds-upload__item">
              <FileIcon size={16} />
              <span className="ds-upload__item-name">{item.file.name}</span>
              <span className="ds-upload__item-size">{formatBytes(item.file.size)}</span>
              <button
                type="button"
                aria-label={`Remover ${item.file.name}`}
                onClick={() => removeFile(item.id)}
              >
                <TrashIcon size={14} />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
