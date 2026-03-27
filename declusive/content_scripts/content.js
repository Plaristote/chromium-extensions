const regex = /[\.··⋅\-](rice|ice|le|lle|ne|nne|fe|se|euse|e)([\.··⋅]?s)?/gi;
const punctuation = [undefined, ' ', ' ', ' ', '.', '…', ':', ';', ',', '-', ')', "\n", "\r"];
const tagBlacklist = ["SCRIPT", "STYLE"];
const replacers = [
  { pattern: /tou[\.··⋅\-]te[\.··⋅\-]s/gi, replacement: "tous" },
  { pattern: /toustes/gi, replacement: "tous" },
  { pattern: /touste/gi, replacement: "tout" },
  { pattern: /celleux/gi, replacement: "ceux" },
  { pattern: /iels/gi, replacement: "ils" },
  { pattern: /iel/gi, replacement: "il" },
  { pattern: /elleux/gi, replacement: "eux" }
];
let mutationObserver;

function runReplacer(replacer, text) {
  var newText = "";
  var match;
  var lastIndex = 0;

  while (match = replacer.pattern.exec(text)) {
    const precededByChar = text[match.index - 1];
    const followedByChar = text[match.index + match[0].length];

    if (punctuation.indexOf(followedByChar) < 0 || punctuation.indexOf(precededByChar) < 0)
      continue ;
    for (var ii = lastIndex ; ii < text.length && ii < match.index ; ++ii)
      newText += text[ii];
    if (match[0][0].toUpperCase() == match[0][0])
      newText += replacer.replacement[0].toUpperCase();
    else
      newText += replacer.replacement[0];
    newText += replacer.replacement.slice(1);
    lastIndex = match.index + match[0].length;
  }
  for (var ii = lastIndex ; ii < text.length ; ++ii)
    newText += text[ii];
  return newText;
}

function replaceWords(text) {
  replacers.forEach(replacer => {
    text = runReplacer(replacer, text);
  });
  return text;
}

function replaceInclusiveWriting(text) {
  var newText = "";
  var match;
  var lastIndex = 0;

  while (match = regex.exec(text)) {
    const followedByChar = text[match.index + match[0].length];

    if (punctuation.indexOf(followedByChar) < 0)
      continue ;
    for (var ii = lastIndex ; ii < text.length && ii < match.index ; ++ii)
      newText += text[ii];
    if (match[0][match[0].length - 1] === 's' && text[match.index - 1] !== 's')
      newText += 's';
    lastIndex = match.index + match[0].length;
  }
  for (var ii = lastIndex ; ii < text.length ; ++ii)
    newText += text[ii];
  return replaceWords(newText);
}

function replaceInclusiveWritingIn(node) {
  const modifiedText = replaceInclusiveWriting(node.textContent);

  if (node.textContent !== modifiedText)
	{
		//console.log("[x]", node.textContent);
    node.textContent = modifiedText;
	}
	//else
	//	console.log("[ ]", node.textContent);
}

function exploreNode(node) {
  switch (node.nodeType) {
  case Node.TEXT_NODE:
    replaceInclusiveWritingIn(node);
    break ;
  case Node.ELEMENT_NODE:
    if (tagBlacklist.indexOf(node.tagName) < 0)
      node.childNodes.forEach(exploreNode);
    break ;
  }
}

function run() {
  console.info("Chromium Declusif Extension running...");
  exploreNode(document.body);
}

function start() {
  mutationObserver = new MutationObserver(function (mutations) {
    mutations.forEach(function (mutation) {
      mutation.addedNodes.forEach(exploreNode);
    });
  });
  mutationObserver.observe(document.body, {characterData: true, childList: true, subtree: true});
  run();
}

function stop(observer) {
  mutationObserver.disconnect();
}

if (typeof chrome !== "undefined") {
  chrome.runtime.onMessage.addListener(function(request, sender, callback) {
    console.log("Chromium Declusif Extension received request", request.declusive);
    switch (request.declusive) {
      case true:  return start();
      case false: return stop();
    }
  });
} else {
  start();
}
