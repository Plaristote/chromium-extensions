document.addEventListener("DOMContentLoaded", function() {
  const options = ["144p", "240p", "360p", "480p", "720p"];
  const select = document.querySelector("select");
  const display = document.querySelector("#priority-display");

  function updateDisplay() {
    chrome.storage.sync.get("yt-default-res", function(value) {
      display.innerText = JSON.stringify(value["yt-default-res"]);
    });
  }

  select.addEventListener("change", function() {
    const option = select.querySelector("option:checked");
    const value = option.value;
    const result = [];
    const index = options.indexOf(value);

    if (index < 0)
      return ;
    for (let i = index ; i >= 0 ; i--)
      result.push(options[i]);
    for (let i = index + 1 ; i < options.length ; i++)
      result.push(options[i]);
    chrome.storage.sync.set({ "yt-default-res": result }, function() {
      updateDisplay();
    });
  });

  updateDisplay();
});
