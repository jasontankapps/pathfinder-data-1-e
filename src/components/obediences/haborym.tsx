import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={118} basicObedience={"Burn a spiderweb while a living creature is entangled inside."} basicBenefit={"Gain a +4 profane bonus on saving throws against effects that deal fire damage."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/slow› 1/day",icons1:["magic"],boon2:"‹spell/delayed blast fireball› 1/day",icons2:["magic"],boon3:"‹spell/imprisonment› 1/day",icons3:["magic"]}}} type="infernal_duke" />;
};

export default Info;
