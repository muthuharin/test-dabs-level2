"use client";

import { Suspense, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { useEditor } from "@tiptap/react";
import { ChevronLeft, ChevronRight, Plus } from "lucide-react";
import {
  tiptapExtensions,
  tiptapInitialContent,
  TiptapToolbar,
  TiptapEditorContent,
} from "@/components/daily-briefing/tiptap-editor";
import { ExcalidrawEditor } from "@/components/daily-briefing/excalidraw-editor";

function formatDisplayDate(dateStr: string) {
  if (!dateStr) return "";
  try {
    const d = new Date(dateStr);
    const day = String(d.getDate()).padStart(2, "0");
    const month = String(d.getMonth() + 1).padStart(2, "0");
    const year = d.getFullYear();
    return `${day}/${month}/${year}`;
  } catch {
    return dateStr;
  }
}

interface SidebarProps {
  name: string;
  date: string;
  template: string;
  onBack: () => void;
}

function EditorPreviewSidebar({ name, date, template, onBack }: SidebarProps) {
  return (
    <div className="w-[220px] shrink-0 border-r bg-background flex flex-col overflow-hidden">
 
      <div className="px-4 pt-4 pb-3 shrink-0">
        <button
          onClick={onBack}
          className="flex items-center gap-1 max-w-[200px] text-lg font-semibold hover:text-primary transition-colors"
        >
          <ChevronLeft className="h-3 w-3 flex-shrink-0" />
          <span className="truncate">
            {name}
          </span>
        </button>
        <p className="text-xs text-muted-foreground mt-0.5">
          Daily Briefing - {date}
        </p>
      </div>

      
      <div className="flex-1 overflow-y-auto p-3 pt-2">
        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
          PREVIEW
        </p>
        <div className="flex flex-col gap-3">
          
          <div>
            <p className="text-xs text-muted-foreground mb-1">1</p>
            <div className="relative h-[120px] w-full overflow-hidden rounded border-2 border-primary bg-white shadow-sm">
              {template === "blank-table" ? (
                <div className="pointer-events-none h-[400%] w-[400%] origin-top-left scale-[0.25] p-2">
                  <div className="mb-2 h-3 w-20 rounded bg-muted" />
                  <div className="overflow-hidden rounded border border-gray-200">
                    <div className="flex">
                      {Array.from({ length: 4 }).map((_, i) => (
                        <div
                          key={i}
                          className="h-4 flex-1 border-r border-green-400 bg-green-500 last:border-r-0"
                        />
                      ))}
                    </div>
                    {Array.from({ length: 6 }).map((_, i) => (
                      <div
                        key={i}
                        className={`flex ${i % 2 === 1 ? "bg-gray-50" : ""}`}
                      >
                        {Array.from({ length: 4 }).map((_, j) => (
                          <div
                            key={j}
                            className="h-3 flex-1 border-b border-r border-gray-200 last:border-r-0"
                          />
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="flex h-full items-center justify-center">
                  <span className="text-xs text-muted-foreground">Canvas</span>
                </div>
              )}
            </div>
            <p className="mt-1 text-center text-xs text-muted-foreground">
              Untitled
            </p>
          </div>

         
          <div>
            <p className="text-xs text-muted-foreground mb-1">2</p>
            <button className="flex h-[120px] w-full items-center justify-center gap-2 rounded border-2 border-dashed border-muted-foreground/30 text-sm text-muted-foreground transition-colors hover:border-muted-foreground/50 hover:bg-accent/30">
              <Plus className="h-4 w-4" />
              Add Page
            </button>
          </div>
        </div>
      </div> 
      
    </div>
  );
}

function TiptapEditorPage({ name, date }: { name: string; date: string }) {
  const router = useRouter();
  const editor = useEditor({
    extensions: tiptapExtensions,
    content: tiptapInitialContent,
    immediatelyRender: false,
  });
  const [rightOpen, setRightOpen] = useState(false);

  return (
    <div className="flex h-full overflow-hidden">
      {/* Preview sidebar (contains back nav + preview) */}
      <EditorPreviewSidebar
        name={name}
        date={formatDisplayDate(date)}
        template="blank-table"
        onBack={() => router.back()}
      />


      {/* Main content: toolbar + editor */}
      <div className="flex flex-col h-screen overflow-hidden">
  <TiptapToolbar editor={editor} />
  <TiptapEditorContent editor={editor} />
</div>

      {/* Right panel toggle */}
      
    </div>
  );
}

function ExcalidrawEditorPage({ name, date }: { name: string; date: string }) {
  const router = useRouter();
  const [rightOpen, setRightOpen] = useState(false);

  return (
    <div className="flex h-full overflow-hidden">
      {/* Preview sidebar (contains back nav + preview) */}
      <EditorPreviewSidebar
        name={name}
        date={formatDisplayDate(date)}
        template="blank"
        onBack={() => router.back()}
      />

      {/* Sidebar edge toggle */}
      <div className="relative flex shrink-0 items-start pt-[96px]">
        <button className="flex h-8 w-6 items-center justify-center rounded-r border border-l-0 border-border bg-background hover:bg-accent/50 transition-colors">
          <ChevronRight className="h-3 w-3 text-muted-foreground" />
        </button>
      </div>

      {/* Excalidraw canvas */}
      <div className="flex-1 overflow-hidden" style={{ height: "100%" }}>
        <ExcalidrawEditor />
      </div>

      {/* Right panel toggle */}
      <button
        className="flex w-6 shrink-0 items-center justify-center border-l hover:bg-accent/50 transition-colors"
        onClick={() => setRightOpen((v) => !v)}
      >
        {rightOpen ? (
          <ChevronRight className="h-4 w-4 text-muted-foreground" />
        ) : (
          <ChevronLeft className="h-4 w-4 text-muted-foreground" />
        )}
      </button>
    </div>
  );
}

function EditorInner() {
  const searchParams = useSearchParams();
  const template = searchParams.get("template") ?? "blank";
  const name = searchParams.get("name") ?? "Untitled";
  const date = searchParams.get("date") ?? "";

  if (template === "blank-table") {
    return <TiptapEditorPage name={name} date={date} />;
  }

  return <ExcalidrawEditorPage name={name} date={date} />;
}

export default function BriefingEditorPage() {
  return (
    <div className="h-full">
      <Suspense
        fallback={
          <div className="flex h-full items-center justify-center">
            <p className="text-sm text-muted-foreground">Loading editor...</p>
          </div>
        }
      >
        <EditorInner />
      </Suspense>
    </div>
  );
}
