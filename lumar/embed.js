// Embeds a house on any website:
//   <script type="module" src="https://YOUR-HOST/embed.js"></script>
//   <lumar-house house="eos-d-134"></lumar-house>
// Attributes: house (folder name), ui ("full" | "none"), title.
// Methods: view(name), room(no), light(key), mode(name), camera({from,to,fov}), build(0..1), interactive(bool: hand control to the visitor, with the controls shown).
// Events: "ready" and "state" (event.detail describes what the visitor is looking at).
const base = new URL('.', import.meta.url);

class LumarHouse extends HTMLElement {
  #frame; #queue = []; #ready = false;
  connectedCallback() {
    if (this.#frame) return;
    const url = new URL(`houses/${encodeURIComponent(this.getAttribute('house'))}/index.html`, base); url.searchParams.set('embed', this.getAttribute('ui') || 'full');
    const f = this.#frame = document.createElement('iframe'); f.src = url; f.title = this.getAttribute('title') || '3D model hiše'; f.allow = 'fullscreen'; f.loading = this.getAttribute('loading') || 'lazy'; f.style.cssText = 'display:block;width:100%;height:100%;border:0;outline:0';
    if (!this.style.display) this.style.display = 'block'; this.append(f); addEventListener('message', this.#receive);
  }
  disconnectedCallback() { removeEventListener('message', this.#receive); this.#frame?.remove(); this.#frame = null; this.#ready = false; }
  #receive = e => {
    if (!this.#frame || e.source !== this.#frame.contentWindow || e.data?.source !== 'lumar-house') return;
    if (e.data.type === 'ready') { this.#ready = true; this.#queue.splice(0).forEach(m => this.#post(m)); }
    this.dispatchEvent(new CustomEvent(e.data.type, { detail: e.data.detail }));
  };
  #post(m) { this.#ready ? this.#frame.contentWindow.postMessage({ target: 'lumar-house', ...m }, new URL(this.#frame.src).origin) : this.#queue.push(m); }
  view(name) { this.#post({ do: 'view', value: name }); }
  room(no) { this.#post({ do: 'room', value: no }); }
  light(key) { this.#post({ do: 'light', value: key }); }
  mode(name) { this.#post({ do: 'mode', value: name }); }
  camera(pose) { this.#post({ do: 'camera', value: pose }); }
  build(t) { this.#post({ do: 'build', value: t }); }
  interactive(on) { this.#post({ do: 'interactive', value: !!on }); }
}
customElements.define('lumar-house', LumarHouse);
