import checkForEncodedLink, { convertTextToLink } from './tests/checkForEncodedLink.js';
import makeAfflictionBlock from './block/aff.js';
import makeDrugBlock from './block/drug.js';
import makeTrapBlock from './block/trap.js';
import makeHauntBlock from './block/haunt.js';
import makeSpellBlock from './block/spell.js'
import makeMonsterInfoBlock from './block/minfo.js';
import makeMonsterDefenseBlock from './block/mdefense.js';
import { makeMonsterFootnoteBlock, makeMonsterOffenseBlock, makeMonsterSpellBlock } from './block/moffense.js';
import makeMonsterStatisticsBlock from './block/mstats.js';
import makeMonsterEcologyBlock from './block/meco.js';
import makePrerequisiteBlock from './block/prereq.js';
import makeAbilityBlock from './block/ab.js';
import makeTraitBlock from './block/trait.js';
import makeSpellAbilityBlock from './block/spellAb.js';
import makeSpellListBlock from './block/spelllist.js';
import makeListBlock from './block/list.js';
import { makeClassBlock, makeProfBlock } from './block/class.js';
import makeCapstoneBlock from './block/altCapstone.js';
import makeRoomBlock from './block/room.js';
import makeClassSkillsAbilityBlock from './block/cskill.js';
import makeRacialTraitsBlock from './block/rtraits.js';
import makeKineticTalentBlock from './block/kinetic.js';
import noteTags from './noteTags.js';
import makeTabularBlock from './block/tabular.js';
import makeFaithBlock from './block/faith.js';
import makeGridBlock from './block/grid.js';

