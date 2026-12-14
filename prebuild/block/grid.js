const $order = ["E","A","B","G","C","D","I","O","P","R","S","W","T","Z"];
const $notes = ["&#42;","&dagger;","&Dagger;"];

const makeGridBlock = ({marked2, convertEncodedInfo, maybeClear, attrs, logError}) => {
	const {
		info
	} = attrs;
	const parse = x => marked2.parseInline(convertEncodedInfo(x));
	//
	// CONVERT INFO
	//
	if(!info) {
		logError("---> Missing Pantheon");
		return `${maybeClear}<p><strong>Missing 'info' prop in ::grid</strong></p>\n`;
	}
	const grid = { spells: [] };
	const notes = [];
	const rawNotes = [];
	const found = new Set();
	info.split("~").forEach(group => {
		const [spell, ...pairs] = group.split("|");
		const row = {};
		grid.spells.push(spell);
		while(pairs.length > 0) {
			const cs = pairs.shift().split("");
			const [lv, note] = pairs.shift().split("=");
			let level = lv;
			if(note) {
				const flag = rawNotes.includes(note);
				const mark = $notes[flag ? rawNotes.indexOf(note) : notes.length];
				level = lv + mark;
				if(!flag) {
					rawNotes.push(note);
					notes.push(`<b>${mark}</b> ${parse(note)}`);
				}
			}
			level = parse(level);
			level = level.match(/[<>&]/) ? `<>${level}</>` : `"${level}"`
			cs.forEach(c => {
				row[c] = level;
				found.add(c);
			});
		}
		grid[spell] = row;
	});
	//
	// START CODE
	//
	const cols = [];
	const rows = [];
	const output = [
		`${maybeClear}<Grid `
	];
	$order.forEach(c => {
		if(found.has(c)) {
			cols.push(c);
		}
	});
	output.push(`cols={${JSON.stringify(cols)}}`);
	grid.spells.toSorted().forEach(spell => {
		const row = [spell];
		const info = grid[spell];
		cols.forEach(col => row.push(info[col] || "\"\""));
		rows.push(row);
	});
	output.push(`rows={[[${rows.map(row => {
		const [spell, ...etc] = row;
		return `"${spell}",`+etc.join(",");
	}).join("],[")}]]}`);
	notes.length > 0 && output.push(`notes={[${notes.map(n => `<>${n}</>`).join(",")}]}`);
	return output.join(" ") + " />\n";
}

export default makeGridBlock;
