import { Node, mergeAttributes } from '@tiptap/core'

export interface FooterOptions {
  HTMLAttributes: Record<string, any>
}

declare module '@tiptap/core' {
  interface Commands<ReturnType> {
    footer: {
      setFooter: (attributes?: { content?: string }) => ReturnType
    }
  }
}

export const Footer = Node.create<FooterOptions>({
  name: 'footer',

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
        tag: 'div[data-type="page-footer"]',
      },
    ]
  },

  renderHTML({ HTMLAttributes }) {
    return ['div', mergeAttributes(this.options.HTMLAttributes, HTMLAttributes, { 'data-type': 'page-footer' }), 0]
  },

  addCommands() {
    return {
      setFooter:
        (attributes = {}) =>
        ({ commands }) => {
          return commands.insertContent(`<div data-type="page-footer">${attributes.content || 'Footer'}</div>`)
        },
    }
  },
})
