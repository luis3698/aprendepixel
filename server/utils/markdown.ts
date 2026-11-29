import MarkdownIt from 'markdown-it'

/** HTML crudo deshabilitado: el contenido nunca puede inyectar scripts. */
const md = new MarkdownIt({ html: false, linkify: true, typographer: true, breaks: false })

// Enlaces externos en pestaña nueva y sin acceso al opener.
const defaultLink = md.renderer.rules.link_open ?? ((tokens, idx, opts, _env, self) => self.renderToken(tokens, idx, opts))
md.renderer.rules.link_open = (tokens, idx, opts, env, self) => {
  const token = tokens[idx]!
  const href = String(token.attrGet('href') ?? '')
  if (/^https?:\/\//.test(href)) {
    token.attrSet('target', '_blank')
    token.attrSet('rel', 'noopener noreferrer')
  }
  return defaultLink(tokens, idx, opts, env, self)
}

export const renderMd = (src: string) => md.render(src)
export const renderMdInline = (src: string) => md.renderInline(src)
