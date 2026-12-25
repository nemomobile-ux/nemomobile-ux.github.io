// A picture that links to a larger picture opens the larger one over the page.
// The address gets #image=FILE, so Back closes the picture and a shared address opens it.
// Click or Escape closes it. Without JavaScript the link opens the picture itself.
(function () {
	var overlay, picture, opener, pushed = false;

	function isPictureLink(link) {
		return link && link.querySelector('img') && /\.(png|jpe?g|gif|webp)$/i.test(link.pathname);
	}

	function fileName(link) {
		return link.pathname.split('/').pop();
	}

	function show(link) {
		if (!overlay) {
			overlay = document.createElement('div');
			overlay.className = 'lightbox';
			overlay.setAttribute('role', 'dialog');
			overlay.setAttribute('aria-modal', 'true');
			overlay.tabIndex = -1;
			picture = document.createElement('img');
			overlay.appendChild(picture);
			overlay.addEventListener('click', close);
			document.body.appendChild(overlay);
		}
		opener = link;
		picture.src = link.href;
		picture.alt = link.querySelector('img').alt;
		overlay.setAttribute('aria-label', picture.alt);
		overlay.hidden = false;
		overlay.focus();
	}

	function hide() {
		if (!overlay || overlay.hidden) return;
		overlay.hidden = true;
		picture.removeAttribute('src');
		if (opener) opener.focus();
	}

	// Shows the picture named in the address, or hides the overlay
	function sync() {
		var match = /^#image=(.+)$/.exec(location.hash);
		if (match) {
			var links = document.querySelectorAll('a');
			for (var i = 0; i < links.length; i++) {
				if (isPictureLink(links[i]) && fileName(links[i]) === decodeURIComponent(match[1])) {
					show(links[i]);
					return;
				}
			}
		}
		hide();
	}

	function close() {
		if (pushed) {
			pushed = false;
			history.back();
		} else {
			history.replaceState(null, '', location.pathname + location.search);
			hide();
		}
	}

	document.addEventListener('click', function (event) {
		var link = event.target.closest('a');
		if (!isPictureLink(link)) return;
		if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey) return;
		event.preventDefault();
		pushed = true;
		location.hash = 'image=' + encodeURIComponent(fileName(link));
	});

	document.addEventListener('keydown', function (event) {
		if (event.key === 'Escape' && overlay && !overlay.hidden) close();
	});

	window.addEventListener('hashchange', function () {
		if (!/^#image=/.test(location.hash)) pushed = false;
		sync();
	});
	sync();
})();
