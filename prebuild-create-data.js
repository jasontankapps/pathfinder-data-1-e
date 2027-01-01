#!/usr/bin/env node
import fs from 'fs';
import { Marked } from 'marked';
import markedFootnote from 'marked-footnote';
import { gfmHeadingId } from "marked-gfm-heading-id";
import { createDirectives, presetDirectiveConfigs } from 'marked-directive';
import basic_data_groups, { basic_data_by_link, templates_by_link } from './prebuild/basic_data_groups.js';
import checkForEncodedLink, { convertTextToLink } from './prebuild/tests/checkForEncodedLink.js';
import featTreeData from './json/feat_tree_data.json' with {type: 'json'};
import featInfo from './prebuild/_GEN_featNames.json' with {type: 'json'};
import colorJSON from './json/colors.json' with {type: 'json'};
import getInlineDirectives from './prebuild/inline-directives.js';
import getBlockDirectives from './prebuild/block-directives.js';
import getContainerDirectives from './prebuild/container-directives.js';

// Console log error
const logError = (...message) => {
	$.errorCount++;
	console.log(`[${$.current}]:`, ...message);
};

// Handle implicit jumplists
//   addToJumpList("menu text", "id", "possible other text from attrs.jl")
const addToJumpList = (text, id, possibleText) => {
	const jl = $.flags.implicitJumplist || [];
	let newText = text;
	if(typeof possibleText === "string") {
		switch(possibleText) {
			case "jl":
				// Ignore
				break;
			case "strip":
				// Remove non-alphanumerics and parentheticals at end
				newText = text.replace(/( +\(.+?\))*([^-a-zA-Z0-9])*$/, "");
				break;
			default:
				newText = possibleText;
		}
	}
	$.flags.implicitJumplist = [...jl, [newText, id] ];
};

const makeNewMarkedInstance = (initialUse = { gfm: true }, ...midArguments) => {
	const marked = new Marked();
	marked.use(initialUse);
	marked.use(createDirectives([
		...presetDirectiveConfigs,
		getBlockDirectives($, "::"),
		getContainerDirectives($, ":::"),
		getContainerDirectives($, ";;;"),
		getContainerDirectives($, "!!!"),
		getContainerDirectives($, "%%%"),
		getInlineDirectives($, "@")
	]));
	midArguments.forEach(option => marked.use(option));
	marked.use(gfmHeadingId({prefix: $.prefix}));
	marked.use(renderer(marked));
	return marked;
};

const parseSOURCE = (input, plain = false, bare = false) => {
	// Changes {SOURCE Source Title/1;Source Title} using makeSourceLink() below
	if(plain || bare) {
		const sources = input.split(";").map(source => makeSourceLink(source)).join(", ");
		return plain ? ("**Sources** " + sources) : sources;
	}
	let m = false;
	let newline = "";
	let tester = input;
	while(m = tester.match(/^(.*)‹SOURCE ([^›]+?)›(.*)$/)) {
		const sources = m[2].split(";").map(source => makeSourceLink(source));
		newline += `${m[1]}**Sources** ${sources.join(", ")}`;
		tester = m[3];
	}
	return newline + tester;
};

// Remove curly brackets
const removeCurlyBrackets = (input, inlineText) => {
	return input;
	// Decomissioning this for the time being.
	const replacer = (input) => input.replace(/\{/g, "&#123;").replace(/\}/g, "&#125;");
	const obfuscate = (input) => {
		return input
			.replace(/\n/g, "<span data-hiding></span>")
			.replace(/Span=\{([0-9]+)\}/g, "Span-=SpanNum$1=-")
			.replace(/=>/g, "-=ARROW=-")
			.split(/‹+/).map((bit, i) => {
				let m;
				if(i === 0) {
					//ignore
					return bit;
				} else if (m = bit.match(/(^.*?›+)(.*$)/)) {
					// Obfuscate <> inside of ‹links›
					const [, pre, post] = m;
					return pre.replace(/</g, "-=LEFT=-").replace(/>/g, "-=RIGHT=-") + post;
				}
				logError("Huh? Some sort of duplicated/missing ‹› issue?", bit);
				return bit;
			}).join("‹");
	};
	const deobfuscate = input => input
		.replace(/-=LEFT=-/g, "<")
		.replace(/-=RIGHT=-/g, ">")
		.replace(/-=ARROW=-/g, "=>")
		.replace(/-=SpanNum([0-9]+)=-/g, "={$1}")
		.replace(/<span data-hiding><[/]span>/g, "\n");
	let test = obfuscate(input);
	let m;
	let final = "";
	if(inlineText) {
		if(m = test.match(/^(.+)(<.*)?$/)) {
			const [, content, next] = m;
			final = replacer(content);
			test = next || "";
		}
	}
	while(test && (m = test.match(/(^<.*?>)([^<]*)(.*$)/))) {
		const [, tag, content, etc] = m;
		final += tag + replacer(content);
		test = etc;
	}
	if(test) {
		if(inlineText) {
			final += replacer(test);
		} else {
			logError(`Incomplete tag? <${input}>\n>> ${test}`);
		}
	}
	return deobfuscate(final);

};

// Globally available variables and functions
const $ = {
	flags: {},
	temp: {},
	prefix: "",
	current: "",
	errorCount: 0,
	savedCount: 0,
	parsedCount: 0,
	unsavedCount: 0,
	limit: false,
	logError,
	addToJumpList,
	makeNewMarkedInstance,
	parseSOURCE,
	removeCurlyBrackets
};

// Parse command-line arguments
process.argv.forEach(bit => {
	if(!bit.match(/^[A-Z]:[\\/]/)) {
		// Ignore file stuff
		if(!$.limit) {
			// If any limits are found, assume we're skipping colors and feat tree
			$.limit = [];
			$.skipColors = true;
			$.skipFeatTree = true;
		}
		let m;
		if(bit === "CSS") {
			// restore colors
			$.skipColors = false;
		} else if(bit === "TREE") {
			// restore feat tree
			$.skipFeatTree = false;
		} else if (m = bit.match(/^regex=(.+)$/)) {
			$.limit.push(new RegExp(m[1]));
		} else {
			$.limit.push(bit);
		}
	}
});

