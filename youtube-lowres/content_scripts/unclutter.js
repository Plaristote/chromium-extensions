const css = {
  endscreen: ".ytp-endscreen-content { display: none; }",
  suggestions: "#columns #secondary, .ytd-watch-next-secondary-results-renderer { display: none; }"
};

function waitFor(condition) {
  const interval = 500;
  const solver = function(condition, resolve) {
    if (condition())
      resolve();
    else
      setTimeout(() => { solver(condition, resolve); }, interval);
  };
  return new Promise(solver.bind(solver, condition));
}

function getStyle() {
  return document.querySelector("style");
}

function run() {
  waitFor(getStyle).then(function() {
    const style = getStyle();
    for (let key in css)
      style.textContent += css[key];
  });
}

run();
