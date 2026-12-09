import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={131} basicObedience={"Speak honeyed words into a righteous creature's ear with the intent of poisoning its virtue with your evil."} basicBenefit={"Gain a +4 profane bonus on saving throws against good-aligned effects."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/misdirection› 2/day",boon2:"‹spell/greater invisibility› 2/day",boon3:"‹spell/mislead› 2/day"}}} type="rakshasa_immortal" />;
};

export default Info;
