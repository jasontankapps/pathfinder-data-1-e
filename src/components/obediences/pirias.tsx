import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={118} basicObedience={"Mix a concoction from materials you have on hand, and drink it without considering its effects."} basicBenefit={"Gain a +4 profane bonus on saving throws against poison."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/create drug› 1/day",icons1:["magic"],boon2:"‹spell/caustic eruption› 1/day",icons2:["magic"],boon3:"‹spell/prismatic sphere› 1/day",icons3:["magic"]}}} type="infernal_duke" />;
};

export default Info;