// Get file contents
const get = (filename, logError = false) => {
	try {
		return fs.readFileSync(filename, 'utf8');
	} catch (err) {
		if (err.code === 'ENOENT') {
			logError && console.error(filename + ' does not exist');
			return "";
		}
		throw err;
	}
};

// Colors section
$.skipColors || (() => {
	const {light, dark} = colorJSON;
	const colors = Object.keys(light).filter(c => c.match(/^[a-z]+$/));
	const filename = './src/store/generated/_GEN_colors.tsx';
	const output =
		`export type Color = "${colors.join('" | "')}";\n\n`
		+`type ColorObject = {[key in Color]: string};\n\n`
		+ `export const lightColors: ColorObject = {\n\t${colors.map(key => {
			return `"${key}": "${light[key]}"`;
		}).join(",\n\t")}\n};\n\n`
		+ `export const darkColors: ColorObject = {\n\t${colors.map(key => {
			return `"${key}": "${dark[key]}"`;
		}).join(",\n\t")}\n};\n`
	;
	const test = get(filename).trim();
	if(test !== output.trim()) {
		fs.writeFileSync(filename, output);
		console.log(`Saved ${filename}`);
		$.savedCount++;
	} else {
		console.log(`UNCHANGED ${filename}`);
	}
	$.parsedCount++;
})();
$.skipColors || (() => {
	const {light, dark} = colorJSON;
	const colors = Object.keys(light);
	const filename = './src/components/_GEN_Bookmarks.css';
	const prefix = `:is(ion-icon, ion-item, ion-text, ion-toggle) {\n`;
	const output =
		`${prefix}\t${colors.map(c => `--${c}: ${light[c]}`).join(";\n\t")};\n}\n\n`
		+`.ion-palette-dark ${prefix}\t`
		+`${colors.map(c => `--${c}: ${dark[c]}`).join(";\n\t")};\n}\n`
	;
	const test = get(filename).trim();
	if(test !== output.trim()) {
		fs.writeFileSync(filename, output);
		console.log(`Saved ${filename}`);
		$.savedCount++;
	} else {
		console.log(`UNCHANGED ${filename}`);
	}
	$.parsedCount++;
})();

