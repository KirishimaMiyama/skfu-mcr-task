import type { Component } from "../../shared/lib/components/types";
import "./IpViewer.css";

export const IpViewer: Component = () => {
  return `
    <section class="ip-viewer">
      <h1 class="ip-viewer__title">Мой IP-адрес</h1>
      <button id="get-ip-btn" class="ip-viewer__button" type="button">
        Показать мой IP
      </button>
      <div id="ip-result" class="ip-viewer__result"></div>
    </section>
  `;
};