chrome.contextMenus.create({
  title: "VOW Preview",
  contexts:["link","video","selection"],
  id: "v2"
});
chrome.contextMenus.onClicked.addListener(function (word){
	if(word.selectionText!==undefined){
		chrome.tabs.create({url: "https://vow.sa.ya/mov3.php?u="+encodeURIComponent(word.selectionText),active:false});
	}else{	
	  var query=(word.linkUrl!==undefined)?word.linkUrl:word.srcUrl;
	  // chrome.tabs.create({url: "https://gps.networkreverse.com/mov/info.php?url=" + encodeURIComponent(query),active: false});
	  chrome.tabs.create({url: "https://vow.sa.ya/h265.php?url=" + encodeURIComponent(query),active: false});
	}
})
