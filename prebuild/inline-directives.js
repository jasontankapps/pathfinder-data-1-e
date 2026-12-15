import checkForEncodedLink from './tests/checkForEncodedLink.js';
import makeListBlock from './block/list.js';
import fn from './inline/fn.js';

const getInlineDirectives = (globalVariable, marker = "@") => {
	const $ = globalVariable;
	return {
		level: "inline",
		marker,
		renderer: (token) => {
			const {prefix, flags, addToJumpList, logError, makeNewMarkedInstance} = $;
			const {text = "", attrs = {}, meta} = token;
			const maybeJL = (attrs, text) => {
				if(attrs.jl) {
					// Add as jumplist
					const id = prefix + (
						attrs.id
						|| text
							.replace(/ +/g, "-")
							.toLowerCase()
							.replace(/[^-a-z0-9]/g, "")
					);
					addToJumpList(text, id, attrs.jl);
					return id;
				}
			};
			let tag = meta.name;
			if(tag === "ripple" || tag === "hll") {
				// @ripple[link/Text]
				const m = checkForEncodedLink(text, { bare: true });
				if(m) {
					flags.link = true;
					const {link, text} = m;
					if(tag === "ripple") {
						flags.ripple = true;
						return `<Link to="/${link}">${makeNewMarkedInstance().parseInline(text)}<IonRippleEffect /></Link>`;
					}
					// hll - highlighted link
					const id = maybeJL(attrs, text);
					return (
						`<strong className="hl"${
							id ? ` id="${id}" data-hash-target` : ""
						}><Link to="/${link}">${
							makeNewMarkedInstance().parseInline(text)
						}</Link></strong>`
					);
				}
				logError(`Bad @${tag} => [${text}]`);
				tag = "b";
			} else if (tag.startsWith("HLL")) {
				// Highlight
				const txt = tag.slice(3);
				const m = txt.match(/^(.+?)__(.+)$/);
				let level = 1;
				if(m) {
					level++;
					const [,protocol,property] = m;
					const mm = checkForEncodedLink(`${protocol}/${property.replaceAll("_", " ")}`, { bare: true });
					if(mm) {
						const {link, text} = mm;
						return (
							`<strong className="hl"><Link to="/${link}">${
								makeNewMarkedInstance().parseInline(text)
							}</Link></strong>`
						);
					}
				}
				console.log("ERROR using @HLLtext format. [", txt, "] Level", level);
				tag = "b";
			} else if (tag === "hl" || tag === "HL") {
				// Highlight
				const marked2 = makeNewMarkedInstance();
				const id = maybeJL(attrs, text);
				return `<strong className="hl"${id ? ` id="${id}" data-hash-target` : ""}>${marked2.parseInline(text)}</strong>`;
			} else if (tag.startsWith("HL")) {
				// Highlight
				const marked2 = makeNewMarkedInstance();
				const txt = tag.slice(2).replaceAll("_", " ");
				return `<strong className="hl">${marked2.parseInline(txt)}</strong>`;
			} else if (tag.startsWith("LINK")) {
				// Inner link
				const marked2 = makeNewMarkedInstance();
				const base = tag.slice(4);
				const txt = base.replaceAll("_", " ");
				const id = prefix + (attrs.id || base.toLowerCase().replace(/_+/g, "-").replace(/[^-a-z0-9]/g, ""));
				flags.innerlink = true;
				return `<InnerLink toTop to="${id}">${marked2.parseInline(txt)}</InnerLink>`;
			} else if (tag === "FN") {
				// Fake footnotes
				const { from, multi } = attrs;
				return fn({text, prefix, from, multi, makeNewMarkedInstance, flags});
			} else if (tag.startsWith("FN")) {
				// Fake footnotes
				// @FN1                      - Link to footnote #1
				// @FN1-n                    - The nth link to footnote #1
				// @FN[Text]{from=1 multi=n} - The footnote itself.
				const { from, multi } = attrs;
				return fn({text: tag.slice(2), prefix, from, multi, makeNewMarkedInstance, flags});
			} else if (tag.startsWith("I-")) {
				// Initial icons
				flags.icons = true;
				const base = tag.slice(2);
				const id = prefix + (attrs.id || base.toLowerCase().replace(/_+/g, "-").replace(/[^-a-z0-9]/g, ""));
				return `<Icons id="${id}-icons" wrapper="prefixIcon" list={${JSON.stringify(base.split("-"))}} />`;
			} else if (tag.startsWith("IR-")) {
				// Initial icons
				flags.icons = true;
				const base = tag.slice(3);
				const id = prefix + (attrs.id || base.toLowerCase().replace(/_+/g, "-").replace(/[^-a-z0-9]/g, ""));
				return `<Icons id="${id}-icons" wrapper="postfixIcon" list={${JSON.stringify(base.split("-"))}} />`;
			} else if (tag.startsWith("B-")) {
				// Bonus equal to fraction of level
				//  @B-(identifier-)?#[mfytan]p?#?-class(-x)?
				//  @B-3m-cleric => This bonus...one-third of his cleric level (linked to misc/one_third)
				//  @B-3yp-cleric => These bonuses...one-third of your cleric level (linked to misc/one_third)
				//  @B-3f1-cleric-x => This bonus...1 + one-third of her cleric level (no link)
				//  @B-number-3f-cleric-x => This number...one-third of her cleric level (no link)
				// _ in the class gets transformed into a space
				const m = tag.slice(2).match(/(?:([^- ]+)-)?([23456])([mfytan])(p)?([0-9])?-([^- ]+)(-x)?$/);
				if(!m) {
					logError(`Invalid [${tag}].`);
					return "";
				}
				const [, what, num, gender, plural, plusextra, classname, nolink] = m;
				flags.bonus = true;
				return `<Bonus ${gender === "n" ? "an" : gender} c="${classname.replaceAll("_", " ")}" n={${num}}${plural ? " pl" : ""}${nolink ? " link={false}" : ""}${what ? ` type="${what.replaceAll("_", " ")}"` : ""}${plusextra ? ` p={${plusextra}}` : ""} />`;
			} else if (tag === "list") {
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
						.replace(/&(times|quot|emsp|[nm]dash|frac(?:1[24]|34)|deg|amp|shy|[dD]agger|[aeiou](?:acute|grave|circ|uml)|#[0-9]+|#x[0-9a-fA-F]+)&/g, "&$1;");
				};
				return makeListBlock({
					text,
					attrs,
					logError,
					inline: true,
					maybeClear: "",
					marked2: makeNewMarkedInstance(),
					convertEncodedInfo
				});
			}
			switch(tag) {
				case "SA":
					return "<strong className=\"hl\">standard action</strong>";
				case "MA":
					return "<strong className=\"hl\">move action</strong>";
				case "MEA":
					return "<strong className=\"hl\">move-equivalent action</strong>";
				case "FA":
					return "<strong className=\"hl\">free action</strong>";
				case "RA":
					return "<strong className=\"hl\">full-round action</strong>";
				case "WA":
					return "<strong className=\"hl\">swift action</strong>";
				case "IA":
					return "<strong className=\"hl\">immediate action</strong>";
				case "b":
					tag = "strong";
					break;
				case "i":
					tag = "em";
					break;
				case "strong":
				case "span":
				case "em":
					break;
				default:
					return false;
			}
			// We are either strong, em, or span
			const marked2 = makeNewMarkedInstance();
			const id = prefix + (attrs.id || text.replace(/ +/g, "-").toLowerCase().replace(/[^-a-z0-9]/g, ""));
			// implicit jumplist
			attrs.jl && addToJumpList(text, id, attrs.jl);
			return `<${tag} id="${id}" data-hash-target>${marked2.parseInline(text)}</${tag}>`;
		}
	}
};

export default getInlineDirectives;
