"use client";

import { useRef, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import type { Editor } from "@tiptap/react";
import { EditorContent } from "@tiptap/react";
import { TextSelection } from "@tiptap/pm/state";
import { Extension } from "@tiptap/core";
import StarterKit from "@tiptap/starter-kit";
import Underline from "@tiptap/extension-underline";
import { TextStyle } from "@tiptap/extension-text-style";
import Color from "@tiptap/extension-color";
import Highlight from "@tiptap/extension-highlight";
import TextAlign from "@tiptap/extension-text-align";
import FontFamily from "@tiptap/extension-font-family";
import { Table } from "@tiptap/extension-table";
import TableRow from "@tiptap/extension-table-row";
import TableHeader from "@tiptap/extension-table-header";
import TableCell from "@tiptap/extension-table-cell";
import {
  Bold,
  Italic,
  Underline as UnderlineIcon,
  Strikethrough,
  AlignLeft,
  AlignCenter,
  AlignRight,
  List,
  ListOrdered,
  Download,
  Share2,
  History,
  Plus,
  Table as TableIcon,
  Image as ImageIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const PageLimitExtension = Extension.create({
  name: "pageLimit",
  addKeyboardShortcuts() {
    return {
      Enter: ({ editor }) => {
        const dom = editor.view.dom as HTMLElement;
        const container = dom.closest(
          ".tiptap-page-container"
        ) as HTMLElement | null;
        if (container && container.scrollHeight > container.clientHeight) {
          return true;
        }
        return false;
      },
    };
  },
});

export const tiptapExtensions = [
  StarterKit,
  Underline,
  TextStyle,
  Color,
  Highlight.configure({ multicolor: true }),
  TextAlign.configure({ types: ["heading", "paragraph"] }),
  FontFamily,
  Table.configure({ resizable: true }),
  TableRow,
  TableHeader,
  TableCell,
  PageLimitExtension,
];

const dataRows = Array.from(
  { length: 10 },
  () =>
    `<tr><td><p></p></td><td><p></p></td><td><p></p></td><td><p></p></td><td><p></p></td></tr>`
).join("");

export const tiptapInitialContent = `
  <h1>Untitled</h1>
  <table>
    <tbody>
      <tr>
        <th><p>Column 1</p></th>
        <th><p>Column 2</p></th>
        <th><p>Column 3</p></th>
        <th><p>Column 4</p></th>
        <th><p>Column 5</p></th>
      </tr>
      ${dataRows}
    </tbody>
  </table>
`;

interface Props {
  editor: Editor | null;
}

// ── Toolbar ───────────────────────────────────────────────────────────────────

export function TiptapToolbar({ editor }: Props) {
  const [showTablePicker, setShowTablePicker] = useState(false);
  const [hoveredTable, setHoveredTable] = useState({ rows: 0, cols: 0 });
  const tablePickerRef = useRef<HTMLDivElement>(null);
  const imageInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!showTablePicker) return;
    function onClickOutside(e: MouseEvent) {
      if (
        tablePickerRef.current &&
        !tablePickerRef.current.contains(e.target as Node)
      ) {
        setShowTablePicker(false);
        setHoveredTable({ rows: 0, cols: 0 });
      }
    }
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, [showTablePicker]);

  if (!editor) return null;

  const textColor = editor.getAttributes("textStyle").color as
    | string
    | undefined;

  return (
    <div className="flex items-center gap-1 px-3 py-1.5 border-b bg-background flex-wrap shrink-0">
      {/* Font Family */}
      <select
        className="h-8 text-sm border border-input rounded px-2 bg-background cursor-pointer"
        onChange={(e) =>
          editor.chain().focus().setFontFamily(e.target.value).run()
        }
        value={
          (editor.getAttributes("textStyle").fontFamily as string) || "Calibri"
        }
      >
        <option value="Calibri">Calibri</option>
        <option value="Arial">Arial</option>
        <option value="Times New Roman">Times New Roman</option>
        <option value="Georgia">Georgia</option>
        <option value="Courier New">Courier New</option>
      </select>

      <select className="h-8 w-16 text-sm border border-input rounded px-2 bg-background cursor-pointer">
        <option value="12">12</option>
        <option value="14">14</option>
        <option value="16">16</option>
        <option value="18">18</option>
      </select>

      <div className="w-px h-5 bg-border mx-0.5" />

      <Button
        variant="ghost"
        size="icon"
        className={cn("h-8 w-8", editor.isActive("bold") && "bg-accent")}
        onClick={() => editor.chain().focus().toggleBold().run()}
      >
        <Bold className="h-4 w-4" />
      </Button>

      <Button
        variant="ghost"
        size="icon"
        className={cn("h-8 w-8", editor.isActive("italic") && "bg-accent")}
        onClick={() => editor.chain().focus().toggleItalic().run()}
      >
        <Italic className="h-4 w-4" />
      </Button>

      <Button
        variant="ghost"
        size="icon"
        className={cn("h-8 w-8", editor.isActive("underline") && "bg-accent")}
        onClick={() => editor.chain().focus().toggleUnderline().run()}
      >
        <UnderlineIcon className="h-4 w-4" />
      </Button>

      <Button
        variant="ghost"
        size="icon"
        className={cn("h-8 w-8", editor.isActive("strike") && "bg-accent")}
        onClick={() => editor.chain().focus().toggleStrike().run()}
      >
        <Strikethrough className="h-4 w-4" />
      </Button>

      <label
        className="relative flex h-8 w-8 cursor-pointer items-center justify-center rounded-md hover:bg-accent"
        title="Text color"
      >
        <span
          className="text-sm font-bold"
          style={{ borderBottom: `2px solid ${textColor ?? "#f97316"}` }}
        >
          A
        </span>
        <input
          type="color"
          className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
          value={textColor ?? "#f97316"}
          onChange={(e) =>
            editor.chain().focus().setColor(e.target.value).run()
          }
        />
      </label>

      <Button
        variant="ghost"
        size="icon"
        className={cn("h-8 w-8", editor.isActive("highlight") && "bg-accent")}
        onClick={() => editor.chain().focus().toggleHighlight().run()}
      >
        <span className="bg-yellow-200 px-0.5 text-sm font-bold">A</span>
      </Button>

      <div className="w-px h-5 bg-border mx-0.5" />

      <Button
        variant="ghost"
        size="icon"
        className={cn(
          "h-8 w-8",
          editor.isActive({ textAlign: "left" }) && "bg-accent"
        )}
        onClick={() => editor.chain().focus().setTextAlign("left").run()}
      >
        <AlignLeft className="h-4 w-4" />
      </Button>

      <Button
        variant="ghost"
        size="icon"
        className={cn(
          "h-8 w-8",
          editor.isActive({ textAlign: "center" }) && "bg-accent"
        )}
        onClick={() => editor.chain().focus().setTextAlign("center").run()}
      >
        <AlignCenter className="h-4 w-4" />
      </Button>

      <Button
        variant="ghost"
        size="icon"
        className={cn(
          "h-8 w-8",
          editor.isActive({ textAlign: "right" }) && "bg-accent"
        )}
        onClick={() => editor.chain().focus().setTextAlign("right").run()}
      >
        <AlignRight className="h-4 w-4" />
      </Button>

      <div className="w-px h-5 bg-border mx-0.5" />

      <Button
        variant="ghost"
        size="icon"
        className={cn(
          "h-8 w-8",
          editor.isActive("bulletList") && "bg-accent"
        )}
        onClick={() => editor.chain().focus().toggleBulletList().run()}
      >
        <List className="h-4 w-4" />
      </Button>

      <Button
        variant="ghost"
        size="icon"
        className={cn(
          "h-8 w-8",
          editor.isActive("orderedList") && "bg-accent"
        )}
        onClick={() => editor.chain().focus().toggleOrderedList().run()}
      >
        <ListOrdered className="h-4 w-4" />
      </Button>

      <div className="w-px h-5 bg-border mx-0.5" />

      {/* Table picker */}
      <div className="relative" ref={tablePickerRef}>
        <Button
          variant="ghost"
          size="sm"
          className={cn("h-8 gap-1 px-2 text-xs", showTablePicker && "bg-accent")}
          onClick={() => setShowTablePicker((v) => !v)}
        >
          <TableIcon className="h-4 w-4" />
          Table
        </Button>
        {showTablePicker && (
          <div className="absolute top-full left-0 mt-1 rounded-md border bg-popover p-3 shadow-lg z-50">
            <p className="text-xs text-center text-muted-foreground mb-2 min-h-[1rem]">
              {hoveredTable.rows > 0
                ? `${hoveredTable.cols}×${hoveredTable.rows} Table`
                : "Insert Table"}
            </p>
            <div
              className="grid gap-0.5"
              style={{ gridTemplateColumns: "repeat(8, 1fr)" }}
              onMouseLeave={() => setHoveredTable({ rows: 0, cols: 0 })}
            >
              {Array.from({ length: 8 }).flatMap((_, r) =>
                Array.from({ length: 8 }).map((_, c) => (
                  <div
                    key={`${r}-${c}`}
                    className={cn(
                      "h-4 w-4 border rounded-[2px] cursor-pointer",
                      r < hoveredTable.rows && c < hoveredTable.cols
                        ? "bg-primary/20 border-primary"
                        : "bg-transparent border-border"
                    )}
                    onMouseEnter={() =>
                      setHoveredTable({ rows: r + 1, cols: c + 1 })
                    }
                    onClick={() => {
                      if (hoveredTable.rows > 0 && hoveredTable.cols > 0) {
                        editor
                          .chain()
                          .focus()
                          .insertTable({
                            rows: hoveredTable.rows,
                            cols: hoveredTable.cols,
                            withHeaderRow: true,
                          })
                          .run();
                      }
                      setShowTablePicker(false);
                      setHoveredTable({ rows: 0, cols: 0 });
                    }}
                  />
                ))
              )}
            </div>
            <div className="mt-2 border-t pt-2 space-y-0.5">
              {editor.isActive("table") && (
                <>
                  <button
                    className="flex w-full items-center gap-2 px-2 py-1 text-xs hover:bg-accent rounded"
                    onClick={() => {
                      editor.chain().focus().addColumnAfter().run();
                      setShowTablePicker(false);
                    }}
                  >
                    Insert Column
                  </button>
                  <button
                    className="flex w-full items-center gap-2 px-2 py-1 text-xs hover:bg-accent rounded"
                    onClick={() => {
                      editor.chain().focus().addRowAfter().run();
                      setShowTablePicker(false);
                    }}
                  >
                    Insert Row
                  </button>
                  <div className="h-px bg-border my-0.5" />
                </>
              )}
              <button
                className="flex w-full items-center gap-2 px-2 py-1 text-xs hover:bg-accent rounded"
                onClick={() => {
                  const cols = parseInt(window.prompt("Columns:", "3") ?? "3");
                  const rows = parseInt(window.prompt("Rows:", "3") ?? "3");
                  if (!isNaN(rows) && !isNaN(cols) && rows > 0 && cols > 0) {
                    editor
                      .chain()
                      .focus()
                      .insertTable({ rows, cols, withHeaderRow: true })
                      .run();
                  }
                  setShowTablePicker(false);
                }}
              >
                <TableIcon className="h-3 w-3" />
                Choose row and column...
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Picture */}
      <input
        ref={imageInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (!file) return;
          const reader = new FileReader();
          reader.onload = (ev) => {
            const src = ev.target?.result as string;
            editor
              .chain()
              .focus()
              .insertContent(
                `<img src="${src}" style="max-width:100%;height:auto;display:block;" />`
              )
              .run();
          };
          reader.readAsDataURL(file);
          e.target.value = "";
        }}
      />
      <Button
        variant="ghost"
        size="sm"
        className="h-8 gap-1 px-2 text-xs"
        onClick={() => imageInputRef.current?.click()}
      >
        <ImageIcon className="h-4 w-4" />
        Picture
      </Button>

      {/* Right side */}
      <div className="ml-auto flex items-center gap-2">
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <span>Text:</span>
          <label className="relative cursor-pointer" title="Text color">
            <div
              className="h-5 w-5 rounded border border-input"
              style={{ backgroundColor: textColor ?? "#f97316" }}
            />
            <input
              type="color"
              className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
              value={textColor ?? "#f97316"}
              onChange={(e) =>
                editor.chain().focus().setColor(e.target.value).run()
              }
            />
          </label>
        </div>

        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
          <span>Background:</span>
          <div className="h-5 w-5 rounded border border-input bg-blue-50" />
        </div>

        <Button variant="outline" size="icon" className="h-8 w-8">
          <Download className="h-4 w-4" />
        </Button>

        <Button size="sm" className="h-8 w-8">
          <Share2 className="h-4 w-4" />
        </Button>

        <Button variant="outline" size="icon" className="h-8 w-8">
          <History className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}

// ── Handle dropdown menu ──────────────────────────────────────────────────────

interface HandleMenuProps {
  editor: Editor;
  x: number;
  y: number;
  type: "col" | "row";
  onClose: () => void;
}

function HandleMenu({ editor, x, y, type, onClose }: HandleMenuProps) {
  function run(action: () => void) {
    action();
    onClose();
  }

  const items =
    type === "col"
      ? ([
          {
            label: "Insert Left Column",
            action: () => editor.chain().focus().addColumnBefore().run(),
          },
          {
            label: "Insert Right Column",
            action: () => editor.chain().focus().addColumnAfter().run(),
          },
          null,
          {
            label: "Delete Right Column",
            action: () => editor.chain().focus().deleteColumn().run(),
            danger: true,
          },
          {
            label: "Delete Left Column",
            action: () => editor.chain().focus().deleteColumn().run(),
            danger: true,
          },
        ] as const)
      : ([
          {
            label: "Insert Row Above",
            action: () => editor.chain().focus().addRowBefore().run(),
          },
          {
            label: "Insert Row Below",
            action: () => editor.chain().focus().addRowAfter().run(),
          },
          null,
          {
            label: "Delete Row",
            action: () => editor.chain().focus().deleteRow().run(),
            danger: true,
          },
        ] as const);

  return (
    <div
      className="fixed z-[9999] min-w-[200px] rounded-lg border bg-popover py-1 shadow-lg"
      style={{ left: x, top: y }}
      onMouseDown={(e) => e.stopPropagation()}
    >
      {items.map((item, i) =>
        item === null ? (
          <div key={i} className="my-1 h-px bg-border" />
        ) : (
          <button
            key={item.label}
            className={cn(
              "flex w-full items-center px-4 py-2 text-sm hover:bg-accent text-left",
              "danger" in item && item.danger && "text-destructive hover:text-destructive"
            )}
            onClick={() => run(item.action)}
          >
            {item.label}
          </button>
        )
      )}
    </div>
  );
}

// ── Editor content with column + row handle buttons ───────────────────────────

export function TiptapEditorContent({ editor }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);

  // Row resize drag state
  const dragState = useRef<{
    row: HTMLTableRowElement;
    startY: number;
    startHeight: number;
  } | null>(null);

  // ─── Column handle state ───────────────────────────────────────────────────
  // Shows a horizontal highlight line at the top of the header row + a "+"
  // button at the top-left corner of the hovered column header (matching screenshot 2)
  const [colHandle, setColHandle] = useState<{
    cellLeft: number;   // left edge of hovered th → where "+" button appears
    tableLeft: number;
    tableRight: number;
    tableTop: number;   // top of whole table → where highlight line appears
    cell: HTMLElement;
  } | null>(null);

  // ─── Row handle state ──────────────────────────────────────────────────────
  // Shows a horizontal highlight line at the TOP border of the hovered row +
  // a "+" button at the top-left of that row (matching screenshot 1)
  const [rowHandle, setRowHandle] = useState<{
    tableLeft: number;
    tableRight: number;
    rowTop: number;     // top border of hovered row → line + button position
    row: HTMLTableRowElement;
  } | null>(null);

  const [openMenu, setOpenMenu] = useState<{
    x: number;
    y: number;
    type: "col" | "row";
  } | null>(null);

  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const editorRef = useRef<Editor | null>(null);
  useEffect(() => { editorRef.current = editor; }, [editor]);

  function selectCell(cell: HTMLElement) {
    if (!editor) return;
    try {
      const pos = editor.view.posAtDOM(cell, 0);
      const $pos = editor.view.state.doc.resolve(pos + 1);
      editor.view.dispatch(
        editor.view.state.tr.setSelection(TextSelection.near($pos))
      );
    } catch { /* ignore */ }
  }

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const c: HTMLDivElement = container;

    function onMouseMove(e: MouseEvent) {
      // row resize in progress
      if (dragState.current) {
        const { row, startY, startHeight } = dragState.current;
        row.style.height = `${Math.max(24, startHeight + (e.clientY - startY))}px`;
        e.preventDefault();
        return;
      }

      const el = document.elementFromPoint(e.clientX, e.clientY) as HTMLElement | null;
      const cell = el?.closest("td, th") as HTMLElement | null;

      if (!cell) {
        c.style.cursor = "";
        setColHandle(null);
        setRowHandle(null);
        return;
      }

      const cellRect = cell.getBoundingClientRect();
      const table = cell.closest("table") as HTMLTableElement | null;
      const tableRect = table?.getBoundingClientRect();
      const row = cell.closest("tr") as HTMLTableRowElement | null;

      // Near bottom border → row-resize cursor
      if (e.clientY >= cellRect.bottom - 5) {
        c.style.cursor = "row-resize";
        setColHandle(null);
        setRowHandle(null);
        return;
      }

      c.style.cursor = "";

      // Hovering a TH → show column handle
      // "+" appears at the top-left of the hovered column header (above the table)
      if (cell.tagName === "TH" && tableRect) {
        setColHandle({
          cellLeft: cellRect.left,
          tableLeft: tableRect.left,
          tableRight: tableRect.right,
          tableTop: tableRect.top,
          cell,
        });
        setRowHandle(null);
        return;
      }

      // Hovering a TD → show row handle
      // "+" appears at the left edge at the TOP border of the hovered row
      if (row && tableRect) {
        const rowRect = row.getBoundingClientRect();
        setRowHandle({
          tableLeft: tableRect.left,
          tableRight: tableRect.right,
          rowTop: rowRect.top,
          row,
        });
        setColHandle(null);
        return;
      }

      setColHandle(null);
      setRowHandle(null);
    }

    function onMouseDown(e: MouseEvent) {
      const el = document.elementFromPoint(e.clientX, e.clientY) as HTMLElement | null;
      const cell = el?.closest("td, th") as HTMLElement | null;
      if (!cell) return;
      const row = cell.closest("tr") as HTMLTableRowElement | null;
      if (!row) return;
      const rect = cell.getBoundingClientRect();
      if (e.clientY < rect.bottom - 5) return;
      dragState.current = {
        row,
        startY: e.clientY,
        startHeight: row.getBoundingClientRect().height,
      };
      e.preventDefault();
    }

    function onMouseUp() {
      dragState.current = null;
      c.style.cursor = "";
    }

    function onContextMenu(e: MouseEvent) {
      e.preventDefault();
      const el = document.elementFromPoint(e.clientX, e.clientY) as HTMLElement | null;
      const cell = el?.closest("td, th") as HTMLElement | null;
      if (!cell) return;
      const ed = editorRef.current;
      if (ed) {
        try {
          const pos = ed.view.posAtDOM(cell, 0);
          const $pos = ed.view.state.doc.resolve(pos + 1);
          ed.view.dispatch(
            ed.view.state.tr.setSelection(TextSelection.near($pos))
          );
        } catch { /* ignore */ }
      }
      setColHandle(null);
      setRowHandle(null);
      const cellRect = cell.getBoundingClientRect();
      const menuType =
        Math.abs(e.clientX - cellRect.right) <= 10 ? "col" : "row";
      setOpenMenu({ x: e.clientX, y: e.clientY, type: menuType });
    }

    c.addEventListener("mousemove", onMouseMove);
    c.addEventListener("mousedown", onMouseDown);
    c.addEventListener("contextmenu", onContextMenu);
    document.addEventListener("mouseup", onMouseUp);
    return () => {
      c.removeEventListener("mousemove", onMouseMove);
      c.removeEventListener("mousedown", onMouseDown);
      c.removeEventListener("contextmenu", onContextMenu);
      document.removeEventListener("mouseup", onMouseUp);
    };
  }, []);

  // Close menu on outside click or Escape
  useEffect(() => {
    if (!openMenu) return;
    function onClose(e: MouseEvent) {
      // Don't close if clicking inside the menu itself (handled by stopPropagation)
      setOpenMenu(null);
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpenMenu(null);
    }
    document.addEventListener("mousedown", onClose);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClose);
      document.removeEventListener("keydown", onKey);
    };
  }, [openMenu]);

  if (!editor) return null;

  // Button size constant
  const BTN = 20; // px, the diameter of the "+" circle button

  return (
    <div
      ref={containerRef}
      className="tiptap-page-container flex-1 min-h-0 overflow-y-auto bg-background px-8 py-4 shadow-sm"
    >
      <EditorContent editor={editor} className="tiptap-editor" />

      {/* ── Column handle overlay ──────────────────────────────────────────────
          Horizontal blue line at the very top of the table +
          "+" button sitting just above the left edge of the hovered th cell     */}
      {mounted && colHandle && !openMenu &&
        createPortal(
          <>
            {/* Horizontal highlight line spanning the full table width */}
            <div
              style={{
                position: "fixed",
                left: colHandle.tableLeft,
                top: colHandle.tableTop - 2,
                width: colHandle.tableRight - colHandle.tableLeft,
                height: 2,
                zIndex: 9998,
                pointerEvents: "none",
                backgroundColor: "hsl(var(--primary))",
              }}
            />
            {/* "+" button: top-left of the hovered column header, above the line */}
            <button
              style={{
                position: "fixed",
                left: colHandle.cellLeft - BTN / 2,
                top: colHandle.tableTop - BTN - 4,
                width: BTN,
                height: BTN,
                zIndex: 9999,
              }}
              className="rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-md hover:bg-primary/80 transition-colors"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => {
                selectCell(colHandle.cell);
                setOpenMenu({
                  x: colHandle.cellLeft - BTN / 2,
                  y: colHandle.tableTop + 4,
                  type: "col",
                });
                setColHandle(null);
              }}
            >
              <Plus className="h-3 w-3" />
            </button>
          </>,
          document.body
        )}

      {/* ── Row handle overlay ─────────────────────────────────────────────────
          Horizontal blue line at the TOP border of the hovered row +
          "+" button sitting to the left of that row, aligned with the top border */}
      {mounted && rowHandle && !openMenu &&
        createPortal(
          <>
            {/* Horizontal highlight line at the top of the hovered row */}
            <div
              style={{
                position: "fixed",
                left: rowHandle.tableLeft,
                top: rowHandle.rowTop - 1,
                width: rowHandle.tableRight - rowHandle.tableLeft,
                height: 2,
                zIndex: 9998,
                pointerEvents: "none",
                backgroundColor: "hsl(var(--primary))",
              }}
            />
            {/* "+" button: left of the table, aligned with the row's top border */}
            <button
              style={{
                position: "fixed",
                left: rowHandle.tableLeft - BTN - 4,
                top: rowHandle.rowTop - BTN / 2,
                width: BTN,
                height: BTN,
                zIndex: 9999,
              }}
              className="rounded-full bg-primary text-primary-foreground flex items-center justify-center shadow-md hover:bg-primary/80 transition-colors"
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => {
                const firstCell = rowHandle.row.querySelector("td, th") as HTMLElement | null;
                if (firstCell) selectCell(firstCell);
                setOpenMenu({
                  x: rowHandle.tableLeft,
                  y: rowHandle.rowTop,
                  type: "row",
                });
                setRowHandle(null);
              }}
            >
              <Plus className="h-3 w-3" />
            </button>
          </>,
          document.body
        )}

      {/* ── Dropdown menu ─────────────────────────────────────────────────── */}
      {mounted && openMenu &&
        createPortal(
          <HandleMenu
            editor={editor}
            x={openMenu.x}
            y={openMenu.y}
            type={openMenu.type}
            onClose={() => setOpenMenu(null)}
          />,
          document.body
        )}
    </div>
  );
}