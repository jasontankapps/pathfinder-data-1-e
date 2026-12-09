import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={133} basicObedience={"Pray while performing a false divination for a stranger in which you reveal the person's death."} basicBenefit={"Gain a +1 profane bonus to the DC of your enchantment spells and abilities."} benefitIcons={["boost"]} fiendish={{simple:{boon1:"‹spell/grasping corpse› 2/day",boon2:"‹spell/animate dead› 2/day",boon3:"‹spell/create undead› 2/day"}}} type="sahkil_tormentor" />;
};

export default Info;
