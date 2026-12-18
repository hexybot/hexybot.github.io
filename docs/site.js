const apply = document.querySelector("#apply");
const before = document.querySelector("#before");
const after = document.querySelector("#after");
const statusLine = document.querySelector("#status");

apply.hidden = false;
apply.addEventListener("click", () => {
  const fixed = !before.hidden;
  before.hidden = fixed;
  after.hidden = !fixed;
  statusLine.classList.toggle("resolved", fixed);
  statusLine.lastChild.textContent = fixed ? " No findings" : " 1 finding";
  apply.querySelector("span").textContent = fixed ? "Reset example" : "Try the fix";
  apply.querySelector("use").setAttribute("href", fixed ? "#branch" : "#arrow");
});

for (const button of document.querySelectorAll(".copy")) {
  if (!navigator.clipboard?.writeText) continue;
  const code = document.getElementById(button.getAttribute("aria-controls"));
  const label = button.querySelector("span");
  button.hidden = false;
  label.setAttribute("aria-live", "polite");
  let reset;
  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(code.textContent);
      label.textContent = "Copied";
      button.querySelector("use").setAttribute("href", "#tick");
    } catch {
      const range = document.createRange();
      range.selectNodeContents(code);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      label.textContent = "Copy selected text";
    }
    clearTimeout(reset);
    reset = setTimeout(() => {
      label.textContent = "Copy";
      button.querySelector("use").setAttribute("href", "#copy");
    }, 2600);
  });
}
