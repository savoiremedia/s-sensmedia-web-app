"use client";

import "@blocknote/core/fonts/inter.css";
import "@blocknote/mantine/style.css";

import type { PartialBlock } from "@blocknote/core";
import { BlockNoteView } from "@blocknote/mantine";
import { useCreateBlockNote, useEditorChange } from "@blocknote/react";
import { MantineProvider } from "@mantine/core";
import {
  Component,
  type ErrorInfo,
  type ReactNode,
  useEffect,
  useMemo,
  useState,
} from "react";
import { toast } from "sonner";
import { uploadInlineImage } from "../_lib/actions";
import { toBlockNoteBlocks } from "../_lib/blocks";

/**
 * BlockNote wrapper. The editor instance lives in an inner component that only
 * mounts after hydration (ProseMirror needs the DOM), so SSR renders a placeholder.
 */
export default function PostEditor({
  initialBody,
  onBodyChange,
}: {
  initialBody?: unknown[];
  onBodyChange: (body: unknown[], html: string) => void;
}) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  if (!mounted) {
    return (
      <div className="min-h-[340px] overflow-hidden rounded-2xl border border-[#132B3F]/12 bg-[#132B3F]/5 flex items-center justify-center text-[#132B3F]/40 text-sm font-bold">
        Loading editor…
      </div>
    );
  }

  return <EditorView initialBody={initialBody} onBodyChange={onBodyChange} />;
}

function EditorView({
  initialBody,
  onBodyChange,
}: {
  initialBody?: unknown[];
  onBodyChange: (body: unknown[], html: string) => void;
}) {
  // Stored bodies can be legacy shaped; translate them before handing them to
  // BlockNote so a malformed row can never crash the editor.
  const initialContent = useMemo<PartialBlock[]>(
    () => toBlockNoteBlocks(initialBody),
    [initialBody],
  );

  return (
    <EditorBoundary
      fallback={
        <div className="min-h-[340px] rounded-2xl border border-[#FF8A5C]/40 bg-[#FF8A5C]/5 p-4 text-sm font-semibold text-[#132B3F]">
          This post&apos;s stored body could not be opened in the editor. The
          post is still listed — open it again or re-save it to rewrite the body
          in the current format.
        </div>
      }
    >
      <BlockNoteEditor
        initialContent={initialContent}
        onBodyChange={onBodyChange}
      />
    </EditorBoundary>
  );
}

function BlockNoteEditor({
  initialContent,
  onBodyChange,
}: {
  initialContent: PartialBlock[];
  onBodyChange: (body: unknown[], html: string) => void;
}) {
  const editor = useCreateBlockNote({
    initialContent: initialContent.length > 0 ? initialContent : undefined,
    uploadFile: async (file) => {
      const result = await uploadInlineImage(file);
      if (!result.ok) {
        toast.error("Image could not be uploaded", {
          description: result.error,
        });
        throw new Error(result.error);
      }
      return result.url;
    },
  });

  useEditorChange(() => {
    onBodyChange(editor.document, editor.blocksToHTMLLossy());
  }, editor);

  return (
    <MantineProvider forceColorScheme="light">
      <BlockNoteView
        editor={editor}
        theme="light"
        className="min-h-[340px] overflow-hidden rounded-2xl border border-[#132B3F]/12 bg-white"
      />
    </MantineProvider>
  );
}

/** Keeps a bad body from taking the whole admin page down. */
class EditorBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("BlockNote failed to open the stored body:", error, info);
  }

  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}
