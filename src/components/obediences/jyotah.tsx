import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={131} basicObedience={"Meditate upon the ecstasy that utter selfishness and determination can bring."} basicBenefit={"Gain a +4 profane bonus on saving throws against mind-affecting effects."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/calm emotions› 2/day",boon2:"‹spell/freedom of movement› 2/day",boon3:"‹spell/banishment› 2/day"}}} type="rakshasa_immortal" />;
};

export default Info;
