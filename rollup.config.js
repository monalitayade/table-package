import babel from '@rollup/plugin-babel';
import resolve from '@rollup/plugin-node-resolve';
import terser from '@rollup/plugin-terser';
import postcss from 'rollup-plugin-postcss';

export default {
  input: 'src/FunctionalTable.jsx',
  output: [
    {
      file: 'dist/index.js',
      format: 'cjs',
      name: 'FunctionalTable',
      exports: 'named',
    },
    {
      file: 'dist/index.es.js',
      format: 'es',
    }
  ],
  external: ['react', 'react-dom'],
  plugins: [
    resolve(),
    babel({
      babelHelpers: 'bundled',
      exclude: 'node_modules/**',
      presets: ['@babel/preset-env', '@babel/preset-react'],
    }),
    postcss({
      extract: true,
      modules: false,
    }),
    terser(),
  ],
};
