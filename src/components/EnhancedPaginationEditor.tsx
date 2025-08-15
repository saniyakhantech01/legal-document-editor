import React, { useState, useEffect, useRef } from 'react'
import { useEditor } from '@tiptap/react'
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
import EditorToolbar from './EditorToolbar'
import { getDemoContent } from './DemoContent'
import './PaginationEditor.css'

interface Page {
  id: string
  content: string
  pageNumber: number
  height: number
}

const EnhancedPaginationEditor: React.FC = () => {
  const [pages, setPages] = useState<Page[]>([])
  const [showPageBreaks, setShowPageBreaks] = useState(true)
  const [autoPageBreaks, setAutoPageBreaks] = useState(true)
  const pageRefs = useRef<Map<string, HTMLDivElement>>(new Map())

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
      <div data-type="page-header">Legal Document - Page 1</div>
      <h1>Legal Document Editor with Pagination</h1>
      <p>This document demonstrates the pagination capabilities of the Tiptap-based editor. The editor automatically handles page breaks and maintains proper formatting across multiple pages.</p>
      <h2>Key Features</h2>
      <ul>
        <li><strong>A4 Page Layout:</strong> Proper A4 dimensions with correct margins</li>
        <li><strong>Automatic Page Breaks:</strong> Content automatically flows to new pages</li>
        <li><strong>Manual Page Breaks:</strong> Insert page breaks at specific locations</li>
        <li><strong>Dynamic Headers/Footers:</strong> Customizable headers and footers per page</li>
        <li><strong>Page Numbering:</strong> Automatic page number tracking</li>
        <li><strong>Print Support:</strong> Optimized for printing and PDF export</li>
      </ul>
      <h2>Usage Instructions</h2>
      <p>Use the toolbar buttons to add page breaks, headers, and footers. The editor will automatically create new pages when content overflows the current page height.</p>
      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
      <p>Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
      <div data-type="page-break"></div>
      <div data-type="page-header">Legal Document - Page 2</div>
      <h2>Second Page Content</h2>
      <p>This content appears on the second page. The manual page break above ensures proper separation between pages.</p>
      <p>Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.</p>
      <h3>Additional Features</h3>
      <ul>
        <li>Rich text formatting (bold, italic, underline)</li>
        <li>Text alignment options</li>
        <li>Lists and tables support</li>
        <li>Image insertion capabilities</li>
        <li>Link management</li>
        <li>Color and highlighting options</li>
      </ul>
      <p>Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.</p>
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
          height: 0,
        })
      }
    })

    if (processedPages.length === 0) {
      processedPages.push({
        id: 'page-1',
        content: content,
        pageNumber: 1,
        height: 0,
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

  const exportToPDF = () => {
    const printWindow = window.open('', '_blank')
    if (printWindow) {
      printWindow.document.write(`
        <!DOCTYPE html>
        <html>
          <head>
            <title>Legal Document</title>
            <style>
              body { margin: 0; font-family: 'Times New Roman', serif; }
              .page { 
                width: 210mm; 
                height: 297mm; 
                padding: 20mm; 
                box-sizing: border-box; 
                page-break-after: always;
                background: white;
              }
              .page:last-child { page-break-after: avoid; }
              [data-type="page-break"] { page-break-before: always; height: 0; }
              @media print { body { margin: 0; } }
            </style>
          </head>
          <body>
            ${pages.map(page => `
              <div class="page">
                ${page.content}
              </div>
            `).join('')}
          </body>
        </html>
      `)
      printWindow.document.close()
      printWindow.print()
    }
  }

  const loadDemoContent = () => {
    if (editor) {
      editor.commands.setContent(getDemoContent())
    }
  }

  useEffect(() => {
    if (editor) {
      processContent(editor.getHTML())
    }
  }, [editor])

  useEffect(() => {
    const updatePageHeights = () => {
      const newPages = pages.map(page => {
        const pageElement = pageRefs.current.get(page.id)
        if (pageElement) {
          const contentHeight = pageElement.scrollHeight
          return { ...page, height: contentHeight }
        }
        return page
      })
      setPages(newPages)
    }

    setTimeout(updatePageHeights, 100)
  }, [pages])

  if (!editor) {
    return null
  }

  return (
    <div className="pagination-editor">
      <EditorToolbar
        editor={editor}
        onAddPageBreak={addPageBreak}
        onAddHeader={addHeader}
        onAddFooter={addFooter}
        onPrint={printDocument}
        onExportPDF={exportToPDF}
        onLoadDemo={loadDemoContent}
        showPageBreaks={showPageBreaks}
        onTogglePageBreaks={setShowPageBreaks}
        autoPageBreaks={autoPageBreaks}
        onToggleAutoPageBreaks={setAutoPageBreaks}
      />

      <div className="editor-container">
        <div className="pages-wrapper">
          {pages.map((page) => (
            <div key={page.id} className="page-container">
              <div className="page a4-page">
                <div 
                  className="page-content"
                  ref={(el) => {
                    if (el) pageRefs.current.set(page.id, el)
                  }}
                >
                  <div
                    dangerouslySetInnerHTML={{ __html: page.content }}
                    className="editor-content"
                  />
                </div>
                {showPageBreaks && (
                  <div className="page-break-indicator">
                    Page {page.pageNumber} {page.height > 0 && `(${Math.round(page.height)}px)`}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="page-info">
        Total Pages: {pages.length} | 
        Document Height: {pages.reduce((total, page) => total + page.height, 0)}px
      </div>
    </div>
  )
}

export default EnhancedPaginationEditor
