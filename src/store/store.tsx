import type { Action, ThunkAction } from '@reduxjs/toolkit';
import { combineReducers, configureStore } from '@reduxjs/toolkit';
import {
	persistStore,
	persistReducer,
	createMigrate,
	PersistConfig,
	FLUSH,
	REHYDRATE,
	PAUSE,
	PERSIST,
	PURGE,
	REGISTER
} from 'redux-persist';
import autoMergeLevel1 from 'redux-persist/lib/stateReconciler/autoMergeLevel1';
import storage from 'redux-persist/lib/storage';
import scrollReducer, {ScrollState} from './scrollSlice';
import historyReducer, {HistoryState} from './historySlice';
import searchReducer, {SearchState} from './searchSlice';
import displayTableReducer, {DisplayTableState} from './displayTableSlice';
import bookmarksReducer, {BookmarkDB, BookmarkGroup, BookmarkState, Catalog} from './bookmarksSlice';
import settingsReducer, {initialState as settings, SettingsState} from './settingsSlice';
import accordionReducer, { AccordionState } from './accordionSlice';

interface InitialAppState {
	scroll: ScrollState
	history: HistoryState
	search: SearchState
	displayTable: DisplayTableState
	bookmarks: BookmarkState
	settings: SettingsState
	accordion: AccordionState
}

