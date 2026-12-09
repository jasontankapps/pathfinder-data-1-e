import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={118} basicObedience={"Mix any herbal salve or concoction; apply or drink half of it yourself, and burn the other half."} basicBenefit={"Gain a +4 profane bonus on saving throws against poison."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/fireball› 1/day",boon2:"‹spell/animate plants› 1/day",boon3:"‹spell/fiery body› 1/day"}}} type="infernal_duke" />;
};

export default Info;
