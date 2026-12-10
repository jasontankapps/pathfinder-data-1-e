import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Concordance of Rivals" sourcePage={17} basicObedience={"Ritually bleach your hair and whisper prayers in protean song for an hour, naked, in public view."} basicBenefit={"Gain a +4 sacred bonus on saves against the spells, spell-like abilities, and supernatural abilities of creatures with the lawful subtype."} benefitIcons={["def"]} monitor={{simple:{boon1:"**Fated (Sp)** ‹spell/liberating command› 3/day, ‹spell/shard of chaos› 2/day, or ‹spell/borrow fortune› 1/day",icons1:["magic"],boon2:"**Inviolate Freedom (Ex)** Once per day as an <strong className=\"hl\">immediate action</strong> when subjected to any circumstance or condition that impedes your movement, you can swap positions or conditions with another creature within 60 feet. An unwilling creature can resist this effect with a Will save (DC = 10 + half your HD + your Charisma modifier).",icons2:[],boon3:"**Herald of Paradox (Su)** You can tinker with probability as a <strong className=\"hl\">swift action</strong>. This manifests as a swirling halo of protean symbols and grants you prescience for a number of rounds equal to half your character level. This prescience allows you to roll twice and use the better result on a single d20 roll each round.",icons3:[]}}} />;
};

export default Info;
