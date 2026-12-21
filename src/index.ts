import { App } from "./App";
import { getIpApi } from "./entities/ip/api/getIpApi";
import { Spinner } from "./shared/ui/Spinner/Spinner";

const root = document.querySelector<HTMLDivElement>("#app");

if (!root) {
  throw new Error("Не найден корневой элемент #app");
}

root.innerHTML = App();

const button = document.querySelector<HTMLButtonElement>("#get-ip-btn");
const result = document.querySelector<HTMLDivElement>("#ip-result");

if (button && result) {
  button.addEventListener("click", async () => {
    button.disabled = true;
    result.classList.remove("ip-viewer__result--success", "ip-viewer__result--error");
    result.innerHTML = Spinner();

    try {
      const ip = await getIpApi();
      result.textContent = ip;
      result.classList.add("ip-viewer__result--success");
    } catch {
      result.textContent = "Не удалось загрузить IP. Попробуйте позже.";
      result.classList.add("ip-viewer__result--error");
    } finally {
      button.disabled = false;
    }
  });
}