const migrations = {
	10: (state: any) => {
		const {bookmarks, ...unchangedState} = state;
		const {order, db, ...etc} = bookmarks;
		const newDb: BookmarkDB = {};
		Object.entries(etc).forEach(([color, group]) => {
			newDb[`original-${color as string}`] = group as BookmarkGroup;
		});
		const catalog: Catalog = {};
		Object.entries(db).forEach(([link, ids]) => {
			catalog[link] = (ids as string[]).map(id => `original-${id}`);
		});
		return {
			...unchangedState,
			bookmarks: {
				order: order.map((id: string) => `original-${id}`),
				db: newDb,
				catalog
			}
		}
	},
	/*11: (state: any) => {
		const {displayTable, ...unchangedState} = state;
		// Reset tables that have been modified since the last update
		const modifiedTables: string[] = [
			"sorcerer archetypes",
			"bloodrager archetypes",
			"unchained summoner archetypes"
		];
		const {actives: a, filters: f} = displayTable as DisplayTableState;
		const actives = {...a};
		const filters = {...f};
		modifiedTables.forEach(id => {
			delete actives[id];
			delete filters[id];
		});
		return {
			...unchangedState,
			displayTable: {
				actives,
				filters
			}
		}
	}, */
	12: (state: any) => {
		const unchangedState = {...state};
		// Reset all tables, as the store format has greatly changed
		const displayTable: DisplayTableState = {};
		return {
			...unchangedState,
			displayTable
		};
	},
	13: (state: any) => {
		const {bookmarks, ...unchangedState} = state;
		// Fix all link changes since the last update
		const {order, db: oldDB, catalog: oldCat} = bookmarks;
		// FIX:
		//   greaterexploit => exploit,
		//   legendaryspirit, outsiderspirit => spirit
		//   stanceragepower => ragepower
		//   magusarcana => arcana
		//   hellknightorder => hkorder
		//   bardicmasterpiece => masterpiece
		//   bloodragebloodline => blrgbloodline
		//   sorcererbloodline => sorcbloodline
		//   socialtalent => soctalent
		//   vigilantetalent => vigtalent
		//   investigatortalent => invtalent
		//   arcanediscovery => arcanedisc
		//   unchainedevolution => unchevolution
		//   tech-cybertech => tech-cyber
		//   tech-pharmaceutical => tech-pharma
		//   magic-augmentation => magic-aug
		//   magic-fleshcrafting => magic-fleshcraft
		//   prestigeclass => pclass
		//
		//   oath/oath_against_X, oath/oath_of_X => oath/X

		const db: BookmarkDB = {};
		const catalog: Catalog = {};

		const replacerHKOrder = /(^[/]?)hellknight(order[/])/;
		const replacementHKOrder = "$1hk$2";
		const replacerTalents = /(?:(^[/]?soc)ial|(^[/]?vig)ilante|(^[/]?inv)estigator)(talent[/])/;
		const replacementTalents = "$1$2$3$4";
		const replacerBloodrager = /(^[/]?)bloodrager(bloodline[/])/;
		const replacementBloodrager = "$1blrg$2";
		const replacerExploitSpiritRagePowerArcanaMstrPiece = /(^[/]?)(?:greater(exploit[/])|(?:outsider|legendary)(spirit[/])|stance(ragepower[/])|magus(arcana[/])|bardic(masterpiece[/]))/;
		const replacementExploitSpiritRagePowerArcanaMstrPiece = "$1$2$3$4$5$6";
		const replacerTechMagicArcane = /(?:(^[/]?tech-cyber)tech|(^[/]?tech-pharma)ceutical|(^[/]?magic-aug)mentation|(^[/]?magic-fleshcraft)ing|(^[/]?arcanedisc)overy)([/])/;
		const replacementTechMagicArcane = "$1$2$3$4$5$6";
		const replacerMstrPieceSorcUnchEvoPClass = /(^[/]?sorc)erer(bloodline[/])|(^[/]?unch)ained(evolution[/])|(^[/]?p)restige(class[/])/;
		const replacementMstrPieceSorcUnchEvoPClass = "$1$2$3$4$5$6";
		const replacerOaths = /(^[/]?oath[/])oath_(?:against|of)_/;
		const replacementOaths = "$1";

		Object.keys(oldDB).forEach(id => {
			const {color, title, contents:c, hidden} = oldDB[id] as BookmarkGroup;
			db[id] = {
				color,
				title,
				contents: c.map(pair =>
					[
						pair[0]
							.replace(replacerTalents, replacementTalents)
							.replace(replacerBloodrager, replacementBloodrager)
							.replace(replacerExploitSpiritRagePowerArcanaMstrPiece, replacementExploitSpiritRagePowerArcanaMstrPiece)
							.replace(replacerTechMagicArcane, replacementTechMagicArcane)
							.replace(replacerMstrPieceSorcUnchEvoPClass, replacementMstrPieceSorcUnchEvoPClass)
							.replace(replacerHKOrder, replacementHKOrder)
							.replace(replacerOaths, replacementOaths),
						pair[1]
					] as [string, string]
				),
				hidden
			}
		});
		Object.keys(oldCat).forEach(link => {
			const newLink = link
				.replace(replacerTalents, replacementTalents)
				.replace(replacerBloodrager, replacementBloodrager)
				.replace(replacerExploitSpiritRagePowerArcanaMstrPiece, replacementExploitSpiritRagePowerArcanaMstrPiece)
				.replace(replacerTechMagicArcane, replacementTechMagicArcane)
				.replace(replacerMstrPieceSorcUnchEvoPClass, replacementMstrPieceSorcUnchEvoPClass)
				.replace(replacerHKOrder, replacementHKOrder)
				.replace(replacerOaths, replacementOaths);
			catalog[newLink] = oldCat[link] as string[];
		});
		return {
			...unchangedState,
			bookmarks: {
				order,
				db,
				catalog
			}
		};
	},
	14: (state: any) => {
		const unchangedState = {...state};
		// Reset all tables, as the table format has greatly changed
		const displayTable: DisplayTableState = {};
		return {
			...unchangedState,
			displayTable
		};
	},
	15: (state: any) => {
		const {bookmarks, ...unchangedState} = state;
		// Fix all link changes since the last update
		const {order, db: oldDB, catalog: oldCat} = bookmarks;
		// FIX:
		//   druidcompanion/x => companion/x,
		//   rule/technology_2 => rule/technology
		//   rule/the_boneyard -> _oa
		//        dimension_of_dreams -> _oa
		//        akashic_record -> _oa
		//        material_plane -> _gg
		//        shadow_plane -> _gg
		//        negative_energy_plane -> _gg
		//        positive_energy_plane -> _gg
		//        plane_of_air -> _gg
		//        plane_of_earth -> _gg
		//        plane_of_fire -> _gg
		//        plane_of_water -> _gg
		//        ethereal_plane -> _gg
		//        astral_plane -> _gg
		//        heaven -> _gg
		//        utopia -> _gg
		//        hell -> _gg
		//        nirvana -> _gg
		//        purgatory -> _gg
		//        abaddon -> _gg
		//        elysium -> _gg
		//        limbo -> _gg
		//        the_abyss -> _gg

		const db: BookmarkDB = {};
		const catalog: Catalog = {};

		const replacerCompanion = /(^[/]?)druid(companion[/])/;
		const replacerTechnology = /(^[/]?rule[/]technology)_2([/]?)$/;
		const replacementBasic = "$1$2";
		const replacerOA = /^([/]?rule[/](?:dimension_of_dreams|the_boneyard|akashic_record))([/]?)$/;
		const replacementOA = "$1_oa$2";
		const replacerGG = /^([/]?rule[/](?:(?:(?:materi|ethere|astr)al|shadow|(?:nega|posi)tive_energy)_plane|plane_of_(?:air|earth|fire|water)|hell|heaven|utopia|nirvana|purgatory|abaddon|elysium|limbo|the_abyss))([/]?)$/;
		const replacementGG = "$1_gg$2";

		Object.keys(oldDB).forEach(id => {
			const {color, title, contents:c, hidden} = oldDB[id] as BookmarkGroup;
			db[id] = {
				color,
				title,
				contents: c.map(pair =>
					[
						pair[0]
							.replace(replacerCompanion, replacementBasic)
							.replace(replacerTechnology, replacementBasic)
							.replace(replacerOA, replacementOA)
							.replace(replacerGG, replacementGG),
						pair[1]
					] as [string, string]
				),
				hidden
			}
		});
		Object.keys(oldCat).forEach(link => {
			const newLink = link
				.replace(replacerCompanion, replacementBasic)
				.replace(replacerTechnology, replacementBasic)
				.replace(replacerOA, replacementOA)
				.replace(replacerGG, replacementGG);
			catalog[newLink] = oldCat[link] as string[];
		});
		return {
			...unchangedState,
			bookmarks: {
				order,
				db,
				catalog
			}
		};
	},
	16: (state: any) => {
		const {bookmarks, ...unchangedState} = state;
		// Fix all link changes since the last update
		const {order, db: oldDB, catalog: oldCat} = bookmarks;
		// FIX:
		//   haunt/bountiful_feat => haunt/bountiful_feast,

		const db: BookmarkDB = {};
		const catalog: Catalog = {};

		const replacerFeast = /(^[/]?haunt[/]bountiful_fea)(t[/]?)$/;
		const replacementFeast = "$1s$2";
		const replacerWhispers = /(^[/]?haunt[/])maddening_influence([/]?)$/;
		const replacementWhispers = "$1whispers_from_beyond$2";
		const replacerMadness = /(^[/]?madness[/])(?:(mania)_phobia|(dissociated_identity|amnesia|moral_insanity|schizophrenia)_gg)([/]?)$/;
		const replacementMadness = "$1$2$3$4";
		const replacerParanoid = /(^[/]?madness[/]paranoi)a([/]?)$/;
		const replacementParanoid = "$1d$2";

		Object.keys(oldDB).forEach(id => {
			const {color, title, contents:c, hidden} = oldDB[id] as BookmarkGroup;
			db[id] = {
				color,
				title,
				contents: c.map(pair =>
					[
						pair[0]
							.replace(replacerMadness, replacementMadness)
							.replace(replacerParanoid, replacementParanoid)
							.replace(replacerWhispers, replacementWhispers)
							.replace(replacerFeast, replacementFeast),
						pair[1]
					] as [string, string]
				),
				hidden
			}
		});
		Object.keys(oldCat).forEach(link => {
			const newLink = link
				.replace(replacerMadness, replacementMadness)
				.replace(replacerParanoid, replacementParanoid)
				.replace(replacerWhispers, replacementWhispers)
				.replace(replacerFeast, replacementFeast);
			catalog[newLink] = oldCat[link] as string[];
		});
		return {
			...unchangedState,
			bookmarks: {
				order,
				db,
				catalog
			}
		};
	},
	17: (state: any) => {
		const {...incomingState} = state;
		// Add new settings slice
		return {
			...incomingState,
			settings: {...settings}
		};
	},
	18: (state: any) => {
		const unchangedState = {...state};
		// Reset all tables, as the table format has greatly changed
		const displayTable: DisplayTableState = {};
		return {
			...unchangedState,
			displayTable
		};
	},
	19: (state: any) => {
		const {bookmarks: bm, ...unchangedState} = state;
		// Fix any imported bookmarks
		const {order, db} = bm;
		const catalog: Catalog = {};
		order.forEach((id: string) => {
			((db[id] || {}).contents || []).forEach((pair: [string, string]) => {
				const [link] = pair;
				catalog[link] = [...(catalog[link] || []), id];
			});
		});
		const bookmarks: BookmarkState = {
			order,
			db,
			catalog
		};
		return {
			...unchangedState,
			bookmarks
		};
	},
	20: (state: any) => {
		const {displayTable: dt, ...unchangedState} = state;
		const displayTable = {...dt};
		// Reset tables that have been modified since the last update
		const modifiedTables: string[] = [
			"inquisitor archetypes",
			"gunslinger archetypes",
			"barbarian archetypes",
			"unchained barbarian archetypes",
			"brawler archetypes",
			"fighter archetypes",
			"hunter archetypes",
			"investigator archetypes",
			"kineticist archetypes",
			"alchemist archetypes",
			"antipaladin archetypes",
			"arcanist archetypes",
			"bard archetypes",
			"bloodrager archetypes",
			"cavalier archetypes",
			"cleric archetypes",
			"druid archetypes",
			"monk archetypes",
			"unchained monk archetypes",
			"ninja archetypes",
			"occultist archetypes",
			"oracle archetypes",
			"paladin archetypes",
			"psychic archetypes",
			"skald archetypes",
			"slayer archetypes",
			"sorcerer archetypes",
			"spiritualist archetypes",
			"swashbuckler archetypes",
			"vigilante archetypes",
			"ranger archetypes",
			"shifter archetypes",
			"magus archetypes",
			"medium archetypes",
			"samurai archetypes",
			"shaman archetypes",
			"warpriest archetypes",
			"witch archetypes",
			"summoner archetypes",
			"unchained summoner archetypes",
			"mesmerist archetypes",
			"rogue archetypes"
		];
		modifiedTables.forEach(id => {
			delete displayTable[id];
		});
		return {
			...unchangedState,
			displayTable
		}
	},
	21: (state: any) => {
		const {bookmarks, ...unchangedState} = state;
		// Fix all link changes since the last update
		const {order, db: oldDB, catalog: oldCat} = bookmarks;
		// FIX:
		//   deleted rules/[spelldef],

		const db: BookmarkDB = {};
		const catalog: Catalog = {};

		const replacerSpelldefs = /^([/]?)rule[/]((?:(?:ab|con)jur|divin|evoc|transmut)ation|enchantment|illusion|necromancy|polymorph)$/
		const replacementSpelldefs = "$1spelldef/$2";
		const replacerMA = /^([/]?spelldef[/]mind)(affecting$)/;
		const replacementMA = "$1_$2";

		Object.keys(oldDB).forEach(id => {
			const {color, title, contents:c, hidden} = oldDB[id] as BookmarkGroup;
			db[id] = {
				color,
				title,
				contents: c.map(pair =>
					[
						pair[0]
							.replace(replacerSpelldefs, replacementSpelldefs)
							.replace(replacerMA, replacementMA),
						pair[1]
					] as [string, string]
				),
				hidden
			}
		});
		Object.keys(oldCat).forEach(link => {
			const newLink = link
				.replace(replacerSpelldefs, replacementSpelldefs)
				.replace(replacerMA, replacementMA);
			catalog[newLink] = oldCat[link] as string[];
		});
		return {
			...unchangedState,
			bookmarks: {
				order,
				db,
				catalog
			}
		};
	},
	22: (state: any) => {
		const {scroll: sc, displayTable: dt, ...unchangedState} = state;
		const displayTable = {...dt};
		const scroll = {...sc};
		// Remove info regarding removed table
		delete displayTable["skills table"];
		delete scroll["skills table-X"];
		delete scroll["skills table-Y"];
		// Remove info from table that had too much data
		delete displayTable["skald spells table 0 1"];
		return {
			...unchangedState,
			scroll,
			displayTable
		};
	},
	25: (state: any) => {
		// 23 and 24 have been rolled into this.
		const {displayTable: dt, ...unchangedState} = state;
		const displayTable = {...dt};
		// Remove info regarding adjusted tables
		const tables = [
			"cavalier", "bloodrager", "fighter", "occultist",
			"paladin", "skald", "slayer", "swashbuckler",
			"vigilante", "cleric", "druid", "warpriest",
			"shifter", "magus", "brawler", "rogue", "monk",
			"wizard"
		];
		tables.forEach(xid => {
			const id = xid + " archetypes";
			delete displayTable[id];
		});
		return {
			...unchangedState,
			displayTable
		};
	},
	26: (state: any) => {
		const {displayTable: dt, ...unchangedState} = state;
		const displayTable = {...dt};
		// Remove info regarding adjusted tables
		delete displayTable["all traits table"];
		return {
			...unchangedState,
			displayTable
		};
	},
	27: (state: any) => {
		const {bookmarks, ...unchangedState} = state;
		// Fix all link changes since the last update
		const {order, db: oldDB, catalog: oldCat} = bookmarks;
		// FIX:
		//   deleted ability/banners

		const db: BookmarkDB = {};
		const catalog: Catalog = {...oldCat};

		Object.keys(oldDB).forEach(id => {
			const {color, title, contents:c, hidden} = oldDB[id] as BookmarkGroup;
			db[id] = {
				color,
				title,
				// Remove any bookmark leading to ability/banners
				contents: c.filter((pair) => {
					return pair[1] !== "/ability/banners";
				}),
				hidden
			}
		});
		// Remove all record of ability/banners (if any)
		delete catalog["/ability/banners"];

		return {
			...unchangedState,
			bookmarks: {
				order,
				db,
				catalog
			}
		};
	},
	32: (state: any) => {
		// 28 has been rolled into this and 29-31 were duds.
		// Fix all link changes since the last update
		const {displayTable: dt, bookmarks, ...unchangedState} = state;
		const displayTable = {...dt};
		// Remove info regarding deleted table
		delete displayTable["construct mods table"];
		// FIX:
		//   deleted all constructmod and corruption links, moved info to rules; edited corruption rules
		const {order, db: oldDB, catalog: oldCat} = bookmarks;
		const db: BookmarkDB = {};
		const catalog: Catalog = {...oldCat};

		const linksBasic: string[][] = [];
		const linksComplex: string[][] = [];
		const linksCorruptions: string[][] = [];
		const linksOther: (string[] | string)[][] = [];
		// Replace links in bookmark groups; delete duplicate entries that may occur
		Object.keys(oldDB).forEach(id => {
			const lb = new Set<string>;
			const lc = new Set<string>;
			const cc = new Set<string>;
			const verbatim = new Set<string>;
			const other: string[][] = [];
			let manifestations = false;
			const {color, title, contents:c, hidden} = oldDB[id] as BookmarkGroup;
			db[id] = {
				color,
				title,
				contents: c.map((pair: [string, string]) => {
					const [link, title] = pair;
					// Redirect constructmod links
					if(link.startsWith("/constructmod/")) {
						if(link.match(/ability_score_increase|resistances|(armor|hit_dice|movement|spell_like_ability|weapon)_modification/)) {
							if(lb.has(link)) {
								return 0;
							}
							lb.add(link);
							return ["/rule/basic_modifications", title] as [string, string];
						}
						if(lc.has(link)) {
							return 0;
						}
						lc.add(link);
						return ["/rule/complex_modifications", title] as [string, string];
					}
					// Redirect corruption links
					if(link.startsWith("/corruption/")) {
						const to = link.slice(12);
						if(cc.has(to)) {
							return 0;
						}
						cc.add(to);
						return ["/rule/" + to, title] as [string, string];
					} else if (link === "/main/corruptions") {
						verbatim.add(link);
						other.push([link, "/rule/corruptions"]);
						return ["/rule/corruptions", title] as [string, string];
					} else if (link === "/rule/contracting_a_corruption" || link === "/rule/the_corruptions_progress") {
						if(verbatim.has(link)) {
							return 0;
						}
						verbatim.add(link);
						other.push([link, "/rule/corruption_progression"]);
						return ["/rule/corruption_progression", title] as [string, string];
					} else if (link === "/rule/manifestations") {
						// rule/manifestations was a pre-existing link, so it may be in bookmarks already
						// Check if this was already saved
						if(manifestations || verbatim.has("/rule/manifestation_level")) {
							return 0;
						}
						manifestations = true;
						// Continue...
					} else if (link === "/rule/manifestation_level") {
						if(manifestations) {
							return 0;
						}
						verbatim.add(link);
						other.push([link, "/rule/manifestations"]);
						return ["/rule/manifestations", title] as [string, string];
					}
					return pair;
				}).filter(pair => pair !== 0),
				hidden
			}
			lb.size && linksBasic.push([id, ...lb]);
			lc.size && linksComplex.push([id, ...lc]);
			cc.size && linksCorruptions.push([id, ...cc]);
			verbatim.size && linksOther.push([id, ...other]);
		});
		// Adjust catalog
		const toRemove = new Set<string>;
		if(linksBasic.length) {
			const ids: string[] = [];
			linksBasic.forEach(group => {
				const id = group.shift()!;
				group.forEach(link => toRemove.add(link));
				ids.push(id);
			});
			catalog["/rule/basic_modifications"] = ids;
		}
		if(linksComplex.length) {
			const ids: string[] = [];
			linksComplex.forEach(group => {
				const id = group.shift()!;
				group.forEach(link => toRemove.add(link));
				ids.push(id);
			});
			catalog["/rule/complex_modifications"] = ids;
		}
		if(linksCorruptions.length) {
			linksCorruptions.forEach(group => {
				const id = group.shift()!;
				group.forEach(link => {
					toRemove.add("/corruption/" + link);
					const to = "/rule/" + link;
					const newIds = catalog[to] || [] as string[];
					newIds.push(id);
					catalog[to] = newIds;
				});
			});
		}
		if(linksOther.length) {
			linksOther.forEach(group => {
				const id = group.shift()!;
				group.forEach(double => {
					const [from, to] = double as string[];
					toRemove.add(from);
					const newIds = catalog[to] || [] as string[];
					newIds.push(id as string);
					catalog[to] = newIds;
				});
			});
		}
		toRemove.forEach(link => delete catalog[link]);
		return {
			...unchangedState,
			displayTable,
			bookmarks: {
				order,
				db,
				catalog
			}
		};
	},
	33: (state: any) => {
		// Add new slice
		return {...state, accordion: {}};
	}
};

