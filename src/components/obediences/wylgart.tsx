import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={118} basicObedience={"Pass a binding judgment on the words or deeds of a creature you've recently encountered, perhaps even yourself."} basicBenefit={"Gain a +4 profane bonus on saving throws against compulsions."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/tongues› 1/day",icons1:["magic"],boon2:"‹spell/sequester› 1/day",icons2:["magic"],boon3:"‹spell/power word kill› 1/day",icons3:["magic"]}}} type="infernal_duke" />;
};

export default Info;
