'use strict';

const prizeNameMap = {
	'Eastern Palace - Prize': 'Eastern Palace Prize',
	'Desert Palace - Prize': 'Desert Palace Prize',
	'Tower of Hera - Prize': 'Tower of Hera Prize',
	'Palace of Darkness - Prize': 'Palace of Darkness Prize',
	'Thieves\' Town - Prize': 'Thieves Town Prize',
	'Skull Woods - Prize': 'Skull Woods Prize',
	'Swamp Palace - Prize': 'Swamp Palace Prize',
	'Ice Palace - Prize': 'Ice Palace Prize',
	'Misery Mire - Prize': 'Misery Mire Prize',
	'Turtle Rock - Prize': 'Turtle Rock Prize',
	'Eastern Palace': 'Eastern Palace Prize',
	'Desert Palace': 'Desert Palace Prize',
	'Tower of Hera': 'Tower of Hera Prize',
	'Palace of Darkness': 'Palace of Darkness Prize',
	'Thieves Town': 'Thieves Town Prize',
	'Skull Woods': 'Skull Woods Prize',
	'Swamp Palace': 'Swamp Palace Prize',
	'Ice Palace': 'Ice Palace Prize',
	'Misery Mire': 'Misery Mire Prize',
	'Turtle Rock': 'Turtle Rock Prize',
	'Crystal 1': 'bluecrystal',
	'Crystal 2': 'bluecrystal',
	'Crystal 3': 'bluecrystal',
	'Crystal 4': 'bluecrystal',
	'Crystal 5': 'redcrystal',
	'Crystal 6': 'redcrystal',
	'Crystal 7': 'bluecrystal',
	'Blue Pendant': 'crappendant',
	'Red Pendant': 'crappendant',
	'Green Pendant': 'greenpendant'
}

class Settings {

	#settings = {
		oneMap: 0,
		multi: 1,
		single: 1,
		dropDown: 1,
		visible: 1,
		overworld: 1,
		connectors: 1,
		useMaps: 1,
		ogSephs: 0,
		autoTracking: 0,
		autoTrackingPort: 8080,
		spoiler: '',
	};

	constructor() {
		$('#load-button').on('click', () => {
			const ogSephs = $('#enable-og-sephs').is(':checked') ? 1 : 0;
			const useMaps = $('#enable-maps').is(':checked') ? 1 : 0;

			$('body').addClass(ogSephs ? 'og-sephs' : 'new-icons');
			if (!useMaps) {
				for (const el of $('.map-container')) {
					$(el).css('display', 'none');
				}
			}
		});
	}

	getSettings() {
		return {
			oneMap: $('#enable-one-map').is(':checked') ? 1 : 0,
			multi: $('#enable-multi').is(':checked') ? 1 : 0,
			single: $('#enable-single').is(':checked') ? 1 : 0,
			dropDown: $('#enable-drop-down').is(':checked') ? 1 : 0,
			visible: $('#enable-visible').is(':checked') ? 1 : 0,
			overworld: $('#enable-overworld').is(':checked') ? 1 : 0,
			connectors: $('#enable-connectors').is(':checked') ? 1 : 0,
			ogSephs: $('#enable-og-sephs').is(':checked') ? 1 : 0,
			useMaps: $('#enable-maps').is(':checked') ? 1 : 0,
			autoTracking: $('#enable-auto-tracking').is(':checked') ? 1 : 0,
			autoTrackingPort: $('#auto-tracking-port').val(),
			spoiler: this.parseSpoiler($('#spoiler').val() || ''),
		};
	}

	parseSpoiler(text) {
		if (text === '') {
			return null;
		}
		try {
			const isDR = text.indexOf('<=>') >= 0;
			const entranceMap = {};
			const prizeMap = {};
			if (isDR) {
				const entrancesIndex = text.indexOf('Entrances:');
				const locationsIndex = text.indexOf('Locations:');
				const endLocationsIndex = text.indexOf('Ganons Tower - Validation Chest');

				const mapping = text.slice(entrancesIndex, locationsIndex).split('\n');
				for (const line of mapping) {
					let split;
					if (line.indexOf('<=>') >= 0) {
						split = line.split('<=>');
					} else if (line.indexOf('=>') >= 0) {
						split = line.split('=>');
					} else {
						continue;
					}
					entranceMap[split[0].trim()] = split[1].trim();
				}

				const locations = text.slice(locationsIndex, endLocationsIndex).split('\n');
				for (const line of locations) {
					const [location, item] = line.split(':');
					if (!item || !prizeNameMap[location.trim()] || !prizeNameMap[item.trim()]) {
						continue;
					}
					prizeMap[prizeNameMap[location.trim()]] = prizeNameMap[item.trim()];
				}
			} else {
				const spoiler = JSON.parse(text);
				for (const entrance of spoiler.Entrances) {
					if (entrance.exit !== 'Chris Houlihan Room Exit') {
						entranceMap[entrance.entrance] = entrance.exit;
					}
				}
				for (const [dungeon, prize] of Object.entries(spoiler.Prizes)) {
					prizeMap[prizeNameMap[dungeon]] = prizeNameMap[prize];
				}
			}

			return { entranceMap, prizeMap };
		} catch (e) {
			console.error(e.message);
			return null;
		}
	}

	save() {
		return JSON.parse(JSON.stringify(this.getSettings()));
	}

	load(config) {
		Object.assign(this.#settings, config);
		$('#enable-one-map').prop('checked', !!this.#settings.oneMap);
		$('#enable-drop-down').prop('checked', !!this.#settings.dropDown);
		$('#enable-multi').prop('checked', !!this.#settings.multi);
		$('#enable-single').prop('checked', !!this.#settings.single);
		$('#enable-visible').prop('checked', !!this.#settings.visible);
		$('#enable-overworld').prop('checked', !!this.#settings.overworld);
		$('#enable-connectors').prop('checked', !!this.#settings.connectors);
		$('#enable-maps').prop('checked', !!this.#settings.useMaps);
		$('#enable-og-sephs').prop('checked', !!this.#settings.ogSephs);
		$('#enable-auto-tracking').prop('checked', !!this.#settings.autoTracking);
		$('#auto-tracking-port').val(this.#settings.autoTrackingPort);
	}
}