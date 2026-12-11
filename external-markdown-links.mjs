// Add new-tab attributes to external Markdown links during the static build.
export default function externalMarkdownLinks(site) {
  return (tree) => {
    function visit(node) {
      if (node.type === 'element' && node.tagName === 'a' && typeof node.properties?.href === 'string') {
        const href = node.properties.href;
        try {
          const url = new URL(href, site);
          if ((url.protocol === 'https:' || url.protocol === 'http:') && url.origin !== new URL(site).origin) {
            node.properties.target = '_blank';
            node.properties.rel = ['noopener', 'noreferrer'];
          }
        } catch {
          // Leave malformed links alone.
        }
      }
      node.children?.forEach(visit);
    }
    visit(tree);
  };
}
