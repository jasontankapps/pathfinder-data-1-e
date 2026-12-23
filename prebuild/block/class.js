import isALink from '../get-all-links.js';
import { convertSpecialTextToLink } from '../tests/checkForEncodedLink.js';

export const makeClassBlock = ({maybeClear, attrs, marked2, convertEncodedInfo}) => {
	const {
		al, hd, wealth, parent, skp, skillNote,
		bab, feats, featText, skills, deity, deityText,
		armorprof, weaponprof, weaponprofText,
		languages, spells, race, special, prereqs
	} = attrs;
	const parse = (text) => marked2.parseInline(convertEncodedInfo(text));
	//
	// START CODE
	//
	const output = [
		`${maybeClear}<ClassBlock`
	];
	//
	// PRESTIGE CLASS REQUIREMENTS
	//
	prereqs && output.push(`prereqs`);
	bab && output.push(`bab={${bab}}`);
	feats && output.push(`feats="${feats}"`);
	featText && output.push(`featText={<>${parse(featText)}</>}`);
	skills && output.push(`skills="${skills}"`);
	deity && output.push(`deity="${deity}"`);
	deityText && output.push(`deityText={<>${parse(deityText)}</>}`);
	armorprof && output.push(`armorprof="${armorprof}"`);
	weaponprof && output.push(`weaponprof="${weaponprof}"`);
	weaponprofText && output.push(`weaponprofText={<>${parse(weaponprofText)}</>}`);
	languages && output.push(`languages={<>${parse(languages)}</>}`);
	spells && output.push(`spells={<>${parse(spells)}</>}`);
	race && output.push(`race={<>${parse(race)}</>}`);
	special && output.push(`special={<>${parse(special)}</>}`);
	//
	// ALIGNMENT and CLASS SKILLS
	//
	[
		"noAlign", "noAlignmentTable", "any", "lg", "ln", "le", "ng", "n", "ne", "cg", "cn", "ce",
		"acro", "app", "bluff", "climb", "craft", "diplo", "dis", "dd", "ea", "fly",
		"ha", "heal", "intm", "ka", "kd", "ke", "kg", "kh", "kl", "kna", "kno", "kp",
		"kr", "ling", "per", "perf", "prof", "ride", "sm", "soh", "spc", "stl", "sur",
		"swim", "umd", "perfOratory", "profSailor", "perfDance", "perfAll"
	].forEach(prop => {
		attrs[prop] && output.push(prop);
	});
	al && output.push(`al={<>${parse(al)}</>}`);
	//
	// HIT DIE
	//
	hd && output.push(`hd={${hd}}`);
	//
	// PARENT(S)
	//
	parent && output.push(`parent={<>${parse(parent)}</>}`);
	//
	// WEALTH
	//
	wealth && output.push(`wealth={${wealth}}`);
	//
	// SKILL POINTS
	//
	skp && output.push(`skp={${skp}}`);
	if(skillNote) {
		output.push(`skillNote={<>${parse(skillNote)}</>}`);
	}
	output.push(
		`/>`
	);
	let potential = output.join(" ");
	let final = "";
	let m;
	while(m = potential.match(/(^.*?)=\{(?:<>|")([^<>"]+)(?:<[/]>|")\}(.*$)/)) {
		const [,pre,text,post] = m;
		final = final + `${pre}="${text}"`;
		potential = post;
	}
	return final + potential + "\n";
}

export const makeProfBlock = ({maybeClear, attrs, marked2, flags, convertEncodedInfo, logError}) => {
	// simple?    gains prof in simple weapons
	// martial?   gains prof in martial weapons
	// weaps?=""  tilde-deliminated list of weapons (link format)
	// wExtra?="" an extra weapon added verbatim
	// light?     prof in light armor
	// medium?    prof in medium armor
	// heavy?     prof in heavy armor
	// shields?   prof in regular shields
	//   shields?="" added verbatim as explanation of shield proficiency
	// tower?     prof in tower shields
	// aExtra?="" extra line added to armor/shield section verbatim
	// extra?=""  extra line added verbatim below all other sections
	// prestige?  indicates a prestige class, which calls for different display behavior
	const {
		simple, martial, weaps = "",
		wExtra,
		light, medium, heavy,
		shields, tower, aExtra,
		extra, prestige
	} = attrs;
	//
	// START CODE
	//
	const armors = [];
	light && armors.push("Light");
	medium && armors.push("Medium");
	heavy && armors.push("Heavy");
	const hasArmorSection = !prestige || (armors.length > 0 || shields || tower);
	const output = [
		`${maybeClear}<table className="class p">`,
		`<thead><tr><th className="nw ne ion-text-center" scope="col" colSpan={3}>Weapon and Armor Proficiencies</th></tr></thead>`,
		"<tbody>"
	];
	const wL = [];
	if(simple) {
		wL.push(`All <Link to="/main/equipment_weapons_simple">simple weapons</Link>`);
		flags.link = true;
	}
	if(martial) {
		wL.push(`All <Link to="/main/equipment_weapons_martial">martial weapons</Link>`);
		flags.link = true;
	}
	const w = weaps.split("~").map(wp => {
		if(!wp) {
			return "";
		} else if(wp.slice(0,1) === "!") {
			return marked2.parseInline(convertEncodedInfo(wp.slice(1)));
		}
		const link = convertSpecialTextToLink(wp);
		if(!isALink("eq-weapon", link)) {
			logError(`::prof Unable to find weapon "${wp}" [${link}]`);
			return wp;
		}
		flags.link = true;
		return `<Link to="/eq-weapon/${link}">${wp}</Link>`;
	}).filter(x => x);
	if((wL.length + w.length > 0) || wExtra) {
		output.push(
			`<tr><th scope="row" rowSpan={${
				wL.length + Math.ceil(w.length / 2) + (wExtra ? 1 : 0)
			}}${
				hasArmorSection ? "" : ` className="sw"`
			}>Weapons</th>`
		);
		let pastFirstLine = false;
		while(wL.length > 0) {
			//
			output.push(`${pastFirstLine ? "<tr>" : ""}<td colSpan={2}>${wL.shift()}</td></tr>`);
			pastFirstLine = true;
		}
		while(w.length > 0) {
			const one = w.shift();
			const two = w.shift();
			if(two) {
				// Both present
				output.push(`${pastFirstLine ? "<tr>" : ""}<td>${one}</td><td>${two}</td></tr>`);
			} else {
				// Only one present
				output.push(`${pastFirstLine ? "<tr>" : ""}<td colSpan={2}${
					wExtra || hasArmorSection ? "" : ` className="sw"`
				}>${one}</td></tr>`);
			}
			pastFirstLine = true;
		}
		if(wExtra) {
			output.push(`${pastFirstLine ? "<tr>" : ""}<td colSpan={2}${
				hasArmorSection ? "" : ` className="se"`
			}>${marked2.parseInline(convertEncodedInfo(wExtra))}</td></tr>`);
			pastFirstLine = true;
		}
	}
	if(hasArmorSection) {
		const armorString = armors.length === 0 ? "No" : (
			armors.length === 1 ? armors[0] + " armor" : (
				armors.length === 2 ? armors.join(" and ") + " armors" : (
					`${armors[0]}, ${armors[1]}, and ${armors[2]} armors`
				)
			)
		);
		output.push(`<tr><th>Armor?</th><td colSpan={2}>${armorString}</td></tr>`);
		output.push(`<tr><th${
			extra || aExtra ? "" : ` className="sw"`
		}>Shields?</th><td colSpan={2}${
			extra || aExtra ? "" : ` className="se"`
		}>${
			shields === "shields" ? (
				tower ? "Yes, including tower shields" : "Yes, except tower shields"
			) : (
				shields ? marked2.parseInline(convertEncodedInfo(shields)) : "No"
			)
		}</td></tr>`);
		if(aExtra) {
			output.push(`<tr><th${
				extra ? "" : ` className="sw"`
			}>Armor</th><td colSpan={2}${
				extra ? "" : ` className="se"`
			}>${
				marked2.parseInline(convertEncodedInfo(aExtra))
			}</td></tr>`);
		}
	}
	if(extra) {
		output.push(`<tr><td colSpan={3} className="sw se">${
			marked2.parseInline(convertEncodedInfo(extra))
		}</td></tr>`)
	}
	return output.join("") + `</tbody></table>\n`;


	let potential = output.join("");
	let final = "";
	let m;
	while(m = potential.match(/(^.*?)=\{(?:<>|")([^<>"]+)(?:<[/]>|")\}(.*$)/)) {
		const [,pre,text,post] = m;
		final = final + `${pre}="${text}"`;
		potential = post;
	}
	return final + potential + "\n";
};
