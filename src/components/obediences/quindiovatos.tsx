import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={118} basicObedience={"Find a small stretch of land, claim it as your own for the day, and sprinkle bloody gems over its expanse."} basicBenefit={"Gain a +4 profane bonus on saving throws against compulsion effects."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/tongues› 1/day",boon2:"‹spell/wind walk› 1/day",boon3:"‹spell/freedom› 1/day"}}} type="infernal_duke" />;
};

export default Info;