// Converts {some/Link: Text/s} into [Link: Texts](some/link_text)
const convertLinks = (input) => {
	let output = [];
	let m = null;
	input.forEach(line => {
		let converted = "";
		let base = line;
		while(m = checkForEncodedLink(base)) {
			const {pre, link, text, post} = m;
			converted += `${pre}[${text}](${link})`;
			base = post;
		}
		output.push(converted + base);
	});
	return output;
};
// Converts 'Source Title/1' to [Source Title pg. 1](source/source_title)
//    and 'Source Title' to [Source Title](source/source_title)
const makeSourceLink = (sourceInfo) => {
	const m = sourceInfo.match(/(.+?)[/]([-, 0-9]+)/);
	const source = m ? m[1] : sourceInfo;
	const sourceText = m ? `${source} pg. ${m[2]}` : source;
	const link = convertTextToLink(source);
	return `[${sourceText}](source/${link})`;
};
// Renderer object for Marked
const renderer = (instance) => {
	const parseAndClean = (text) => {
		if(text.match(/^(https?:[/]{2})?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_\+.~#?&/=]*)$/)) {
			// GFM-Markdown will try to create a link for any URL-resembling text.
			// We don't want this.
			return text;
		}
		return instance
			.parseInline(text)
			.replace(/<div className="jumpList".*?<[/]div>/g, "");
	};
	return {
		renderer: {
			// Changes <a> to <Link> and <InnerLink> as needed, updating `$.flags` to note the outside Tags being used
			link: ({href, text}) => {
				const parsedText = parseAndClean(text);
				if (href.match(/^http/)) {
					return `<a href="${href}" data-outgoing>${parsedText}</a>`;
				} else if (href.match(/^#/)) {
					// Hash indicates internal link, updating `$.flags` to note the outside Tag being used
					$.flags.innerlink = true;
					return `<InnerLink toTop to="${$.prefix}${href.slice(1)}">${parsedText}</InnerLink>`;
				}
				$.flags.link = true;
				return `<Link to="/${href}">${parsedText}</Link>`;
			},
			// Fixes <ol start="4"> to <ol start={4}>
			// Decided to fix this in postprocess
			// Archiving in case I need to remember how these things work
			/*
			list: (token) => {
				const ordered = token.ordered;
				const start = token.start;

				let body = '';
				for (let j = 0; j < token.items.length; j++) {
					const item = token.items[j];
					const parsed = parseAndClean(item.text);
					body += "<li>" + parsed + "</li>\n";
				}

				const type = ordered ? 'ol' : 'ul';
				const startAttr = (ordered && start !== 1) ? (' start={' + start + '}') : '';
				return '<' + type + startAttr + '>\n' + body + '</' + type + '>\n';
			}
			*/
		}
	};
};
// Preprocessor object for Marked
const preprocess = () => {
	return (text) => {
		let output = [];
		text.split("\n").forEach(line => output.push(parseSOURCE(line)));
		return output.join("\n");
	}
};

// Postprocessor object for Marked, updating `$.flags` to note the outside Tags being used
const postprocess = (tables) => {
	let counter = 0;
	return (html) => {
		let text = html
			// Condense multiple newlines (and whitespace) into a single newline,
			//   and temporarily hide them so that regexes work better
			.replace(/([ \t]*\n[ \t]*)+/g, "%%% split here %%%")
//			// Remove unneeded newlines between HTML tags
//			.replace(/>\s*%%% split here %%%\s*</g, "><")
//			// Remove <section> tag (introduced by footnotes extension)
//			.replace(/<[/]?section[^>]*>/g, "")
			// Remove invalid `class` attributes (introduced by footnotes extension)
			.replace(/ class="[^"]*"/g, "")
			// Redo Footnotes header
			.replace(/<h2([^>]+)>Footnotes<[/]h2>/g, "<h3$1>Footnotes</h3>")
			// Replace unneeded HTML entity for the apostrophe
			.replaceAll("&#39;", "'")
			// Replace unneeded HTML entity for the open and close brackets
			.replaceAll("&#91;", "[").replaceAll("&#93;", "]")
			// Fix incorrect React syntax on ordered lists
			.replace(/(<ol [^>]*start=)"([0-9])"([^>]*>)/g, "$1{$2}$3")
			// Change special text into <wbr/> tag
			.replaceAll("&amp;wbr&amp;", "<wbr />")
			// Remove whitespace at start and end
			.trim();
		let output = "";
		let m = false;
		const { prefix, flags } = $;
		//<sup><a id="footnotey-ref-H" href="#footnotey-H" data-footnotey-ref aria-describedby="footnotey-label">1</a></sup>
		//Redo footnotes into <InnerLink>s
		const matcher = new RegExp(
			// pre                        id
			`^(.*?)<sup><a id="${prefix}([^"]+?)(?:(?<!-ref)-[0-9]+)?" `
			//                   to         linktext        post
			+ `href="#${prefix}([^"]+)"[^>]*>(.*?)</a></sup>(.*)$`
		);
		const footnotedata = {};
		while(m = text.match(matcher)) {
			const [, pre, id, to, linktext, post] = m;
			if(!footnotedata[id]) {
				footnotedata[id] = 0;
			}
			const noteNumber = ++footnotedata[id];
			output += `${pre}<sup><InnerLink showBacklink="backlink-${prefix}${id}-${noteNumber}" id="${prefix}${id}-${noteNumber}" data-hash-target to="${prefix}${to}">${linktext}</InnerLink></sup>`;
			text = post;
			flags.innerlink = true;
		}
		text = output + text;
		output = "";
		//<a href="#footnote-prefix-ref-H" data-footnote-prefix-backref aria-label="Back to reference H">↩</a>
		//Redo footnotes into <InnerLink>s
		const backmatcher =
			new RegExp(
				// pre                     to
				`^(.*?)<a href="#${prefix}([^"]+?)(?:(?<!-ref)-[0-9]+)?"[^>]*?`
				//  aria linktext                         linknumber?           post
				+ `( aria-label="[^"]*)"[^>]*?>(.*?(?:<sup>([0-9]+)</sup>)?)</a>(.*)$`
			);
		while(m = text.match(backmatcher)) {
			const [, pre, to, aria, linktext, linknumber, post] = m;
			const noteNumber = linknumber || "1";
			output += `${pre}<InnerLink id="backlink-${prefix}${to}-${noteNumber}" data-hash-target to="${prefix}${to}-${noteNumber}"${aria}-${noteNumber}">${linktext}</InnerLink>`;
			text = post;
			flags.innerlink = true;
		}
		text = output + text;
		output = "";
		//{table0}
		//Add <DisplayTable> for plain-text table refs.
		// Check for curly brackets or their HTML entities, as they may get accidentally converted along the way.
		while(m = text.match(/^(.*?)<p>‹table([0-9]+)›<[/]p>(.*)$/)) {
			const [, pre, table, post] = m;
			output += pre;
			const index = parseInt(table);
			if(index >= 0 && tables && index < tables.length) {
				if(tables[index].data.some(arr => arr.some(obj => obj && obj.data && Array.isArray(obj.data)))) {
					// TypeScript will assume ["str", "str"] is str[] if we don't explicitly tell it not to
					const {data, ...etc} = tables[index];
					const stringified = JSON.stringify(etc).slice(1); // Strip the initial curly-brace
					output += `<DisplayTable table={{"data":${JSON.stringify(data)} as RawDatum[][],${stringified}} />`;
					flags.rawdatum = true;
				} else {
					output += `<DisplayTable table={${JSON.stringify(tables[index])}} />`;
				}
				flags.displaytable = true;
			} else {
				output += `<p><code>‹table${table}›</code></p>`;
				logError(`ERROR: Bad Table: "‹table${table}›" in ${prefix}`);
			}
			text = post;
		}
		text = output + text;
		output = "";
		//<table>
		//Add "tableWrap" <div> around plain <table>s so they can be contained to one pageview and scroll horizontally
		while(m = text.match(/^(.*?)(<table>.+?<[/]table>)(.*)$/)) {
			const [, pre, table, post] = m;
			output += `${pre}<ScrollContainer id="${`${prefix}-table-${counter++}`}">${table}</ScrollContainer>`;
			text = post;
			flags.scrollcontainer = true;
		}
		text = output + text;
		output = "";
		//<td>
		//Add "ion-activatable" class to <td> where needed
		//<Link to="/${link}">${text}<IonRippleEffect /></Link>
		//   /^(.*?)<td( align="[^"]+")?>(.*?<[/]td>)(.*)$/
		while(m = text.match(
			/^(.*?)<td( align="[^"]+")?>(\s*<Link to="[^"]+">[^<]+<IonRippleEffect [/]><[/]Link>\s*<[/]td>)(.*)$/)
		) {
			const [, pre, align, td, post] = m;
			output += `${pre}<td${align || ""} className="ion-activatable">${td}`;
			text = post;
		}
		text = output + text;
		output = "";
		//<br> and <hr>
		//Reformat <br> and <hr> into JSX <br/> and <hr/>
		while(m = text.match(/^(.*?)(<[bh]r[^>]*)(?<![/])>(.*)$/)) {
			const [, pre, br, post] = m;
			output += `${pre}${br}/>`;
			text = post;
		}
		text = output + text;
		output = "";
		// Replace unneeded HTML entity for the quotation mark
		// ...but only when NOT inside of string attributes
		while(m = text.match(/^(.*?)(\b[a-z][-a-zA-Z0-9]*="[^"]+")(.*)$/)) {
			const [, toCheck, attribute, post] = m;
			output += toCheck.replace(/&quot;/g, "\"") + attribute;
			text = post;
		}
		output += text.replace(/&quot;/g, "\"");
		//Create implicit jumplists
		if(flags.implicitJumplist) {
			// WHY isn't this just InnerLink??
			let div = `<div className="jumpList" id="${prefix}jumplist"><h2>Jump to:</h2><ul>`;
			flags.implicitJumplist.forEach(pair => {
				const [text, id] = pair;
				div += `<li><InnerLink toTop to="${id}">${
					text.replaceAll("&quot;", "\"").replaceAll("&#39;", "'")
				}</InnerLink></li>`;
			});
			div += `</ul></div>`;
			flags.jumplist = true;
			// Use a marker if a jumplist needs to be placed specially.
			const m = output.match(/^(.*)<p>‹jumplist›<[/]p>(.*)$/);
			if(m) {
				const [, one, two] = m;
				output = one + div + two;
			} else {
				output = div + output;
			}
		}
		//Restore newlines
		return output.replace(/%%% split here %%%/g, "\n");
	};
};

// Convert markdown code into HTML, updating `$.flags` to note the outside Tags being used
const checkForBadDirective = /^(?!::|;;|.+(::|;;;))|^>*(:::|;;;)$|^>*(::[a-z][-a-zA-Z0-9_]*(\[[^{}\]\[]*\])?|(:::|;;;)[a-z][a-zA-Z0-9_]*)(\{(?:(?<=\s|\{)((?:[a-z][-a-zA-Z0-9]*|[xyzXYZ][-_a-zA-Z0-9]+)(=[0-9]+|=[-a-zA-Z+()&!][-a-zA-Z_0-9;/&#~+()!]*|=\"[^{}\[\]"]*\"|)\s*))*\})?$/
const convertDescription = (temporaryFlags, dirtyDesc, prefix, tables, openTag = "", closeTag = "") => {
	$.prefix = prefix;
	$.flags = {...temporaryFlags};

	// Test for malformed directives
	const desc = dirtyDesc.filter(d => {
		const m = d.match(checkForBadDirective);
		if(d.match(checkForBadDirective)) {
			return true;
		}
		logError("Malformed directive: [" + JSON.stringify(d) + "]");
		return false;
	});

	const marked = makeNewMarkedInstance(
		{
			gfm: true,
			hooks: {
				postprocess: postprocess(tables),
				preprocess: preprocess()
			}
		},
		// Add footnotes to this primary instance.
		markedFootnote({prefixId: prefix})
	);

	// Parse the text
	const parsed = marked.parse(convertLinks(desc).join("\n"));
	// Remove temporary flags from the output.
	const flags = {...$.flags};
	Object.keys(temporaryFlags).forEach(prop => {
		delete flags[prop];
	});
	// Return the parsed output, plus flags.
	return [`<${openTag}>${removeCurlyBrackets(parsed)}</${closeTag}>`, flags];
};
const convertRace = (temporaryFlags, dirtyDesc, prefix, tables, subraces, alternates, prop) => {
	const [d, f] = convertDescription(temporaryFlags, dirtyDesc, prefix, tables, "", "");

	const m = d.match(/<p>‹race options›<[/]p>/m);

	if(!m) {
		// Nothing to do here.
		return [d, f];
	}

	$.flags = {...f, block: true, race: true};
	let flag = true;
	const desc = d.split(/\n/).map(line => {
		let m;
		if(
			flag
			&& (m = line.match(
				/^(.*<div className="jumpList" id="race-[^"]+-jumplist"><h2>Jump to:<[/]h2><ul>.*?)(<[/]ul><[/]div>.*$)/
			))
		) {
			flag = true;
			// Handle jumplist.
			return `${m[1]}${
				subraces ? (
					`<li><InnerLink toTop to="${
						prefix
					}subraces">Subraces</InnerLink></li>`
				) : ""
			}${
				alternates ? (
					`<li><InnerLink toTop to="${
						prefix
					}alternate-racial-traits">Alternate Racial Traits</InnerLink></li>`
				) : ""
			}${
				prop !== "sahuagin" ? (
					`<li><InnerLink toTop to="${
						prefix
					}favored-class-options">Favored Class Options</InnerLink></li>`
				) : ""
			}${m[2]}`;
		} else if(line !== "<p>‹race options›</p>") {
			return line;
		}
		// Add RacialOptions element
		const ddd = `<RacialOptions ${
			subraces ? `subraces={[${
				subraces.map(sub => {
					const {title, sources, description} = sub;
					return `[${JSON.stringify(title)},${JSON.stringify(sources)},<>${description.join("")}</>]`;
				}).join(",")
			}]} ` : ""
		}${
			alternates ? `alternates={${JSON.stringify(alternates)}} ` : ""
		}race="${prop}" prefix="${prefix}"/>`;

		return ddd;
	}).join("\n");

	// Return the parsed output, plus flags.
	return [desc, {...$.flags, block: true, race: true}];
};

// Convert markdown code into HTML, updating `$.flags` to note the outside Tags being used
const convertCompileableDescription = ({
	temporaryFlags, d, title,
	prefix, compilationSources, replacements = [],
	footnoteMarker = "&FN&", linkMarker = "&L&",
	openTag = "", closeTag = ""
}) => {
	const desc = [...d];
	$.prefix = prefix;
	$.flags = {...temporaryFlags};
	const marked = makeNewMarkedInstance(
		{
			gfm: true,
			hooks: {
				postprocess: postprocess([]),
				preprocess: preprocess()
			}
		},
		// Add footnotes to this primary instance.
		markedFootnote({prefixId: prefix})
	);

	// Handle replacements
	const rxs = replacements.map(
		([rx, repl]) => [new RegExp(rx, "g"), repl]
	);
	desc.forEach((line, i) => {
		let q = line;
		rxs.map(([rx, repl]) => { q = q.replace(rx, repl) });
		desc[i] = q.replaceAll(footnoteMarker, "").replaceAll(linkMarker, "");
	});

	// Handle sources
	const dSource = [];
	compilationSources.forEach(s => {
		const [title, pg] = s;
		if(pg) {
			dSource.push(`${title}/${pg}`);
		} else {
			dSource.push(title);
		}
	});
	const sourceText = dSource.length > 0 ? `‹SOURCE ${dSource.join(";")}›` : "";

	sourceText && desc.unshift(sourceText, "");

	// Parse the text
	const parsed = marked.parse(convertLinks(desc).join("\n"));
	// Remove temporary flags from the output.
	const flags = {...$.flags};
	Object.keys(temporaryFlags).forEach(prop => {
		delete flags[prop];
	});
	// Return the parsed output, plus flags, plus source list.
	return [`<${openTag}>${removeCurlyBrackets(parsed)}</${closeTag}>`, flags];
};

// Convert markdown code into HTML, updating `$.flags` to note the outside Tags being used
const compileMultipleTogether = (compileFrom, prefix, temporaryFlags, openTag, closeTag) => {
	const { source, targets } = compileFrom;
	const {not_found, ...found} = basic_data_by_link[source];
	const desc = [];
	const footnotes = { count: 0, found: [] };
	targets.forEach(info => {
		if(Array.isArray(info)) {
			// Plain array of strings? Just insert it.
			desc.push(...info);
			return;
		}
		// Get all the info from the compiler
		const {
			limit, sort, link,
			join = "!-N-!",
			inlineReplacements = [],
			blockReplacements = [],
			footnoteMarker = "&FN&",
			linkMarker = "&L&",
			ignoreFootnotes
		} = info;
		// Track down everything we've been asked for.
		const pool = [];
		if(typeof limit === "string") {
			Object.entries(found).forEach(([p, v]) => {
				v.category === limit && !v.redirect && pool.push([p, v]);
			});
		} else if(limit.regex) {
			const rx = new RegExp(limit.regex);
			Object.entries(found).forEach(([p, v]) => {
				!v.redirect && v.category.match(rx) && pool.push([p, v]);
			});
		} else if(limit.uncategorized) {
			Object.entries(found).forEach(([p, v]) => {
				v.category === undefined && !v.redirect && !v.copyof && pool.push([p, v]);
			});
		} else if (limit.omit) {
			Object.entries(found).forEach(([p, v]) => {
				!limit.omit.includes(p) && !v.redirect && !v.copyof && pool.push([p, v]);
			});
		} else if (limit.only) {
			pool.push(...limit.only.map(p => [p, found[p]]));
		}
		// Check and verify that we found something to work with.
		if(!pool.length) {
			desc.push("[ERROR: Limit not found]");
			return;
		}
		// Sort the pool if needed.
		if(sort) {
			sort.toReversed().forEach(method => {
				const sorter = (
					method === "match"
						? (
							// match
							(a, b) => {
								const rx = new RegExp(limit.regex || "^.*");
								const x = (a[1].category.match(rx) || [""])[0];
								const y = (b[1].category.match(rx) || [""])[0];
								return x.localeCompare(y);
							}
						)
						: method === "match-p"
							? (
								// match, but use first matched parentheses
								(a, b) => {
									const rx = new RegExp(limit.regex || "^.*");
									const xx = (a[1].category.match(rx) || []).slice(1);
									const yy = (b[1].category.match(rx) || []).slice(1);
									const getFirst = (input) => {
										let x = "";
										while (input.length && !x) {
											x = input.shift();
										}
										return x || "";
									};
									const x = getFirst(xx);
									const y = getFirst(yy);
									return x.localeCompare(y);
								}
							)
							: method === "name"
								? (
									// name
									(a, b) => a[1].name.localeCompare(b[1].name)
								)
								: (
									// category
									(a, b) => a[1].category.localeCompare(b[1].category)
								)
				);
				pool.sort(sorter);
			});
		}
		// Convert replacements array to RegExp/string combos
		const irx = inlineReplacements.map(([regex, repl]) => {
			return [ new RegExp(regex, "g"), repl ];
		});
		const brx = blockReplacements.map(([regex, repl]) => {
			return [ new RegExp(regex, "g"), repl ];
		});
		// Assemble the compilation.
		const compilation = [];
		const max = pool.length - 1;
		pool.forEach((pair, i) => {
			const [propname, obj] = pair
			// Find indentation level and gather props
			const {name: n, compilationSources, description, level = 0} = obj;
			// Gather sources
			const sources = ignoreFootnotes ? [] : compilationSources.map(source => {
				const [title, pg] = source;
				const link = pg ? `‹source/${title}› pg. ${pg}` : `‹source/${title}›`;
				const counter = link + "count";
				if(!footnotes[link]) {
					const n = ++footnotes.count;
					const plain = pg ? `${title} pg. ${pg}` : title;
					footnotes[link] = n;
					footnotes.found.push([title, link, plain]);
					footnotes[counter] = 0;
				}
				return `@FN${footnotes[link]}${footnotes[counter]++ ? `-${footnotes[counter]}` : ""}`;
			});
			// Convert description
			const sourceline = sources.length ? (" " +sources.join(" ")) : "";
			const linkcharacter = `‹${source}/${propname}>«⮞› `;
			const d = description.map(
				(line, j) => {
					// Run the inline replacements
					let replaced = line;
					irx.forEach(([regex, repl]) => {
						replaced = replaced.replace(regex, repl);
					});
					return (
						replaced
							.replaceAll(footnoteMarker, sourceline)
								// The protocol is confusingly named 'source'... it makes sense in context
							.replaceAll(linkMarker, linkcharacter)
					);
				}
			);
			// Add the 'join' if needed
			// Smoosh description together and run the block replacements.
			const desc = ((i && join) ? join : "") + brx.reduce((acc, current) => {
				const [regex, repl] = current;
				return acc.replace(regex, repl);
			}, d.join("!-N-!"));
			// Add the description
			compilation.push(desc);
			// check for shifts in level
			if(i !== max) {
				const next = pool[i + 1][1].level || 0;
				const joiners = ["", ";;;", "!!!", "%%%"];
				if(next > level) {
					// Levels should only go up by 1
					compilation.push(
						"!-N-!" + joiners[next] + "div{className=abilityGroup}!-N-!"
					);
				} else if (next < level) {
					// Levels may drop by any amount
					let l = level;
					while (next < l) {
						compilation.push(
							"!-N-!" + joiners[l] + "!-N-!"
						);
						l--;
					}
				}
			} else {
				// Final entry - close all open blocks
				const joiners = ["", ";;;", "!!!", "%%%"];
				let l = level;
				while (l) {
					compilation.push(
						"!-N-!" + joiners[l]
					);
					l--;
				}
			}
		});
		const final = compilation.join("!-N-!");
		desc.push(...final.split("!-N-!"));
	});
	if(footnotes.count > 0) {
		const noted = {};
		desc.push("", ":::fakeFootnotes", "");
		footnotes.found.forEach((fn, i) => {
			const [title, link, plain] = fn;
			const multi = footnotes[link + "count"];
			const ender = (multi === 1 ? "}" : ` multi=${multi}}`)
			if(noted[title]) {
				desc.push(`@FN[${plain}]{from=${i+1}${ender}`);
			} else {
				desc.push(`@FN[${link}]{from=${i+1}${ender}`);
				noted[title] = true;
			}
		});
		desc.push("", ":::")
	}
	return convertDescription(temporaryFlags, desc, prefix, [], openTag, closeTag);
};

const createItem = (info, prop) => {
	const { title, description, parent_topics, siblings, subtopics, topLink, noFinder, addenda, tree, disambiguation, className } = info;
	let output = `const _${prop} = {title: "${title}"`;
	parent_topics && (output += `, parent_topics: ${JSON.stringify(parent_topics)}`);
	siblings && (output += `, siblings: ${JSON.stringify(siblings)}`);
	subtopics && (output += `, subtopics: ${JSON.stringify(subtopics)}`);
	topLink && (output += `, topLink: ${JSON.stringify(topLink)}`);
	noFinder && (output += ", noFinder: true");
	addenda && (output += `, addenda: ${JSON.stringify(addenda)}`);
	tree && (output += `, tree: ${JSON.stringify(tree)}`);
	className && (output += `, className: "${className}"`);
	disambiguation && (output += `, notBookmarkable: true`);
	output += `, jsx: ${description}};`;
	return output;
};

const createCopyItem = (info, prop, copy) => {
	const { title, parent_topics, siblings, subtopics, topLink, noFinder, className } = info;
	let output = `const _${prop} = {..._${copy}`;
	title && (output += `, title: "${title}"`);
	parent_topics && (output += `, parent_topics: ${JSON.stringify(parent_topics)}`);
	siblings && (output += `, siblings: ${JSON.stringify(siblings)}`);
	subtopics && (output += `, subtopics: ${JSON.stringify(subtopics)}`);
	topLink && (output += `, topLink: ${JSON.stringify(topLink)}`);
	noFinder && (output += ", noFinder: true");
	className && (output += `, className: "${className}"`);
	return output + "};";
};

// If entities are used inside links inside tables.data, they must be converted before being saved to a file.
const entities_in_tables = [
	// [
	//   matching RegExp,
	//   replacement RegExp with global flag,
	//   code point to be the replacement (a number)
	// ]
	[/‹[^›]+&dagger;/, /&dagger;/g, 0x2020],
	[/‹[^›]+&Dagger;/, /&Dagger;/g, 0x2021],
	[/‹[^›]+&eacute;/, /&eacute;/g, 0x00E9],
	[/‹[^›]+&times;/, /&times;/g, 0x00D7]
];

// DO THE THINGS
if(!$.skipFeatTree) {
	const getFeatName = (prop) => {
		return featInfo[`feat/${prop}`] || false;
	};
	const parseFeatTree = (tree, ids = []) => {
		const anchor = "featTreePageAnchor-";
		const output = [];
		tree.forEach(branch => {
			const { prop, coparents, coparentsNolink, primary, leaves } = branch;
			$.current = "Feat Tree: " + prop;
			const link = "feat/" + prop;
			const title = getFeatName(prop);
			if(!title) {
				logError(`Cannot find tree.`);
				return output.push(`<div><strong>ERROR</strong> trying to find "${prop}".</div>`);
			}
			const id = primary ? (anchor + prop) : undefined;
			output.push(
				`<div className="leaf${(coparents ? " hasCoparents" : "")}"${id ? ` id="${id}"` : ""}>`,
				`<div className="leafName">${ids.length === 0 ? "" : String.fromCharCode(10551) + " "}`,
				`<Link to="/${link}">${title}</Link></div>`
			);
//			id && output.push(`<div id="${"dummy-" + id}"></div>`);
			if(coparents) {
				output.push(
					`<div className="coparents"><strong>Also requires:</strong> `,
					coparents.map(cp => {
						const title = getFeatName(cp);
						if(!title) {
							logError(`Couldn't find coparent "${cp}".`)
							return `<strong>ERROR</strong> trying to find "${cp}".`
						}
						const id = ids.join("-") + `-${prop}-coparent-${cp}`;
						return coparentsNolink ? `<span className="coparent">${title}</span>` : `<span className="coparent" id="${id}"><InnerLink toCenter to="${anchor + cp}">${title}</InnerLink></span>`;
					}).join(", "),
					"</div>"
				);
			} else if (ids.length === 0) {
				output.push(`<div className="coparents"><strong>Base Feat</strong></div>`);
			}
			leaves && output.push(parseFeatTree(leaves, [...ids, prop]));
			output.push("</div>");
		});
		return output.join("");
	};

	const featTreePage = [
		"import Link from '../../components/Link';",
		"import InnerLink from '../../components/InnerLink';",
		"const jsx=<>"
			//+ parseFeatTree(featTreeData)
			+ featTreeData.map(ftd => `<section>${parseFeatTree([ftd])}</section>`).join("")
			+ "</>;",
		"export default jsx;"
	].join("\n").trim();

	const testfile = get(`./src/pages/subpages/_GEN_feat_tree_page.tsx`).trim();

	if(testfile === featTreePage) {
		console.log(`UNCHANGED ./src/pages/subpages/_GEN_feat_tree_page.tsx`);
	} else {
		// Write that file
		fs.writeFileSync(`./src/pages/subpages/_GEN_feat_tree_page.tsx`, featTreePage);
		// Announce success
		console.log(`Saved ./src/pages/subpages/_GEN_feat_tree_page.tsx`);
		$.savedCount++;
	}
	$.parsedCount++;
}

if($.errorCount) {
	console.log(`>> Found [${$.errorCount}] errors in feat tree.`);
	$.errorCount = 0;
}

// Detemine what we're parsing
const getParsing = () => {
	const groups = {...basic_data_groups};
	// Ignoring sources, they are a special case
	delete groups["sources"];
	if(!$.limit) {
		return [groups, Object.keys(groups).length];
	}
	const newGroups = {};
	const rx = [];
	let count = 0;
	$.limit.forEach(prop => {
		if(typeof prop !== "string") {
			rx.push(prop);
		} else if(groups[prop]) {
			newGroups[prop] = groups[prop];
			count++;
		} else {
			logError(`CANNOT FIND: ["${prop}"]`);
		}
	});
	if(rx.length > 0) {
		Object.keys(groups).forEach(prop => {
			if(newGroups[prop]) { return; /* SKIP! */ }
			if(rx.some(regex => prop.match(regex))) {
				count++;
				newGroups[prop] = groups[prop];
				console.log("Matched " + prop);
			}
		});
	}
	return [newGroups, count];
};
const [all_usable_groups, number_of_groups] = getParsing();

//   Create all other files, including _GEN_link.tsx files.
Object.entries(all_usable_groups).forEach((pairing, groupindex) => {
	const [groupProp, group] = pairing;
	const {
		data,
		datatype,
		link,
		num
	} = group;
	const final = [];
	const baselink = num ? `${link}${num}` : link;
	const copies = [];
	const copyRecord = {};
	const groupFlags = {};
//	const template = templates_by_link[link] || templates_by_link._basic;
	Object.entries(data).forEach(([prop, value]) => {
		$.current = `${groupProp}/${prop}`;
		$.currentProp = prop;
		// Handle alternateOf
		let base;
		if(value.alternateOf) {
			const {alternateOf, regex, ...v} = value;
			base = {...data[value.alternateOf], ...v};
			let d = [...base.description];
			regex.forEach((pair) => {
				const [rxp, rep] = pair;
				const rx = new RegExp(rxp, "g");
				d = d.map(line => line.replace(rx, rep));
			});
			base.description = d;
		} else {
			base = value;
		}
		// Get data
		const {
			name: n, title: t, description: d, copyof,
			tables, topLink, parent_topics,
			subtopics, siblings, noFinder, className,
			replacements, compilationSources,
			footnoteMarker, linkMarker, redirect,
			compileFrom, addenda, disambiguation, tree,
			subraces, alternates
		} = base;
		// Convert entities in tables
		tables && entities_in_tables.forEach(([matcher, replacer, codepoint]) => {
			tables.forEach((table, ti) => {
				table.data.forEach((row, ri) => {
					row.forEach((col, ci) => {
						if(typeof col === "string") {
							// Don't bother testing non-strings
							if (col.match(matcher)) {
								const fixed = col.replace(replacer, String.fromCharCode(codepoint));
								tables[ti].data[ri][ci] = fixed;
							}
						} else if (Array.isArray(col) && col[1].match(matcher)) {
							// The second half of an array in this context is always a displayed string
							const fixed = col[1].replace(replacer, String.fromCharCode(codepoint));
							tables[ti].data[ri][ci][1] = fixed;
						}
					})
				})
			})
		})
		// Temporary flags should NEVER match regular flags.
		const temporaryFlags = {};
		const info = { className };
		let converted = [undefined, {}];
		switch (datatype) {
			case "main":
				info.title = t;
				groupFlags.list = true;
				if (compileFrom && !copyof && !redirect) {
					temporaryFlags.mainCompilation = true;
					converted = compileMultipleTogether(compileFrom, `${link}-${prop}-`, temporaryFlags, "IonList lines=\"full\"", "IonList");
				} else if (!copyof && !redirect) {
					converted = convertDescription(temporaryFlags, d, `${link}-${prop}-`, tables, "IonList lines=\"full\"", "IonList");
				}
				break;
			case "compileable":
				if(!redirect) {
					info.title = n;
					info.topLink = topLink;
					info.addenda = addenda;
					info.tree = tree;
					converted = convertCompileableDescription({
						temporaryFlags,
						d,
						prefix: `${link}-${prop}-`,
						compilationSources,
						replacements,
						footnoteMarker,
						linkMarker
					});
				}
				break;
			case "race":
				info.title = n;
				info.topLink = topLink;
				if(!copyof && !redirect) {
					if(d) {
						converted = convertRace(
							temporaryFlags,
							d,
							`${link}-${prop}-`,
							tables,
							subraces,
							alternates,
							prop
						);
					} else {
						logError(`ERROR: ${link}/${prop} does not have a description.`);
						converted = [ "ERROR: This entry has no description.", {} ];
					}
				}
				break;
			case "rule":
				info.parent_topics = parent_topics;
				info.subtopics = subtopics;
				info.siblings = siblings;
				// passes through
			default:
				info.title = n;
				info.topLink = topLink;
				if(!copyof && !redirect) {
					if(d) {
						converted = convertDescription(temporaryFlags, d, `${link}-${prop}-`, tables);
					} else if (compileFrom) {
						converted = compileMultipleTogether(compileFrom, `${link}-${prop}-`, temporaryFlags, `div className="compilation"`, "div");
					} else {
						logError(`ERROR: ${link}/${prop} does not have a description or a compileFrom property.`);
						converted = [ "ERROR: This entry has no description.", {} ];
					}
				}
		}
		const [convertedDescription, newflags] = converted;
		convertedDescription !== undefined && (info.description = convertedDescription);
		info.noFinder = noFinder;
		info.disambiguation = disambiguation;
		Object.keys(newflags).forEach((flag) => {
			if(flag === "obedienceImports") {
				const base = groupFlags[flag] || [];
				groupFlags[flag] = [...base, ...newflags[flag]];
			} else {
				groupFlags[flag] = true
			}
		});
		if(copyof) {
			copies.push([prop, copyof, {...info}]);
		} else if (!redirect) {
			copyRecord[prop] = true;
			final.push([prop, createItem(info, prop)]);
		}
	});
	$.current = groupProp;
	let somethingChanged;
	let remaining = [...copies];
	do {
		somethingChanged = false;
		const missing = [];
		remaining.forEach(([prop, copyof, info]) => {
			if(copyRecord[copyof]) {
				final.push([prop, createCopyItem(info, prop, copyof)]);
				copyRecord[prop] = true;
				somethingChanged = true;
			} else {
				missing.push([prop, copyof, info]);
			}
		});
		remaining = missing;
	} while ((remaining.length > 0) && somethingChanged);
	remaining.forEach(([prop, copyof]) => {
		logError(`MISSING "${copyof}" property in ${prop}.copyof`);
	});
	const imports = [];
	const ionic = [];
	// Check groupFlags for Ionic components
	groupFlags.list && ionic.push("IonList");
	if(groupFlags.accordion) {
		ionic.push("IonAccordion", "IonItem", "IonLabel");
	} else {
		groupFlags.item && ionic.push("IonItem");
		groupFlags.label && ionic.push("IonLabel");
	}
	groupFlags.divider && ionic.push("IonItemDivider");
	groupFlags.ripple && ionic.push("IonRippleEffect");
	groupFlags.icon && ionic.push("IonIcon");
	ionic.length > 0 && imports.push(`import {${ionic.join(",")}} from '@ionic/react';`);
	// Check groupFlags for other components
	groupFlags.rawdatum && imports.push(`import { RawDatum } from '../../types';`);
	groupFlags.displaytable && imports.push(`import DisplayTable from '../../components/DisplayTable';`);
	groupFlags.header && imports.push(`import Header from '../../components/Header';`);
	groupFlags.accordion && imports.push(`import AccordionGroup from '../../components/AccordionGroup';`);
	groupFlags.link ? imports.push(
			`import Link${groupFlags.thlink ? ", {ThLink}" : ""} from '../../components/Link';`
		) : (
			groupFlags.thlink && imports.push(`import {ThLink} from '../../components/Link';`)
		);
	groupFlags.ability && imports.push(
		`import Pair from '../../components/AbPair';`,
		`import Ability from '../../components/Ability';`
	);
	groupFlags.race && imports.push(`import RacialOptions from '../../components/RacialOptions';`);
	groupFlags.block && imports.push(`import {Block,Row,Cell} from '../../components/Block';`);
	groupFlags.duo && imports.push(`import Duo from '../../components/Duo';`);
	groupFlags.mainlink && imports.push(`import MainLink from '../../components/MainLink';`);
	groupFlags.scrollcontainer && imports.push(`import ScrollContainer from '../../components/ScrollContainer';`);
	(groupFlags.innerlink || groupFlags.jumplist) && imports.push(`import InnerLink from '../../components/InnerLink';`);
	groupFlags.bylevelpop && imports.push(`import ByLevelPop from '../../components/ByLevelPop';`);
	groupFlags.mdef && imports.push(`import Defense from '../../components/monsters/Defense';`);
	groupFlags.minfo && imports.push(`import Info from '../../components/monsters/Info';`);
	groupFlags.moffense && imports.push(`import Offense from '../../components/monsters/Offense';`);
	groupFlags.mspell && imports.push(`import SpellBlock from '../../components/monsters/SpellBlock';`);
	groupFlags.mstats && imports.push(`import Stats from '../../components/monsters/Stats';`);
	groupFlags.meco && imports.push(`import Ecology from '../../components/monsters/Ecology';`);
	groupFlags.drug && imports.push(`import DrugInfo from '../../components/DrugInfo';`);
	groupFlags.tabular && imports.push(`import Tabular from '../../components/Tabular';`);
	groupFlags.floater && imports.push(`import Floater from '../../components/Floater';`);
	groupFlags.faith && imports.push(`import FaithInfo from '../../components/FaithInfo';`);
	groupFlags.grid && imports.push(`import Grid from '../../components/Grid';`);
	groupFlags.aff && imports.push(`import AffInfo from '../../components/AfflictionInfo';`);
	groupFlags.trap && imports.push(`import TrapInfo from '../../components/TrapInfo';`);
	groupFlags.haunt && imports.push(`import HauntInfo from '../../components/HauntInfo';`);
	groupFlags.room && imports.push(`import RoomInfo from '../../components/RoomInfo';`);
	groupFlags.spellinfo && imports.push(`import SpellInfo from '../../components/SpellInfo';`);
	groupFlags.spelllist && imports.push(`import SpellList from '../../components/SpellList';`);
	groupFlags.message && imports.push(`import Message from '../../components/Message';`);
	groupFlags.kinetic && imports.push(`import Kinetic from '../../components/Kinetic';`);
	groupFlags.icons && imports.push(`import Icons from '../../components/Icons';`);
	groupFlags.bonus && imports.push(`import Bonus from '../../components/Bonus';`);
	groupFlags.classBlock && imports.push(`import ClassBlock from '../../components/ClassBlock';`);
	(groupFlags.obedienceImports || []).forEach(
		prop => imports.push(`import Obedience_${prop} from '../../components/obediences/${prop}';`)
	);
	// Add saved info;
	const allprops = [];
	const output = imports.concat(final.map(([prop, object]) => {
		allprops.push(prop);
		if(groupFlags.jumplist && object.match(/="jumpList"/)) {
			return object.replace(/\{title:/, "{hasJL:true,title:");
		}
		return object;
	}));
	// Add an export
	output.push(`export default {${allprops.map(prop => `${prop}:_${prop}`).join(",")}}`);

	const filename = `./src/pages/subpages/_GEN_${baselink}.tsx`;
	const testfile = get(filename).trim();
	const theOutput = output.join("\n").trim();

	if(testfile === theOutput) {
		//console.log(`UNCHANGED ${filename} (${groupindex + 1} of ${number_of_groups})`);
		//return;
		$.unsavedCount++;
		if($.unsavedCount === 25) {
			console.log(`... (passing ${groupindex + 1} of ${number_of_groups})`);
			$.unsavedCount = 0;
		}
	} else {
		$.unsavedCount = 0;
		// Write that file
		fs.writeFileSync(filename, theOutput);
		// Announce success
		console.log(`Saved ${filename} (${groupindex + 1} of ${number_of_groups})`);
		$.savedCount++;
	}
	$.parsedCount++;
});

console.log(`\n\n>> Saved [${$.savedCount}] new files (out of ${$.parsedCount}).`);

if($.errorCount) {
	console.log(`\n\n>> Found [${$.errorCount}] errors.`);
}
