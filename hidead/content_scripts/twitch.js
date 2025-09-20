const adPlaybackRate = 1;
const lowVolume = 0.1;

function hasAds() {
  return document.querySelector(".picture-by-picture-player:not(.picture-by-picture-player--collapsed)") != null;
}

function bsod() {
  const rectangle = document.createElement("div");
  rectangle.style.backgroundColor = "black";
  rectangle.style.position = "absolute";
  rectangle.style.top = rectangle.style.left = rectangle.style.bottom = rectangle.style.right = "0";
  return rectangle;
}

class AdFixer {
  constructor() {
    setInterval(this.refreshStatus.bind(this), 1000);
  }

  get video() {
    return document.querySelector("video");
  }

  get container() {
    return document.querySelector(".persistent-player");
  }

  set adsPlaying(value) {
    if (value !== this.adsPlaying)
      value ? this.onAdsStarted() : this.onAdsStopped();
    this._adsPlaying = value;
  }

  get adsPlaying() {
    return this._adsPlaying === true;
  }

  refreshStatus() {
    this.adsPlaying = hasAds();
    if (this.adsPlaying)
      this.video.volume = lowVolume;
  }

  onAdsStarted() {
    this.bsod = bsod();
    this.video.playbackRate = adPlaybackRate;
    this.volumeBackup = this.video.volume;
    this.video.volume = lowVolume;
    this.container.appendChild(this.bsod);
  }

  onAdsStopped() {
    this.video.volume = this.volumeBackup;
    this.container.removeChild(this.bsod);
    this.bsod = null;
  }
}

window.adFixer = new AdFixer();
