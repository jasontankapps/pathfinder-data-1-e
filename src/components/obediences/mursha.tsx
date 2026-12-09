import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={131} basicObedience={"Howl prayers to Mursha and pay homage to each of his mighty heads."} basicBenefit={"Gain a +4 profane bonus on saving throws against effects from summoned creatures."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹feat/extended› ‹spell/speak with animals› 2/day",boon2:"‹spell/charm monster› 2/day",boon3:"‹spell/beast shape IV› 2/day"}}} type="rakshasa_immortal" />;
};

export default Info;
