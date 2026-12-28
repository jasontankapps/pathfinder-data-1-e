import { globSync as glob } from 'glob';
import fs from 'fs';
import checkForEncodedLink from './prebuild/tests/checkForEncodedLink.js';
import isALink, { $All, $KnownProps } from './prebuild/get-all-links.js';

let errors = 0;
let count = 0;

const source = $All[0][1];

const obediences = glob('./src/components/obediences/*.tsx').map(x => "./" + x.replace(/[\\]+/g, "/"));

const generated = glob('./src/**/_GEN_*.tsx').map(x => "./" + x.replace(/[\\]+/g, "/")).sort();

const total = generated.length;
const obtotal = obediences.length;

const guts = (text) => {
	let test = text;
	let m;
	while(m = test.match(/^.*?<Link [^>]*\bto="[/]?([^"/]+)[/]([^"]+)"[^>]*>(.*)$/)) {
		const [, protocol, property, next] = m;
		test = next;
		if(protocol !== "icons" && !isALink(protocol, property)) {
			console.log(`INVALID LINK IN (${i + 1}) [${file}]\n\t${protocol}/${property}`);
			errors++;
			count = 0;
		}
	}
};

console.log(`FOUND: ${total} files and ${obtotal} obediences.`);

console.log("CHECKING OBEDIENCES");

obediences.forEach((file, i) => {
	const text = fs.readFileSync(file, 'utf8').replace(/[\n\r]/g, "").replaceAll("\t", "");
	const invalid = [];
	let temp = text, m;
	// Testing for ‹link/text›
	while(m = checkForEncodedLink(temp, {testing: true})) {
		const { link: potential, post, protocol, property, original: fulltext} = m;
		if(protocol === "source") {
			if(!source[property]) {
				invalid.push(fulltext === `‹${potential}›` ? fulltext : `${fulltext} => ${potential}`);
			}
		} else if (!$KnownProps[protocol] || !$KnownProps[protocol][property]) {
			invalid.push(fulltext === `‹${potential}›` ? fulltext : `${fulltext} => ${potential}`)
		}
		temp = post;
	}
	if(invalid.length) {
		console.log(`INVALID (${i + 1}) [${file}]:\n\t${invalid.join("\n\t")}`);
	}
	guts(text);
	if(++count === 50) {
		count = 0;
		console.log(`...passing file ${i + 1} of ${obtotal}`);
	}
});

count = 0;

console.log("CHECKING OTHER FILES");

generated.forEach((file, i) => {
//	const flag = file.match(/_GEN_ability2/);
	const text = fs.readFileSync(file, 'utf8').replace(/[\n\r]/g, "");
	guts(text);
	if(++count === 50) {
		count = 0;
		console.log(`...passing file ${i + 1} of ${total}`);
	}
});

console.log(`FINISHED with ${errors} errors.`);
