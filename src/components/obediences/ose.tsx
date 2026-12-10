import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={118} basicObedience={"Replace the internal mechanisms of a clockwork or other mechanical device with tiger claws."} basicBenefit={"Gain a +4 profane bonus on saving throws against mind-affecting effects."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/bestow curse› 1/day",icons1:["magic"],boon2:"‹spell/insanity› 1/day",icons2:["magic"],boon3:"‹spell/overwhelming presence› 1/day",icons3:["magic"]}}} type="infernal_duke" />;
};

export default Info;
