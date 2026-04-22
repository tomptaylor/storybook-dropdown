
import { LitElement, html, css } from 'https://cdn.jsdelivr.net/npm/lit@3/+esm';

class ColorDropdown extends LitElement {
  static styles = css`
    select { padding: 8px; font-size: 16px; }
  `;

  static properties = {
    value: { type: String }
  };

  constructor() {
    super();
    this.value = 'red';
  }

  render() {
    return html`
      <select @change=${this.onChange} .value=${this.value}>
        <option value="red">Red</option>
        <option value="green">Green</option>
        <option value="blue">Blue</option>
      </select>
      <p>Selected: ${this.value}</p>
    `;
  }

  onChange(e) {
    this.value = e.target.value;
  }
}

customElements.define('color-dropdown', ColorDropdown);
