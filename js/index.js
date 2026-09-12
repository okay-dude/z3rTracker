'use strict';

$(function() {
	if (location.search === '') {
		window.open('./index.html?load','Berserker\'s Tracker by GGW','directories=no,titlebar=no,toolbar=no,location=no,status=no,menubar=no,scrollbars=no');
		return;
	}
	$('body').css('display', 'block');
	const configurable = {};
	
	const zoomer = new Zoomer();
	const mover = new Mover();
	const resizer = new Resizer();
	const settings = new Settings();
	
	const menuEl = $('.menu-container')[0];
	
	for (const trackerEl of $('.map-tracker')) {
	  trackerEl.appendChild(menuEl.cloneNode(true));
	  const tracker = new MapTracker(trackerEl, zoomer, settings);
	  const id = trackerEl.id;
	  configurable[id] = tracker;
	}
	const connectors = $('#connectors')[0];
	for (const icon of $(menuEl).find('.icon[data-connector="true"]')) {
	  connectors.appendChild(icon.cloneNode(true));
	}

	$('body').on('click', '#connectors .icon', e => {
		const icon = e.target.closest('.icon');
		if (icon) {
			$(icon).toggleClass('used');
		}
	});
	
	menuEl.remove();
	

	const oneMap = new OneMap(settings);
	const textTracker = new TextTracker(settings);
	const autoTracker = new AutoTracker(settings, textTracker);
	Object.assign(configurable, { settings, mover, resizer, zoomer });
	
	const config = new Config(configurable);
	window.download = () => config.download();
});
