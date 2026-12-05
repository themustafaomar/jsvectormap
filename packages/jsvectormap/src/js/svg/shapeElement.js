import { merge } from '../util/index'
import SVGElement from './baseElement'

// Merge a style state into `attrs`, skipping `null` values so they keep the value
// from earlier states, e.g. `selected: { fill: null }` keeps a region's series color
// instead of the default selected fill.
const mergeStyle = (attrs, style) => {
  for (const key in style) {
    if (style[key] !== null && style[key] !== undefined) {
      attrs[key] = style[key]
    }
  }
}

class SVGShapeElement extends SVGElement {
  constructor(name, config, style = {}) {
    super(name, config)

    this.isHovered = false
    this.isSelected = false
    this.style = style
    this.style.current = {}

    this.updateStyle()
  }

  setStyle(property, value) {
    if (typeof property === 'object') {
      merge(this.style.current, property)
    } else {
      merge(this.style.current, { [property]: value })
    }

    this.updateStyle()
  }

  updateStyle() {
    const attrs = {}

    mergeStyle(attrs, this.style.initial)
    mergeStyle(attrs, this.style.current)

    if (this.isHovered) {
      mergeStyle(attrs, this.style.hover)
    }

    if (this.isSelected) {
      mergeStyle(attrs, this.style.selected)

      if (this.isHovered) {
        mergeStyle(attrs, this.style.selectedHover)
      }
    }

    this.set(attrs)
  }
}

export default SVGShapeElement