chrome.commands.onCommand.addListener((command) => {
  if (command === "open-one-tab") {
    chrome.tabs.create({
      url: chrome.runtime.getURL("index.html")
    });
  }
});