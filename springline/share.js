// Embedded games can be denied clipboard permission. Keep the invitation selectable.
window.springlineShare = function (text) {
  const dialog = document.createElement("dialog");
  dialog.style.cssText = "width:min(80vw,360px);border:3px solid #35233e;border-radius:22px;background:#fff7df;color:#35233e;font:bold 18px system-ui;text-align:center";
  const title = document.createElement("div");
  title.textContent = "Share with friends";
  const input = document.createElement("textarea");
  input.readOnly = true;
  input.value = text;
  input.rows = 5;
  input.style.cssText = "box-sizing:border-box;width:100%;margin:14px 0;padding:10px;border-radius:10px;font:16px system-ui;resize:none";
  input.setAttribute("aria-label", "Share text");
  input.onclick = () => input.select();
  dialog.append(title, input);
  function button(label, action) {
    const b = document.createElement("button");
    b.textContent = label;
    b.style.cssText = "background:#ffda68;color:inherit;border:2px solid;border-radius:14px;padding:9px 14px;margin:4px;cursor:pointer;font:bold 16px system-ui";
    b.onclick = action;
    dialog.append(b);
  }
  if (navigator.share) button("Share", async () => {
    try {
      await navigator.share({text});
      dialog.close();
    } catch (e) {
      if (e.name !== "AbortError") input.select();
    }
  });
  button("Copy", async () => {
    input.select();
    try {
      await navigator.clipboard.writeText(text);
      title.textContent = "Copied!";
    } catch {
      title.textContent = "Use your device’s Copy command";
      input.select();
    }
  });
  button("Close", () => dialog.close());
  dialog.onclose = () => dialog.remove();
  document.body.append(dialog);
  dialog.showModal();
  input.select();
};