const churn = (n, attrs, list, regex, logError) => {
	const found = [];
	const listing = new Set(list);
	Object.keys(attrs).forEach(key => {
		if(!listing.has(key)) {
			if(regex.length === 0 || regex.every(rx => !key.match(rx))) {
				found.push([key, attrs[key]]);
			}
		}
	});
	if(found.length) {
		logError("\n" + found.map(([key, value]) => `--> ::${n}{${key}=${JSON.stringify(value)}}`).join("\n"));
	}
};
const convertEncodedInfo = (input) => {
	let m;
	let test = input;
	let output = "";
	while(m = checkForEncodedLink(test)) {
		const {pre, link, text, post} = m;
		output += `${pre}[${text}](${link})`;
		test = post;
	}
	return (output + test)
		.replace(/&(times|quot|frac(?:1[24]|34)|emsp|[nm]dash|deg|amp|shy|[dD]agger|[aeiou](?:acute|grave|circ|uml)|#[0-9]+|#x[0-9a-fA-F]+)&/g, "&$1;");
};

const getBlockDirectives = (globalVariable, marker = "::") => {
	const $ = globalVariable;
	const makeValidID = (input) => (input || "").toLowerCase().replace(/ +/g, "-").replace(/[^-a-z0-9]/g, "");
	return {
		level: "block",
		marker,
		renderer: (token) => {
			const {
				prefix, flags, temp, addToJumpList,
				logError, makeNewMarkedInstance,
				removeCurlyBrackets, parseSOURCE
			} = $;
			const {text, attrs = {}, meta} = token;
			const n = meta.name || "";
			if(n === "clear") {
				return `<div style={{clear:"both"}}></div>\n`;
			}
			const maybeClear = attrs.clear ? `<div style={{clear:"both"}}></div>` : "";
			if(n === "gh") {
				// General Header
				churn(n, attrs, ["clear"], [], logError);
				flags.header = true;
				return `${maybeClear}<Header>${text}</Header>\n`;
			} else if (n === "mh") {
				// Monster Header
				churn(n, attrs, ["cr", "mr", "clear", "jl", "id"], [], logError);
				const {cr, mr, jl} = attrs;
				flags.header = true;
				let filler = "";
				if(jl) {
					const id = (attrs.id || makeValidID(text));
					addToJumpList(text, prefix + id, jl);
					filler = ` id="${id}"`;
				}
				if(cr || mr) {
					const marked2 = makeNewMarkedInstance();
					const ender = ((cr && mr) ? `CR ${cr}/MR ${mr}` : (cr ? `CR ${cr}` : `MR ${mr}`)).replaceAll("-", "&mdash;");
					return `${maybeClear}<Header full${filler}><span>${
						noteTags(flags, marked2.parseInline(convertEncodedInfo(text)))
					}</span><span>${ender}</span></Header>\n`;
				}
				return `${maybeClear}<Header${filler}>${text}</Header>\n`;
			} else if (n === "classoptions") {
				churn(n, attrs, ["cls", "clear"], [], logError);
				flags.race = true;
				return `${maybeClear}<RacialOptions cls="${attrs.cls}" />\n`
			} else if (n === "sh") {
				// Subheader
				churn(n, attrs, ["clear"], [], logError);
				flags.header = true;
				return `${maybeClear}<Header sub>${text}</Header>\n`;
			} else if (n === "th") {
				// Template Header
				churn(n, attrs, ["clear", "cr", "source", "acquired", "inherited", "simple", "summonable", "maybesummon"], [], logError);
				const marked2 = makeNewMarkedInstance();
				const {cr, source, acquired, inherited, simple, summonable, maybesummon} = attrs;
				const head = `<div style={{clear:"both"}}></div><Header full><span>${
					noteTags(flags, marked2.parseInline(convertEncodedInfo(text)))
				}</span><span>CR ${cr}</span></Header>\n`;
				flags.header = true;
				const sourcing = marked2.parseInline(parseSOURCE(source, true));
				const typing = acquired && inherited ? "Both" : acquired ? "Acquired" : "Inherited";
				const simp = simple ? "Yes" : "No";
				const summons = summonable ? "Yes" : (maybesummon ? "See Text" : "No");
				return `${head}<p>${sourcing}<br/>`
					+`<strong>Acquired/Inherited Template</strong> ${typing}<br/>`
					+`<strong>Simple Template</strong> ${simp}<br/>`
					+`<strong>Usable with Summons</strong> ${summons}</p>\n`;
			} else if (n === "fh") {
				// Faith Header
				churn(n, attrs, ["clear", "sub"], [], logError);
				const {sub} = attrs;
				if(sub) {
					return `${maybeClear}<div className="headerLike"><div>${text}</div><div className="sub">${sub}</div></div>\n`;
				}
				return `${maybeClear}<div className="headerLike">${text}</div>\n`;
			} else if (n === "ph") {
				// Plane Header
				churn(n, attrs, ["clear", "sub", "desc", "cat"], [], logError);
				const {sub, desc, cat} = attrs;
				flags.header = true;
				let main = `<Header${sub ? ` extraClasses="withSub"` : ""}>${text}</Header>`;
				if(sub) {
					main += `<div className="sub">${sub}</div>`;
				}
				if(desc) {
					main += `<div className="indent"><em>${desc}</em></div>`;
				}
				if(cat) {
					main += `<div><strong>Category</strong> ${cat}</div>`;
				}
				return maybeClear + main + "\n";
			} else if (n === "mhr") {
				// Main page Horizontal rule
				churn(n, attrs, ["clear"], [], logError);
				flags.divider = true;
				return `${maybeClear}<IonItemDivider className="mainItem divider"></IonItemDivider>`;
			} else if (n === "mainheader") {
				churn(n, attrs, ["clear", "id"], [], logError);
				flags.divider = true;
				flags.label = true;
				const {id} = attrs;
				return `${maybeClear}<IonItemDivider className="mainItem"${id ? ` id="${prefix + id}"` : ""}><IonLabel>${text}</IonLabel></IonItemDivider>`;
			} else if (n === "main") {
				churn(n, attrs, ["clear", "ind", "rev", "to", "end", "endem", "bottom"], [], logError);
				const {ind, rev, to, end, endem, bottom} = attrs;
				flags.mainlink = true;
				let cn;
				let output = "<MainLink ";
				if(to) {
					output += `to="/${to}" `;
				}
				if(ind) {
					cn = "indented";
				} else if(rev) {
					cn = "reversed";
				}
				if(cn) {
					output += `className="${cn}" `;
				}
				if(end) {
					output += `end="${end}" `;
				}
				if(endem) {
					output += `endem="${endem}" `;
				}
				if(bottom) {
					output += `bottom="${bottom.replaceAll("&quot&", "&quot;")}" `;
				}
				return `${maybeClear}${output}info="${text}" />`;
			} else if ((n.length === 2) && (("h2h3h4h5h6".indexOf(n) % 2) === 0)) {
				churn(n, attrs, ["clear","jl","id","extra","anchor","text"], [], logError);
				const content = makeNewMarkedInstance().parseInline(convertEncodedInfo(text || attrs.text || "MISSING"));
				if(attrs.jl) {
					const id = prefix + (attrs.id || makeValidID(text));
					addToJumpList(content, id, attrs.jl);
					if(attrs.extra) {
						return `${maybeClear}<${n} id="${id}" data-hash-target>${content} ${attrs.extra}</${n}>\n`;
					}
					return `${maybeClear}<${n} id="${id}" data-hash-target>${content}</${n}>\n`;
				} else if (attrs.anchor) {
					const id = prefix + (attrs.id || makeValidID(content));
					return `${maybeClear}<${n} id="${id}" data-hash-target>${content}</${n}>\n`;
				}
				return `${maybeClear}<${n}>${content}</${n}>\n`;
			} else if ((n.length === 3) && (("hl2hl3hl4hl5hl6".indexOf(n) % 3) === 0)) {
				churn(n, attrs, ["clear","pre","post","jl","id"], [], logError);
				const m = checkForEncodedLink(text, { bare: true });
				const tag = "h" + n.slice(-1);
				if(!m) {
					logError(`Bad ::${n} => [${text}]`);
					return `${maybeClear}<${tag}>${text}</${tag}>\n`;
				}
				flags.link = true;
				const { pre, post } = attrs;
				const { link, text: linktext } = m;
				let inner = `<Link to="/${link}">${linktext}</Link>`;
				if(pre) {
					inner = pre + inner;
				}
				if(post) {
					inner += post;
				}
				if(attrs.jl) {
					const id = prefix + (attrs.id || makeValidID(linktext));
					addToJumpList(linktext, id, attrs.jl);
					return `${maybeClear}<${tag} id="${id}" data-hash-target>${inner}</${tag}>\n`;
				}
				return `${maybeClear}<${tag}>${inner}</${tag}>`;
			} else if (n === "prereq") {
				churn(n, attrs, [
					"clear","l","c","r",
					"g1","g1title","g1protocol",
					"other","sep"
				], [], logError);
				const marked2 = makeNewMarkedInstance();
				return makePrerequisiteBlock({marked2, flags, maybeClear, attrs, convertEncodedInfo, logError});
			} else if (n === "aff") {
				// Affliction
				churn(n, attrs, [
					"iconP", "iconI", "iconC", "iconD", "iconA",
					"clear","poison","curse","infest","disease",
					"type","save","saveF","saveW","onset",
					"dcF","dcW","dcR","dcYou","dcIt","dcPoss","dcLev","dcHD","dcMod",
					"track", "trackmod",
					"freq","freqR","freqM","freqH","freqD",
					"eff","ineff","seceff",
					"cure","cure1","cure2","cure2c","cure3","cure3c",
					"extra","start","nolink"
				], [ /^(in|sec)?eff((Str|Int|Dex|Con|Wis|Cha)D?|Extra|Or)$/ ], logError);
				const marked2 = makeNewMarkedInstance();
				flags.aff = true;
				return makeAfflictionBlock({marked2, flags, convertEncodedInfo, maybeClear, text, attrs, logError});
			} else if (n === "tabular") {
				// Tabular
				churn(n, attrs, ["clear", "format", "id"], [ /^[a-z]$/ ], logError);
				const marked2 = makeNewMarkedInstance();
				flags.tabular = true;
				return makeTabularBlock({marked2, flags, convertEncodedInfo, maybeClear, text, attrs, logError});
			} else if (n === "floater") {
				// Floater
				churn(n, attrs, ["clear", "format", "id"], [ /^[a-z]$/ ], logError);
				const marked2 = makeNewMarkedInstance();
				flags.floater = true;
				return makeTabularBlock({marked2, flags, convertEncodedInfo, maybeClear, text, attrs, logError, float: true});
			} else if (n === "faith") {
				// Faith
				churn(n, attrs, ["clear", "pan", "otherPan", "aoc", "realm", "ally", "rel", "enemy", "temple", "days", "minions", "herald", "symbol", "animal", "color", "cow", "nat"], [], logError);
				const marked2 = makeNewMarkedInstance();
				flags.faith = true;
				return makeFaithBlock({marked2, flags, convertEncodedInfo, maybeClear, text, attrs, logError, float: true});
			} else if (n === "grid") {
				// Grid
				churn(n, attrs, ["clear", "info"], [], logError);
				const marked2 = makeNewMarkedInstance();
				flags.grid = true;
				return makeGridBlock({marked2, flags, convertEncodedInfo, maybeClear, text, attrs, logError, float: true});
			} else if (n === "drug") {
				// Drug
				churn(n, attrs, [
					"clear","type",
					"addict","minor","moderate","severe","dc",
					"price","eff1","eff2",
					"dmg","dmgStr","dmgDex","dmgCon","dmgInt","dmgWis","dmgCha",
					"start"
				], [], logError);
				const marked2 = makeNewMarkedInstance();
				const id = prefix + makeValidID(text + "-haunt");
				flags.drug = true;
				return makeDrugBlock({marked2, flags, convertEncodedInfo, id, maybeClear, text, attrs, logError});
			} else if (n === "trap") {
				// Trap
				churn(n, attrs, [
					"cr", "magic", "mechanical", "terrain",
					"pdc", "dddc", "trigger",
					"manual", "automatic", "repair", "eff",
					"start", "fake", "clear"
				], [], logError);
				const marked2 = makeNewMarkedInstance();
				const id = makeValidID(text + "-trap");
				flags.trap = true;
				return makeTrapBlock({marked2, flags, convertEncodedInfo, id, maybeClear, text, attrs, logError});
			} else if (n === "haunt") {
				// Haunt
				churn(n, attrs, [
					"notice", "hp", "weak", "trigger", "reset",
					"start", "clear"
				], [], logError);
				const marked2 = makeNewMarkedInstance();
				const id = makeValidID(text + "-haunt");
				flags.haunt = true;
				return makeHauntBlock({marked2, flags, convertEncodedInfo, id, maybeClear, text, attrs, logError});
			} else if (n === "spell") {
				// Spell
				churn(n, attrs, [
					"clear", "id", "source",
					"school", "enchantment", "compulsion", "mindAffecting", "abjuration", "force",
					"conjuration", "creation", "acid", "air", "calling", "chaotic", "charm", "cold",
					"curse", "darkness", "death", "disease", "divination", "draconic", "earth",
					"electricity", "emotion", "evil", "evocation", "fear", "figment", "fire",
					"glamer", "good", "haunted", "healing", "illusion", "languageDependent",
					"lawful", "light", "meditative", "necromancy", "pain", "pattern", "phantasm",
					"poison", "polymorph", "ruse", "scrying", "shadowDesc", "shadowSub", "sonic",
					"summoning", "teleportation", "transmutation", "universal", "water",
					"adp", "alc", "ant", "arc", "bld", "brd", "clr", "drd",
					"hnt", "inq", "inv", "mag", "med", "mes", "occ", "orc",
					"pal", "psy", "rgr", "rma", "sha", "skd", "sor", "spr",
					"sum", "usm", "war", "wit", "wiz", "faith",
					"ct", "ctFRA", "ctIm", "ctSw", "ctSt", "ctH", "ctM", "ctR",
					"cV", "cS", "cDF", "cMp", "cF", "cFDF", "cFDFp", "cFp",
					"cM", "cMDF", "cMDFp", "cSpecial", "cText",
					"r", "rTouch", "rPers", "rClose", "rFt", "rLong", "rMed", "rText",
					"target", "area", "areaOrTarget", "effect", "targetOrArea", "targetOrTargets", "targets",
					"dur", "durML", "durH", "durD", "durC", "durCon", "durDL",
					"durHL", "durI", "durM", "durP", "durR", "durRL",
					"save", "saveNo", "fort", "fortHalf", "fortPartial",
					"refl", "reflHalf", "reflPartial", "will", "willDisbelief",
					"willHalf", "willPartial", "svHarmless", "svObject",
					"sr", "srY", "srN", "srHarmless", "srObject",
					"harmless", "object"
				], [], logError);
				const marked2 = makeNewMarkedInstance();
				flags.spellinfo = true;
				return makeSpellBlock(marked2, parseSOURCE, convertEncodedInfo, maybeClear, attrs, logError);
			} else if (n.startsWith("msg-")) {
				flags.message = true;
				const which = n.slice(4);
				const {clear, ...etc} = attrs;
				const obj = {};
				let flag = false;
				Object.keys(etc).forEach(prop => {
					flag = true;
					if(etc[prop] === prop) {
						obj[prop] = true;
					} else {
						obj[prop] = etc[prop];
					}
				});
				const att = flag ? ` att={${JSON.stringify(obj)}}` : "";
				return `<Message ${which}${att} />\n`;
			} else if (n === "minfo") {
				churn(n, attrs, [
					"clear", "source", "xp", "al", "lg", "ln", "le", "ng", "n", "ne", "cg", "cn", "ce",
					"fine", "diminutive", "tiny", "small", "medium", "large", "huge", "gargantuan", "colossal",
					"aberration", "animal", "construct", "dragon", "fey", "humanoid", "magicalBeast",
						"monstrousHumanoid", "ooze", "outsider", "plant", "undead", "vermin",
					"subs", "othersubs", "augment", "subtypes", "init",
					"sen", "senSpell", "dv", "llv", "keenScent", "scent", "thoughtsense", "greensight", "lifesense",
						"xray", "aav", "mistsight", "sid", "blindsight", "blindsightParens", "blindsense",
						"tremorsense", "tremorParens", "pcp",
					"aura"
				], [], logError);
				flags.header = true;
				flags.minfo = true;
				const marked2 = makeNewMarkedInstance();
				return makeMonsterInfoBlock({marked2, flags, parseSOURCE, convertEncodedInfo, maybeClear, attrs, text, logError});
			} else if (n === "mdefense") {
				churn(n, attrs, [
					"clear", "ac", "mod",
					"hp", "hpRaw", "fh", "regen",
					"fort", "ref", "will",
					"def", "dr", "immune", "resist", "sr",
					"chanRes", "fortif", "split", "ink", "pBlood", "trapS",
					"unstop", "blockAt", "rockCt", "secSave",
					"ferocity", "amorph", "aav", "incorp", "noB",
					"eva", "impEva", "unc", "impUnc",
					"weak", "vulner"
				], [], logError);
				flags.header = true;
				flags.mdef = true;
				const marked2 = makeNewMarkedInstance();
				return makeMonsterDefenseBlock({marked2, flags, convertEncodedInfo, maybeClear, attrs, logError});
			} else if (n === "moffense") {
				churn(n, attrs, [
					"clear", "sp", "spP", "br", "brP", "cl", "clP", "sw", "swP",
					"fl", "flP", "clumsy", "poor", "average", "good", "perfect",
					"jet", "spOther", "spExtra",
					"melee",
					"ranged",
					"space", "reach", "reachP",
					"specAtt", "bDrain", "bleed", "brWeap", "burn", "capsize",
					"chEn", "chNEn", "chPEn", "constrict", "distraction",
					"eDrain", "engulf", "entrap", "favEn", "grab", "heat",
					"mMagic", "mPower", "paralysis", "powCh", "pull", "push",
					"rake", "rend", "rockTh", "sneak", "swallow", "trample",
					"web", "whirlwind",
					"attach", "bloodRage", "fSwallow", "ferocity", "gaze",
					"pounce", "smother", "strangle"
				], [], logError);
				flags.header = true;
				flags.moffense = true;
				const marked2 = makeNewMarkedInstance();
				return makeMonsterOffenseBlock({marked2, convertEncodedInfo, flags, maybeClear, attrs, logError});
			} else if (n === "mspell") {
				churn(n, attrs, [
					"clear", "cl", "con",
					"sla", "atWill", "constant", "day", "hour", "week", "month", "year", "other",
					"prep", "ex", "know",
					"psy", "psyMag", "pe", "peP",
					"title", "data", "newLine"
				], [ /^l[0-9]$/ ], logError);
				flags.mspell = true;
				const marked2 = makeNewMarkedInstance();
				return makeMonsterSpellBlock({marked2, convertEncodedInfo, flags, maybeClear, attrs, logError, flags});
			} else if (n === "mfn") {
				churn(n, attrs, ["clear"], [], logError);
				const marked2 = makeNewMarkedInstance();
				return makeMonsterFootnoteBlock({marked2, convertEncodedInfo, text});
			} else if (n === "mstats") {
				churn(n, attrs, [
					"clear", "str", "dex", "con", "int", "wis", "cha",
					"bab", "cmb", "cmd",
					"feats", "skills", "racial", "lang", "sq",
					"combat", "othergear", "gear",
					"faith"
				], [], logError);
				flags.header = true;
				flags.mstats = true;
				const marked2 = makeNewMarkedInstance();
				return makeMonsterStatisticsBlock({marked2, flags, convertEncodedInfo, maybeClear, attrs, logError});
			} else if (n === "meco") {
				churn(n, attrs, [ "clear", "env", "org", "treasure" ], [], logError);
				flags.header = true;
				flags.meco = true;
				const marked2 = makeNewMarkedInstance();
				return makeMonsterEcologyBlock({marked2, flags, convertEncodedInfo, maybeClear, attrs, logError});
			} else if (n === "archetype") {
				// Archetype
				churn(n, attrs, ["clear", "c", "r", "e"], [], logError);
				const {c, r, e} = attrs;
				flags.link = true;
				const link = convertTextToLink(text);
				const marked2 = makeNewMarkedInstance();
				if(!r) { logError("Missing r in " + text) }
				if(!e) { logError("Missing e in "+ text) }
				return (
					`<div className="archetype">`
					+ `<p><Link to="/arc-${c}/${link}">${text}</Link></p>`
					+ `<p><strong>Modifies or Replaces:</strong> ${removeCurlyBrackets(marked2.parseInline(r), true)}</p>`
					+ `<p>${removeCurlyBrackets(marked2.parseInline(convertEncodedInfo(e)), true)}</p>`
					+ `</div>\n`
				);
			} else if (n === "row") {
				churn(n, attrs, ["clear","info","title","link","classes","singleBreaks","block","br"], [], logError);
				// ::row should only be called inside :::block, so no need to modify flags
				const {classes, title, info, link, singleBreaks, block, br = "~~~"} = attrs;
				const marked2 = makeNewMarkedInstance();
				const joiner = block ? (text) => {
					// splitBreaks
					return marked2.parse(
						convertEncodedInfo(text).replaceAll(br, "\n")
					);
				} : (text) => {
					// normal
					const linebreak = singleBreaks ? "  \n" : "  \n  \n";
					return marked2.parseInline(
						convertEncodedInfo(text).replaceAll(br, linebreak)
					);
				};
				return (
					`\n<Row${classes ? ` className="${classes}"` : ""}><Cell${
						link ? ` link="/${link}/${convertTextToLink(text || title || "error")}"` : ""
					}>${
						removeCurlyBrackets(marked2.parseInline(
							convertEncodedInfo(text || title || "MISSING")
						))
					}</Cell><Cell>${
						removeCurlyBrackets(joiner(info || "MISSING"))
					}</Cell></Row>`
				);
			} else if (n === "ab") {
				churn(n, attrs, [
					"clear", "jl", "id", "flavor", "indent",
					"sub", "next", "head", "icon",
					"l", "imp",
					"repeat", "repeatAt",
					"standard", "swift", "immediate",
					"fullround", "move", "free",
					"passive", "special",
					"note", "choice", "info", "benefit",
					"normal", "goal", "compbenefit",
					"provokes", "order",
					"usage", "title",
					"replace", "alter", "type", "prereq", "hl"
				], [
					/^(s0|([sl]|imp)(1?[1-9]|[12]0))$/,
					/^ability[23]?$/,
					/^use([FL]|NC|L?M(od)?|Inc|Unit|HD)$/,
					/^increment(At|End|Plain|Desc|Ord|Multi|Max|Roman|Use)?$/,
					/^[xyzXYZ]/
				], logError);
				flags.ability = true;
				const marked2 = makeNewMarkedInstance();
				const jlid = (attrs.id || makeValidID(text || attrs.title));
				if(attrs.jl) {
					addToJumpList(text, prefix + jlid, attrs.jl);
				}
				return makeAbilityBlock({
					marked2, prefix, jlid, text,
					convertEncodedInfo, maybeClear,
					attrs, logError, flags
				});
			} else if (n === "trait") {
				//
				churn(n, attrs, [
					"clear", "jl", "id", "type",
					"campaign", "religion", "region",
					"title", "benefit", "req", "flavor",
					"sub", "subs", "surs", "head", "indent",
					"singleBreaks"
				], [], logError);
				flags.ability = true;
				const marked2 = makeNewMarkedInstance();
				const jlid = (attrs.id || makeValidID(text || attrs.title));
				if(attrs.jl) {
					addToJumpList(text, prefix + jlid, attrs.jl);
				}
				return makeTraitBlock({
					marked2, prefix, jlid, text,
					convertEncodedInfo, maybeClear,
					attrs, logError, flags
				});
			} else if (n === "cskill") {
				churn(n, attrs, [
					"gain", "lose", "pre", "post", "preTitle", "postTitle", "preHL", "postHL", "noAlter", "icon"
				], [], logError);
				flags.ability = true;
				const marked2 = makeNewMarkedInstance();
				return makeClassSkillsAbilityBlock({
					marked2, prefix, text,
					convertEncodedInfo,
					maybeClear, attrs, logError,
					id: makeValidID(text || "Class Skills")
				});
			} else if (n === "spellAb") {
				churn(n, attrs, [
					"stat",
					"learn", "prepare",
					"zeroMsg",
					"type", "caster",
					"alignLimit",
					"spontaneous",
					"occultist", "bard", "skald",
					"ritualDivine", "choice", "druid", "meditate", "shaman", "oracle", "medium",
					"ritualArcane", "witch",
					"limited", "limitedFull", "cureInflict", "summonNature",
					"trade53", "trade42", "tradeLimit"
				], [], logError);
				flags.ability = true;
				const jlid = "spells";
				addToJumpList("Spells", prefix + jlid, "jl");
				return makeSpellAbilityBlock({
					prefix, jlid, logError,
					maybeClear, attrs
				});
			} else if (n === "list") {
				churn(n, attrs, [
					"clear", "all", "link", "and", "end",
					"hl", "em", "sep", "comma", "special"
				], [], logError);
				attrs.link && (flags.link = true);
				return makeListBlock({
					text, maybeClear,
					attrs, logError,
					marked2: makeNewMarkedInstance(),
					convertEncodedInfo
				});
			} else if (n === "spelllist") {
				churn(n, attrs, [
					"clear", "all", "all0", "save", "from", "extra"
				], [ /^l[0-9]$/ ], logError);
				flags.spelllist = true;
				const marked2 = makeNewMarkedInstance();
				const id = makeValidID(text || "Spell List Block")
				return makeSpellListBlock({
					marked2, text, convertEncodedInfo,
					maybeClear, attrs, temp, id
				});
			} else if (n === "class") {
				churn(n, attrs, [
					"clear", "al", "any", "noAlignmentTable", "noAlign",
					"lg", "ln", "le", "ng", "n", "ne", "cg", "cn", "ce",
					"hd", "parent", "wealth", "skp",
					"acro", "app", "bluff", "climb", "craft", "diplo",
					"dis", "dd", "ea", "fly", "ha", "heal", "intm",
					"ka", "kd", "ke", "kg", "kh", "kl", "kna", "kno", "kp", "kr",
					"ling", "per", "perf", "prof", "ride", "sm", "soh",
					"spc", "stl", "sur", "swim", "umd", "skillNote",
					"perfOratory", "profSailor", "perfDance", "perfAll",
					"bab", "feats", "featText", "skills", "languages",
					"spells", "deity", "deityText", "armorprof",
					"weaponprof", "weaponprofText", "race", "special",
					"prereqs"
				], [], logError);
				const marked2 = makeNewMarkedInstance();
				flags.classBlock = true;
				return makeClassBlock({maybeClear, attrs, marked2, convertEncodedInfo});
			} else if (n === "prof") {
				churn(n, attrs, [
					"clear",
					"simple", "martial", "weaps", "wExtra",
					"light", "medium", "heavy",
					"shields", "tower", "aExtra",
					"extra", "prestige"
				], [], logError);
				const marked2 = makeNewMarkedInstance();
				return makeProfBlock({maybeClear, attrs, marked2, flags, convertEncodedInfo, logError})
			} else if (n === "cantrips") {
				churn(n, attrs, ["c", "p", "clear"], [], logError);
				const {c = "cantrips", p} = attrs;
				const type = (c === "knacks") ? "psychic" : ((c === "orisons") ? "divine" : "arcane");
				const text = c.slice(0,1).toUpperCase() + c.slice(1);
				const prepcast = p ? "prepared" : "cast";
				flags.ability = true;
				return makeAbilityBlock({
					maybeClear, prefix, logError, text,
					marked2: { parseInline: (x) => x },
					jlid: (attrs.id || makeValidID(text)),
					convertEncodedInfo: (x) => x,
					attrs: {
						l: 1,
						icon: "magic",
						ability: `You learn a number of ${c}, or 0-level ${type} spells. These spells are ${prepcast} like any other spell, but they ${p ? "are not expended when cast and may" : "don't consume slots and can"} be used again. ${text} ${prepcast} using other spell slots, such as those due to metamagic feats, ${p ? "are expended" : "consume slots"} normally.`
					}
				});
			} else if (n === "altCapstone") {
				churn(n, attrs, [
					"clear", "capstone",
					"deepMagics", "walkingLibrary", "greatBeast",
					"oldDogNewTricks", "kiSage", "theRightSpot",
					"archFamiliar", "soulChannel"
				], [], logError);
				const marked2 = makeNewMarkedInstance();
				return makeCapstoneBlock({
					marked2, text,
					convertEncodedInfo,
					maybeClear, attrs
				});
			} else if (n === "room") {
				// Rooms
				churn(n, attrs, [
					"clear",
					"eGp", "eGoods", "eMagic", "eInfluence", "eLabor", "e",
					"cGoods", "cMagic", "cInfluence", "cLabor", "c",
					"benefit", "t", "s1", "s2",
					"earnings", "create", "time", "size", "to", "from"
				], [], logError);
				const marked2 = makeNewMarkedInstance();
				const id = makeValidID(text + "-room");
				flags.room = true;
				return makeRoomBlock({marked2, convertEncodedInfo, id, maybeClear, text, attrs, logError});
			} else if (n === "team") {
				// Teams
				churn(n, attrs, [
					"clear",
					"eGp", "eGoods", "eMagic", "eInfluence", "eLabor", "e",
					"cGoods", "cMagic", "cInfluence", "cLabor", "c",
					"t", "s", "to", "from"
				], [], logError);
				const marked2 = makeNewMarkedInstance();
				const id = makeValidID(text + "-team");
				flags.room = true;
				return makeRoomBlock({marked2, convertEncodedInfo, id, maybeClear, text, attrs, logError});
			} else if (n === "rtraits") {
				// Racial Traits
				churn(n, attrs, [
					"clear",
					"plural", "main"
				], [], logError);
				const marked2 = makeNewMarkedInstance();
				flags.duo = true;
				const {plural, main} = attrs;
				return makeRacialTraitsBlock({maybeClear, plural, main, convert: (x) => marked2.parseInline(convertEncodedInfo(x)), logError})
			} else if (n === "kinetics") {
				churn(n, attrs, [
					"clear",
					"el", "type", "l", "burn",
					"prereq", "assoc", "btype", "dmg",
					"save", "sr", "source"
				], [], logError);
				const id = makeValidID(text + "-kinetictalent");
				flags.kinetic = true;
				const marked2 = makeNewMarkedInstance();
				return makeKineticTalentBlock({marked2, convertEncodedInfo, id, maybeClear, attrs, logError})
			} else if (n === "obediences") {
				churn(n, attrs, [
					"clear", "jl"
				], [], logError);
				const {obedienceImports = []} = flags;
				const {currentProp} = $;
				flags.obedienceImports = [...obedienceImports, currentProp];
				const obedienceLine = `<Obedience_${currentProp} />\n`;
				if(attrs.jl) {
					const content = "Obedience Feats";
					const id = prefix + makeValidID(content);
					addToJumpList(content, id, attrs.jl);
					return `${maybeClear}<h2 id="${id}" data-hash-target>${content}</h2>\n${obedienceLine}`;
				}
				return `${maybeClear}${obedienceLine}\n`;
			}
			console.log(`Unknown block directive [::${n}][${prefix}]`);
			return false;
		}
	};
};

export default getBlockDirectives;
