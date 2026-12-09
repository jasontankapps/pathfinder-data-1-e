import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={118} basicObedience={"Consume three maggots plucked from a grave."} basicBenefit={"Gain a +4 profane bonus on saves against poison."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/vision of Hell› 1/day",boon2:"‹spell/control undead› 1/day",boon3:"‹spell/soul bind› 1/day"}}} type="infernal_duke" />;
};

export default Info;
