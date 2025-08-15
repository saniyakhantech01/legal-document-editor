import React, { useState, useEffect, useRef } from 'react'
import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import Placeholder from '@tiptap/extension-placeholder'
import Typography from '@tiptap/extension-typography'
import TextAlign from '@tiptap/extension-text-align'
import Underline from '@tiptap/extension-underline'
import { TextStyle } from '@tiptap/extension-text-style'
import { Color } from '@tiptap/extension-color'
import { Highlight } from '@tiptap/extension-highlight'
import { Link } from '@tiptap/extension-link'
import { Image } from '@tiptap/extension-image'
import { Table } from '@tiptap/extension-table'
import { TableRow } from '@tiptap/extension-table-row'
import { TableCell } from '@tiptap/extension-table-cell'
import { TableHeader } from '@tiptap/extension-table-header'
import Focus from '@tiptap/extension-focus'
import { PageBreak } from '../extensions/PageBreakExtension'
import { Header } from '../extensions/HeaderExtension'
import { Footer } from '../extensions/FooterExtension'
import './PaginationEditor.css'

interface Page {
  id: string
  content: string
  pageNumber: number
}

const PaginationEditor: React.FC = () => {
  const [pages, setPages] = useState<Page[]>([])
  const [currentPage, setCurrentPage] = useState(1)
  const [showPageBreaks, setShowPageBreaks] = useState(true)
  const editorRef = useRef<HTMLDivElement>(null)

  const editor = useEditor({
    extensions: [
      StarterKit,
      Placeholder.configure({
        placeholder: 'Start typing your document...',
      }),
      Typography,
      TextAlign.configure({
        types: ['heading', 'paragraph'],
      }),
      Underline,
      TextStyle,
      Color,
      Highlight,
      Link,
      Image,
      Table,
      TableRow,
      TableHeader,
      TableCell,
      Focus,
      PageBreak,
      Header,
      Footer,
    ],
    content: `
      <div data-type="page-header">Document Header - Page 1</div>
      <h1>Legal Document Editor</h1>
      <p>This is a sample legal document with pagination support. The editor automatically handles page breaks and maintains proper formatting across pages.</p>
      <p>You can add manual page breaks using the toolbar button, and the editor will automatically create new pages when content overflows.</p>
      <h2>Features</h2>
      <ul>
        <li>A4 page layout with proper margins</li>
        <li>Automatic and manual page breaks</li>
        <li>Dynamic headers and footers</li>
        <li>Page numbering</li>
        <li>Print-friendly formatting</li>
      </ul>
      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
      <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
      <div data-type="page-break"></div>
      <div data-type="page-header">Document Header - Page 2</div>
      <h2>Second Page Content</h2>
      <p>This content appears on the second page. The page break above ensures proper separation.</p>
      <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.</p>
      <div data-type="page-footer">Page 2 of 2</div>
    `,
    onUpdate: ({ editor }) => {
      processContent(editor.getHTML())
    },
  })

  const processContent = (content: string) => {
    const pageElements = content.split('<div data-type="page-break"></div>')
    const processedPages: Page[] = []

    pageElements.forEach((pageContent, index) => {
      if (pageContent.trim()) {
        processedPages.push({
          id: `page-${index + 1}`,
          content: pageContent.trim(),
          pageNumber: index + 1,
        })
      }
    })

    if (processedPages.length === 0) {
      processedPages.push({
        id: 'page-1',
        content: content,
        pageNumber: 1,
      })
    }

    setPages(processedPages)
  }

  const addPageBreak = () => {
    if (editor) {
      editor.commands.setPageBreak()
    }
  }

  const addHeader = () => {
    if (editor) {
      editor.commands.setHeader({ content: 'Document Header' })
    }
  }

  const addFooter = () => {
    if (editor) {
      editor.commands.setFooter({ content: 'Page Footer' })
    }
  }

  const printDocument = () => {
    window.print()
  }

  useEffect(() => {
    if (editor) {
      processContent(editor.getHTML())
    }
  }, [editor])

  if (!editor) {
    return null
  }

  return (
    <div className="pagination-editor">
      <div className="toolbar">
        <button onClick={addPageBreak} className="toolbar-button">
          Add Page Break
        </button>
        <button onClick={addHeader} className="toolbar-button">
          Add Header
        </button>
        <button onClick={addFooter} className="toolbar-button">
          Add Footer
        </button>
        <button onClick={printDocument} className="toolbar-button">
          Print
        </button>
        <label className="toolbar-toggle">
          <input
            type="checkbox"
            checked={showPageBreaks}
            onChange={(e) => setShowPageBreaks(e.target.checked)}
          />
          Show Page Breaks
        </label>
      </div>

      <div className="editor-container">
        <div className="pages-wrapper">
          {pages.map((page) => (
            <div key={page.id} className="page-container">
              <div className="page a4-page">
                <div className="page-content">
                  <div
                    dangerouslySetInnerHTML={{ __html: page.content }}
                    className="editor-content"
                  />
                </div>
                {showPageBreaks && <div className="page-break-indicator">Page {page.pageNumber}</div>}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="page-info">
        Total Pages: {pages.length}
      </div>
    </div>
  )
}

export default PaginationEditor
