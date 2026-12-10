import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={118} basicObedience={"Lure or chase any quarry, then kill it and pray over the corpse."} basicBenefit={"Gain a +4 profane bonus to AC against attack rolls made to confirm a critical hit against you."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/snare› 1/day",icons1:["magic"],boon2:"‹spell/true seeing› 1/day",icons2:["magic"],boon3:"‹spell/summon nature's ally IX› 1/day",icons3:["magic"]}}} type="infernal_duke" />;
};

export default Info;
