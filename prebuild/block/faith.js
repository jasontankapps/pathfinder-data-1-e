const makeFaithBlock = ({marked2, convertEncodedInfo, maybeClear, attrs, logError, float}) => {
	const {
		pan, otherPan, aoc, realm,
		ally, rel, enemy, minions, herald,
		temple, days, symbol, animal, color,
		cow, nat
	} = attrs;
	const parse = x => marked2.parseInline(convertEncodedInfo(x));
	//
	// START CODE
	//
	const output = [
		`${maybeClear}<FaithInfo`
	];
	//
	// SAVE PANTHEONS AND CONCERNS
	//
	if(!pan) {
		logError("---> Missing Pantheon")
	} else {
		output.push(`pan="${pan}"`);
	}
	if(otherPan) {
		output.push(`otherPan={${JSON.stringify(otherPan.split("~"))}}`);
	}
	if(!aoc) {
		logError("---> Missing AoC")
	} else {
		output.push(`aoc="${aoc}"`);
	}
	//
	// SAVE PERSONAL INFO
	//
	realm && output.push(`realm="${realm}"`);
	ally && output.push(`ally={${JSON.stringify(ally.split("~"))}}`);
	rel && output.push(`rel={<>${parse(rel)}</>}`);
	enemy && output.push(`enemy={${JSON.stringify(enemy.split("~"))}}`);
	minions && output.push(`minions={<>${parse(minions)}</>}`);
	herald && output.push(`herald={<>${parse(herald)}</>}`);
	temple && output.push(`temple="${temple}"`);
	days && output.push(`days="${days}"`);
	symbol && output.push(`symbol="${symbol}"`);
	animal && output.push(`animal="${animal}"`);
	color && output.push(`color="${color}"`);
	cow && output.push(`cow="${cow}"`);
	nat && output.push(`nat="${nat}"`);

	//
	// TURN ANY PROPS THAT DON'T NEED TO BE FRAGMENTS INTO SIMPLE STRINGS
	//
	let potential = output.join(" ") + " />";
	let final = "";
	let m;
	while(m = potential.match(/(^.*?)=\{(?:<>|")([^<>"]+)(?:<[/]>|")\}(.*$)/)) {
		const [,pre,text,post] = m;
		final = final + `${pre}="${text}"`;
		potential = post;
	}
	return final + potential + "\n";
}

export default makeFaithBlock;
