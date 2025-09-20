const preferredResolutions = ["360p", "240p", "144p"];
const sleep = ms => new Promise(r => setTimeout(r, ms));

function hasAds() {
  const adProgressBar = document.querySelector(".ad-interrupting .ytp-play-progress.ytp-swatch-background-color");
  return adProgressBar != null;
}

function waitFor(condition) {
  const interval = 100;
  const solver = function(condition, resolve) {
    if (condition())
      resolve();
    else
      setTimeout(() => { solver(condition, resolve); }, interval);
  };
  return new Promise(solver.bind(solver, condition));
}

function waitForAdsToEnd() {
  return waitFor(function() { return !hasAds(); });
}

function waitForVideo() {
  return waitFor(function() {
    return document.querySelector('video') != undefined;
  }).then(function() {
    return waitForAdsToEnd();
  });
}

function waitForElement(selector) {
  return waitFor(function() {
    return document.querySelector(selector) != null;
  }).then(function() {
    return document.querySelector(selector);
  });
}

function isMenuOpen(element) {
  return element.attributes["aria-expanded"].value == 'true';
}

function openSettingsMenu() {
  return waitForElement(".ytp-settings-button").then(settingsButton => {
    if (!isMenuOpen(settingsButton)) {
      settingsButton.click();
      return waitFor(function() { return isMenuOpen(settingsButton); });
    }
  });
}

function closeSettingsMenu() {
  return waitForElement(".ytp-settings-button").then(settingsButton => {
    if (isMenuOpen(settingsButton)) {
      settingsButton.click();
      return waitFor(function() { return !isMenuOpen(settingsButton); });
    }
  });
}

function openQualityMenu(repeats = 0) {
  console.log("youtube-res: openQualityMenu called");
  if (repeats > 100)
    throw "repeated more than 100 times";
  return openSettingsMenu().then(() => {
    console.log("youtube-res: openSettingsMenu called");
    if (document.querySelector(".ytp-quality-menu") == null) {
      return waitForElement(".ytp-panel-menu").then(menu => {
        const button = menu.lastElementChild;
        const label = button?.querySelector(".ytp-menuitem-label")?.textContent;

        if (["Qualité", "Quality"].indexOf(label) < 0) {
          return Promise.all([
            closeSettingsMenu(),
            sleep(500),
            openQualityMenu(++repeats)
          ]);
        } else {
          button.click();
          return waitForElement(".ytp-quality-menu");
        }
      });
    }
  });
}

function fetchQualityOptions() {
  return openQualityMenu().then(function() {
    return Array.from(document.querySelectorAll('.ytp-menuitem'));
  }).catch(function(error) {
    console.log("youtube-res: fetchQualityOptions failed to open quality menu", error);
    return [];
  });
}

async function setQuality(quality) {
  const qualityOptions = await fetchQualityOptions();
  const selection = qualityOptions.filter((el) => el.innerText == quality)[0];

  if (selection)
  {
    selection.click();
    await sleep(100);
  }
  await closeSettingsMenu();
  return selection != null;
}

function setAnyQuality(qualities) {
  const quality = qualities.shift();
  return setQuality(quality).then(result => {
    if (!result && qualities.length)
      return setAnyQuality(qualities);
  });
}

function setQualityFromSettings() {
  chrome.storage.sync.get("yt-default-res", function(value) {
    setAnyQuality(value["yt-default-res"]);
  });
}

function isVideoPage() {
  return location.href.indexOf("watch") > 0;
}

function run() {
  if (isVideoPage())
    setQualityFromSettings();
}

run();

navigation.addEventListener('navigate', () => {
  sleep(2000).then(run);
});