const reducerConfig = {
	// SLICES here
	scroll: scrollReducer,
	history: historyReducer,
	search: searchReducer,
	displayTable: displayTableReducer,
	bookmarks: bookmarksReducer,
	settings: settingsReducer,
	accordion: accordionReducer
};
const stateReconciler = (incomingState: any, originalState: any, reducedState: any, config: any) => {
	return autoMergeLevel1(incomingState, originalState, reducedState, config);
};
const persistConfig: PersistConfig<InitialAppState> = {
	key: 'root-pf-data',
	version: 33,
	storage,
	stateReconciler,
	migrate: createMigrate(migrations, { debug: false }),
	// Only persist bookmarks, display tables, and settings
	whitelist: ['bookmarks', 'displayTable', 'settings']
};
const reducer = combineReducers(reducerConfig);
const persistedReducer = persistReducer(persistConfig, reducer);
const store = configureStore({
	reducer: persistedReducer,
//	preloadedState: initialAppState,
	middleware: (getDefaultMiddleware) =>
		getDefaultMiddleware({
			serializableCheck: {
				ignoredActions: [
					FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER
				],
			},
		}
	)
});
const persistor = persistStore(store);
const storeInfo = { store, persistor };

/* Old Version, pre-persist
export const store = configureStore({
	reducer: {
		scroll: scrollReducer,
		history: historyReducer,
		search: searchReducer,
		displayTable: displayTableReducer
	}
});*/

// Infer the type of `store`
export type AppStore = typeof store;
export type RootState = ReturnType<AppStore['getState']>;
// Infer the `AppDispatch` type from the store itself
export type AppDispatch = AppStore['dispatch'];
// Define a reusable type describing thunk functions
export type AppThunk<ThunkReturnType = void> = ThunkAction<
	ThunkReturnType,
	RootState,
	unknown,
	Action
>;

export default storeInfo;
