import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Concordance of Rivals" sourcePage={18} basicObedience={"Drink a diluted preparation of poison - a single dose of poison is sufficient to prepare five such draughts, and the dilution grants you a +5 circumstance bonus on your saving throw - or allows a venomous creature to bite you."} basicBenefit={"You gain an innate sense of poison, per ‹spell/detect poison›, as an extraordinary ability with a range of 20 feet."} benefitIcons={["power"]} monitor={{simple:{boon1:"**Serpent's Kiss (Sp)** ‹spell/polypurpose panacea› 3/day, ‹spell/touch injection› 2/day, or ‹spell/sands of time› 1/day",icons1:["magic"],boon2:"**Breath of Life (Sp)** You can cast ‹spell/restoration› once per day.",icons2:["magic"],boon3:"**Wonders of Age (Su)** You no longer take ability score penalties from ‹rule/aging› and cannot be magically aged. Any penalties you may have already incurred remain in place, however. Bonuses still accrue, and you still die of old age when your time is up.",icons3:[]}}} />;
};

export default Info;
