export const CHAT_ENDPOINT =
  "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/quediscolepongo-chat";

export const OPEN_CHAT_EVENT = "qdlp-open-chat";
export const SELECT_DEVICE_EVENT = "qdlp-select-device";

export function openChat(initialPrompt?: string) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent(OPEN_CHAT_EVENT, {
      detail: { prompt: initialPrompt || "" },
    })
  );
}

export function selectDeviceInFinder(categoryOrBrand: string, query?: string) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent(SELECT_DEVICE_EVENT, {
      detail: { brand: categoryOrBrand, query: query || "" },
    })
  );
  const el = document.getElementById("buscador");
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}
