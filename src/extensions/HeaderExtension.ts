import { Node, mergeAttributes } from '@tiptap/core'

export interface HeaderOptions {
  HTMLAttributes: Record<string, any>
}

declare module '@tiptap/core' {
  interface Commands<ReturnType> {
    header: {
      setHeader: (attributes?: { content?: string }) => ReturnType
    }
  }
}

export const Header = Node.create<HeaderOptions>({
  name: 'header',

  addOptions() {
    return {
      HTMLAttributes: {},
    }
  },

  group: 'block',

  content: 'inline*',

  parseHTML() {
    return [
      {
        tag: 'div[data-type="page-header"]',
      },
    ]
  },

  renderHTML({ HTMLAttributes }) {
    return ['div', mergeAttributes(this.options.HTMLAttributes, HTMLAttributes, { 'data-type': 'page-header' }), 0]
  },

  addCommands() {
    return {
      setHeader:
        (attributes = {}) =>
        ({ commands }) => {
          return commands.insertContent(`<div data-type="page-header">${attributes.content || 'Header'}</div>`)
        },
    }
  },
})
