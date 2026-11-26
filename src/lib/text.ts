/**
 * 安全的行内 Markdown 渲染：先对 HTML 进行转义，再把 *斜体* 转为 <em>。
 * 仅用于论文标题等短文本，避免直接注入 HTML（XSS 防护）。
 */
export function escapeHtml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function inlineMd(s: string): string {
  return escapeHtml(s).replace(/\*([^*]+)\*/g, '<em>$1</em>');
}

export function stripMd(s: string): string {
  return s.replace(/\*([^*]+)\*/g, '$1');
}
