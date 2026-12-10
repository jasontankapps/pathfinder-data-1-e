import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Chronicle of the Righteous" sourcePage={22} basicObedience={"Scatter a handful of grain and then pick up each grain and place it in a single pile."} basicBenefit={"Gain a +4 sacred bonus to AC against attacks of opportunity provoked by moving out of a threatened space."} benefitIcons={["def"]} celestial={{simple:{boon1:"**Herder (Sp)** ‹spell/calm animals› 3/day, ‹spell/animal trance› 2/day, or ‹spell/dominate animal› 1/day",icons1:["magic"],boon2:"**Divine Flock (Sp)** You can cast ‹spell/summon stampede› three times per day. This ability is the equivalent of a 7th-level spell.",icons2:["magic"],boon3:"**Spirit Herd (Su)** You and up to one ally per HD can transform into an ethereal herd of animals of your choice as long as all of you are within 30 feet of one another. Your herd travels as if under the effects of an ‹spell/ethereal jaunt› spell. In addition, you and the other members of the herd are connected telepathically for the duration of the effect.",icons3:[]}}} />;
};

export default Info;
