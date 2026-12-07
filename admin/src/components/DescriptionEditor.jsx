import React from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";

const DescriptionEditor = ({ value, onChange }) => {
  const editor = useEditor({
    extensions: [StarterKit],

    content: value || "",

    editorProps: {
      attributes: {
        class: "tiptap-editor",
      },
    },

    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
    },
  });

  if (!editor) {
    return null;
  }

  return (
    <div
      style={{
        border: "1px solid #495057",
        borderRadius: "6px",
        overflow: "hidden",
        backgroundColor: "#111",
      }}
    >
      {/* TOOLBAR */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "8px",
          padding: "10px",
          backgroundColor: "#191d23",
          borderBottom: "1px solid #495057",
        }}
      >
        <button
          type="button"
          className="btn btn-sm btn-outline-light"
          onClick={() => editor.chain().focus().toggleBold().run()}
        >
          Bold
        </button>

        <button
          type="button"
          className="btn btn-sm btn-outline-light"
          onClick={() => editor.chain().focus().toggleItalic().run()}
        >
          Italic
        </button>

        <button
          type="button"
          className="btn btn-sm btn-outline-light"
          onClick={() =>
            editor.chain().focus().toggleHeading({ level: 2 }).run()
          }
        >
          H2
        </button>

        <button
          type="button"
          className="btn btn-sm btn-outline-light"
          onClick={() =>
            editor.chain().focus().toggleHeading({ level: 3 }).run()
          }
        >
          H3
        </button>

        <button
          type="button"
          className="btn btn-sm btn-outline-light"
          onClick={() =>
            editor.chain().focus().toggleBulletList().run()
          }
        >
          Bullet List
        </button>

        <button
          type="button"
          className="btn btn-sm btn-outline-light"
          onClick={() =>
            editor.chain().focus().toggleOrderedList().run()
          }
        >
          Number List
        </button>

        <button
          type="button"
          className="btn btn-sm btn-outline-danger"
          onClick={() =>
            editor
              .chain()
              .focus()
              .clearNodes()
              .unsetAllMarks()
              .run()
          }
        >
          Clear Format
        </button>
      </div>

      {/* EDITOR */}
      <div
        style={{
          minHeight: "250px",
          padding: "15px",
          backgroundColor: "#111",
          color: "#e9ecef",
        }}
        onClick={() => editor.commands.focus()}
      >
        <EditorContent editor={editor} />
      </div>
    </div>
  );
};

export default DescriptionEditor;