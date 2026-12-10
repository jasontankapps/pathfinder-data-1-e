import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={118} basicObedience={"Ride your mount at top speed in a circuitous route you repeat three times while scattering bones behind you."} basicBenefit={"Gain a +4 profane bonus on saving throws against spells with the ruse descriptor."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/fly› 1/day",icons1:["magic"],boon2:"‹spell/greater arcane sight› 1/day",icons2:["magic"],boon3:"‹spell/winds of vengeance› 1/day",icons3:["magic"]}}} type="infernal_duke" />;
};

export default Info;
