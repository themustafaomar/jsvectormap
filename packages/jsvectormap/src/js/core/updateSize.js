export default function updateSize() {
  const style = window.getComputedStyle(this.container)

  // Measure the inside of the container (without padding and borders),
  // so the map fits in it and doesn't push the container to grow.
  const width = this.container.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight)
  const height = this.container.clientHeight - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom)

  // A hidden container (e.g. `display: none` in a closed tab or modal) has no size.
  // Skip it, a zero size breaks the map's scale, it gets sized once it's visible.
  if (width <= 0 || height <= 0) {
    return
  }

  this._width = width
  this._height = height
  this._resize()
  this.canvas.setSize(this._width, this._height)
  this._applyTransform()
}
