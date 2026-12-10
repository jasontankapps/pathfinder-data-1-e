import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={131} basicObedience={"Stay perfectly still while whispering sadistic thoughts aloud."} basicBenefit={"Gain a +4 profane bonus on saving throws against compulsions."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/detect thoughts› 2/day",icons1:["magic"],boon2:"‹spell/charm monster› 2/day",icons2:["magic"],boon3:"‹spell/mass suggestion› 2/day",icons3:["magic"]}}} type="rakshasa_immortal" />;
};

export default Info;
