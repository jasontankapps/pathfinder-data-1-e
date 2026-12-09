import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={131} basicObedience={"Pour a large amount of any sort of blood over your face and let it dry in natural rivulets."} basicBenefit={"Gain a +4 profane bonus on saving throws against pain effects."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/bloodbath› 2/day",boon2:"‹spell/phantasmal killer› 2/day",boon3:"‹spell/harm› 2/day"}}} type="rakshasa_immortal" />;
};

export default Info;
