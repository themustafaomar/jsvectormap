import resolve from '@rollup/plugin-node-resolve'
import babel from '@rollup/plugin-babel'
import autoprefixer from 'autoprefixer'
import scss from 'rollup-plugin-scss'
import postcss from 'postcss'

export default {
  input: 'src/js/index.js',
  output: {
    name: 'jsVectorMap',
    file: 'dist/jsvectormap.esm.js',
    format: 'es',
  },
  plugins: [
    resolve(),
    babel({
      babelHelpers: 'bundled',
    }),
    scss({
      processor: css => postcss([ autoprefixer ]).process(css, { from: undefined }).then(result => result.css),
      output: 'dist/jsvectormap.css',
      outputStyle: 'expanded',
      silenceDeprecations: ['legacy-js-api'],
    }),
  ]
}