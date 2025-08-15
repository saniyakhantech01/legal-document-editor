import React from 'react'
import { Editor } from '@tiptap/react'
import './EditorToolbar.css'

interface EditorToolbarProps {
  editor: Editor | null
  onAddPageBreak: () => void
  onAddHeader: () => void
  onAddFooter: () => void
  onPrint: () => void
  onExportPDF: () => void
  onLoadDemo: () => void
  showPageBreaks: boolean
  onTogglePageBreaks: (show: boolean) => void
  autoPageBreaks: boolean
  onToggleAutoPageBreaks: (auto: boolean) => void
}

const EditorToolbar: React.FC<EditorToolbarProps> = ({
  editor,
  onAddPageBreak,
  onAddHeader,
  onAddFooter,
  onPrint,
  onExportPDF,
  onLoadDemo,
  showPageBreaks,
  onTogglePageBreaks,
  autoPageBreaks,
  onToggleAutoPageBreaks,
}) => {
  if (!editor) {
    return null
  }

  return (
    <div className="editor-toolbar">
      <div className="toolbar-section">
        <button
          onClick={() => editor.chain().focus().toggleBold().run()}
          className={`toolbar-button ${editor.isActive('bold') ? 'is-active' : ''}`}
          title="Bold"
        >
          <strong>B</strong>
        </button>
        <button
          onClick={() => editor.chain().focus().toggleItalic().run()}
          className={`toolbar-button ${editor.isActive('italic') ? 'is-active' : ''}`}
          title="Italic"
        >
          <em>I</em>
        </button>
        <button
          onClick={() => editor.chain().focus().toggleUnderline().run()}
          className={`toolbar-button ${editor.isActive('underline') ? 'is-active' : ''}`}
          title="Underline"
        >
          <u>U</u>
        </button>
        <button
          onClick={() => editor.chain().focus().toggleStrike().run()}
          className={`toolbar-button ${editor.isActive('strike') ? 'is-active' : ''}`}
          title="Strikethrough"
        >
          <s>S</s>
        </button>
      </div>

      <div className="toolbar-section">
        <button
          onClick={() => editor.chain().focus().setParagraph().run()}
          className={`toolbar-button ${editor.isActive('paragraph') ? 'is-active' : ''}`}
          title="Paragraph"
        >
          P
        </button>
        <button
          onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
          className={`toolbar-button ${editor.isActive('heading', { level: 1 }) ? 'is-active' : ''}`}
          title="Heading 1"
        >
          H1
        </button>
        <button
          onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
          className={`toolbar-button ${editor.isActive('heading', { level: 2 }) ? 'is-active' : ''}`}
          title="Heading 2"
        >
          H2
        </button>
        <button
          onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
          className={`toolbar-button ${editor.isActive('heading', { level: 3 }) ? 'is-active' : ''}`}
          title="Heading 3"
        >
          H3
        </button>
      </div>

      <div className="toolbar-section">
        <button
          onClick={() => editor.chain().focus().setTextAlign('left').run()}
          className={`toolbar-button ${editor.isActive({ textAlign: 'left' }) ? 'is-active' : ''}`}
          title="Align Left"
        >
          ←
        </button>
        <button
          onClick={() => editor.chain().focus().setTextAlign('center').run()}
          className={`toolbar-button ${editor.isActive({ textAlign: 'center' }) ? 'is-active' : ''}`}
          title="Align Center"
        >
          ↔
        </button>
        <button
          onClick={() => editor.chain().focus().setTextAlign('right').run()}
          className={`toolbar-button ${editor.isActive({ textAlign: 'right' }) ? 'is-active' : ''}`}
          title="Align Right"
        >
          →
        </button>
        <button
          onClick={() => editor.chain().focus().setTextAlign('justify').run()}
          className={`toolbar-button ${editor.isActive({ textAlign: 'justify' }) ? 'is-active' : ''}`}
          title="Justify"
        >
          ⇹
        </button>
      </div>

      <div className="toolbar-section">
        <button
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          className={`toolbar-button ${editor.isActive('bulletList') ? 'is-active' : ''}`}
          title="Bullet List"
        >
          •
        </button>
        <button
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
          className={`toolbar-button ${editor.isActive('orderedList') ? 'is-active' : ''}`}
          title="Numbered List"
        >
          1.
        </button>
        <button
          onClick={() => editor.chain().focus().toggleBlockquote().run()}
          className={`toolbar-button ${editor.isActive('blockquote') ? 'is-active' : ''}`}
          title="Quote"
        >
          "
        </button>
        <button
          onClick={() => editor.chain().focus().setHorizontalRule().run()}
          className="toolbar-button"
          title="Horizontal Rule"
        >
          —
        </button>
      </div>

      <div className="toolbar-section">
        <button
          onClick={() => editor.chain().focus().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run()}
          className="toolbar-button"
          title="Insert Table"
        >
          ⊞
        </button>
        <button
          onClick={() => editor.chain().focus().addColumnBefore().run()}
          disabled={!editor.can().addColumnBefore()}
          className="toolbar-button"
          title="Add Column Before"
        >
          ⊞←
        </button>
        <button
          onClick={() => editor.chain().focus().addColumnAfter().run()}
          disabled={!editor.can().addColumnAfter()}
          className="toolbar-button"
          title="Add Column After"
        >
          ⊞→
        </button>
        <button
          onClick={() => editor.chain().focus().deleteColumn().run()}
          disabled={!editor.can().deleteColumn()}
          className="toolbar-button"
          title="Delete Column"
        >
          ⊟
        </button>
      </div>

      <div className="toolbar-section">
        <button
          onClick={() => editor.chain().focus().undo().run()}
          disabled={!editor.can().undo()}
          className="toolbar-button"
          title="Undo"
        >
          ↶
        </button>
        <button
          onClick={() => editor.chain().focus().redo().run()}
          disabled={!editor.can().redo()}
          className="toolbar-button"
          title="Redo"
        >
          ↷
        </button>
      </div>

      <div className="toolbar-divider"></div>

      <div className="toolbar-section">
        <button onClick={onAddPageBreak} className="toolbar-button primary" title="Add Page Break">
          Page Break
        </button>
        <button onClick={onAddHeader} className="toolbar-button primary" title="Add Header">
          Header
        </button>
        <button onClick={onAddFooter} className="toolbar-button primary" title="Add Footer">
          Footer
        </button>
      </div>

      <div className="toolbar-section">
        <button onClick={onPrint} className="toolbar-button secondary" title="Print Document">
          Print
        </button>
        <button onClick={onExportPDF} className="toolbar-button secondary" title="Export to PDF">
          Export PDF
        </button>
        <button onClick={onLoadDemo} className="toolbar-button secondary" title="Load Demo Content">
          Demo
        </button>
      </div>

      <div className="toolbar-section">
        <label className="toolbar-toggle">
          <input
            type="checkbox"
            checked={showPageBreaks}
            onChange={(e) => onTogglePageBreaks(e.target.checked)}
          />
          Show Page Breaks
        </label>
        <label className="toolbar-toggle">
          <input
            type="checkbox"
            checked={autoPageBreaks}
            onChange={(e) => onToggleAutoPageBreaks(e.target.checked)}
          />
          Auto Page Breaks
        </label>
      </div>
    </div>
  )
}

export default EditorToolbar
