browser.contextMenus.onClicked.addListener(function (word) {
  if (word.selectionText !== undefined) {
    browser.tabs.create({
      url:
        "https://vow.sa.ya/mov3.php?u=" +
        encodeURIComponent(word.selectionText),
      active: false,
    });
  } else {
    var query = word.linkUrl !== undefined ? word.linkUrl : word.srcUrl;
    browser.tabs.create({
      url: "https://vow.sa.ya/h265.php?url=" + encodeURIComponent(query),
      active: false,
    });
  }
});
browser.contextMenus.create({
  title: "VOW Preview",
  contexts: ["link", "video", "selection"],
  id: "vowsaya",
});
