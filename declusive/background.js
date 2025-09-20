chrome.action.onClicked.addListener(function(tab) {
  if (tab.declusiveEnabled) return ;
  chrome.action.setIcon({tabId: tab.id, path: "icons/enabled.png"});
  chrome.tabs.sendMessage(tab.id, { declusive: true });
  tab.declusiveEnabled = true;
});
