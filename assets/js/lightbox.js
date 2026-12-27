// A picture that links to a larger picture opens the larger one over the page.
// The address gets #image=FILE, so Back closes the picture and a shared address opens it.
// Left and Right, or the arrows at the screen edges, show the previous and next picture.
// The pictures slide like on a film roll; the neighbors load in the background.
// Click or Escape closes it. Without JavaScript the link opens the picture itself.
(function () {
	var overlay, picture, previous, next, opener, pushed = false;
	var preloaded = {};

	function isPictureLink(link) {
		return link && link.querySelector('img') && /\.(png|jpe?g|gif|webp)$/i.test(link.pathname);
	}

	function fileName(link) {
		return link.pathname.split('/').pop();
	}

	function pictureLinks() {
		return Array.prototype.filter.call(document.querySelectorAll('a'), isPictureLink);
	}

	function arrow(className, label, delta) {
		var button = document.createElement('button');
		button.className = className;
		button.setAttribute('aria-label', label);
		button.innerHTML = '<i class="fas ' + (delta < 0 ? 'fa-chevron-left' : 'fa-chevron-right') + '"></i>';
		button.addEventListener('click', function (event) {
			event.stopPropagation();
			step(delta);
		});
		overlay.appendChild(button);
		return button;
	}

	function preload(link) {
		if (!link || preloaded[link.href]) return;
		preloaded[link.href] = new Image();
		preloaded[link.href].src = link.href;
	}

	// The new picture waits off the screen until it is decoded, so nothing blinks
	function slide(link, delta) {
		var outgoing = picture;
		picture = document.createElement('img');
		picture.alt = link.querySelector('img').alt;
		picture.src = link.href;
		var reduced = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
		if (!picture.animate || !picture.decode || reduced) {
			overlay.replaceChild(picture, outgoing);
			return;
		}
		var incoming = picture;
		incoming.style.transform = 'translateX(' + delta * 100 + 'vw)';
		overlay.insertBefore(incoming, previous);
		incoming.decode().catch(function () {}).then(function () {
			var options = { duration: 300, easing: 'ease-out' };
			outgoing.animate([
				{ transform: 'none' },
				{ transform: 'translateX(' + -delta * 100 + 'vw)' }
			], options).onfinish = function () {
				outgoing.remove();
			};
			incoming.style.transform = '';
			incoming.animate([
				{ transform: 'translateX(' + delta * 100 + 'vw)' },
				{ transform: 'none' }
			], options);
		});
	}

	function show(link, delta) {
		if (!overlay) {
			overlay = document.createElement('div');
			overlay.className = 'lightbox';
			overlay.setAttribute('role', 'dialog');
			overlay.setAttribute('aria-modal', 'true');
			overlay.tabIndex = -1;
			picture = document.createElement('img');
			overlay.appendChild(picture);
			previous = arrow('lightbox-previous', 'Previous picture', -1);
			next = arrow('lightbox-next', 'Next picture', 1);
			overlay.addEventListener('click', close);
			document.body.appendChild(overlay);
		}
		opener = link;
		if (delta && !overlay.hidden) {
			slide(link, delta);
		} else {
			picture.src = link.href;
			picture.alt = link.querySelector('img').alt;
		}
		overlay.setAttribute('aria-label', picture.alt);
		var links = pictureLinks();
		var index = links.indexOf(link);
		previous.hidden = index <= 0;
		next.hidden = index >= links.length - 1;
		preload(links[index - 1]);
		preload(links[index + 1]);
		overlay.hidden = false;
		overlay.focus();
	}

	function hide() {
		if (!overlay || overlay.hidden) return;
		overlay.hidden = true;
		picture.removeAttribute('src');
		if (opener) opener.focus();
	}

	// The address changes in place, so Back still closes the overlay
	function step(delta) {
		var links = pictureLinks();
		var link = links[links.indexOf(opener) + delta];
		if (!link) return;
		history.replaceState(null, '', '#image=' + encodeURIComponent(fileName(link)));
		show(link, delta);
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
		if (!overlay || overlay.hidden) return;
		if (event.key === 'Escape') {
			close();
		} else if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) {
			// Alt+Left is Back
		} else if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
			event.preventDefault();
			step(event.key === 'ArrowLeft' ? -1 : 1);
		}
	});

	window.addEventListener('hashchange', function () {
		if (!/^#image=/.test(location.hash)) pushed = false;
		sync();
	});
	sync();
})();
