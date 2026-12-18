module.exports = function viteEnvBabelPlugin({ types: t }) {
  return {
    visitor: {
      MetaProperty(path) {
        if (path.node.meta.name === 'import' && path.node.property.name === 'meta') {
          path.replaceWith(t.identifier('process'));
        }
      },
    },
  };
};
