document.addEventListener("DOMContentLoaded", () => {
  const input = document.getElementById("inputText");
  const btnReverse = document.getElementById("btnReverse");
  const btnCopy = document.getElementById("btnCopy");
  const output = document.getElementById("output");

  const reverseString = (str) => Array.from(str).reverse().join("");

  btnReverse.addEventListener("click", () => {
    const text = input.value.trim();
    if (!text) {
      output.textContent = "⚠️ Please enter text to reverse.";
      output.classList.add("text-red-500");
      return;
    }
    output.textContent = reverseString(text);
    output.classList.remove("text-red-500");
  });

  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") btnReverse.click();
  });

  btnCopy.addEventListener("click", async () => {
    const text = output.textContent;
    if (text && !text.startsWith("⚠️")) {
      await navigator.clipboard.writeText(text);
      btnCopy.textContent = "Copied ✅";
      btnCopy.classList.replace("bg-gray-700", "bg-green-600");
      setTimeout(() => {
        btnCopy.textContent = "Copy 📋";
        btnCopy.classList.replace("bg-green-600", "bg-gray-700");
      }, 2000);
    }
  });
});
