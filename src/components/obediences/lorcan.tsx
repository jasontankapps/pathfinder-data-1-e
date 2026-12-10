import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={118} basicObedience={"Chew on pieces of undead flesh."} basicBenefit={"Gain a +4 profane bonus on saves against negative energy effects."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/halt undead› 1/day",icons1:["magic"],boon2:"‹spell/control undead› 1/day",icons2:["magic"],boon3:"‹spell/true resurrection› 1/day",icons3:["magic"]}}} type="infernal_duke" />;
};

export default Info;
