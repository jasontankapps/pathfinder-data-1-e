import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={118} basicObedience={"Smash a crystal goblet and fling shards upon anyone who steps into your way."} basicBenefit={"Gain a +4 profane bonus to CMD against ‹rule/disarm›, ‹rule/sunder›, and ‹rule/trip› combat maneuvers."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/reckless infatuation› 1/day",icons1:["magic"],boon2:"‹spell/prismatic spray› 1/day",icons2:["magic"],boon3:"‹spell/mage's disjunction› 1/day",icons3:["magic"]}}} type="infernal_duke" />;
};

export default Info;
