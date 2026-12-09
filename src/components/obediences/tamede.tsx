import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={115} basicObedience={"Feed poisonous mushrooms to a victim, or consume them yourself."} basicBenefit={"Gain a +4 profane bonus on saving throws against poison and disease."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/pox pustules› 2/day",boon2:"‹spell/contagion› 2/day",boon3:"‹spell/harm› 2/day"}}} type="daemon_harbinger" />;
};

export default Info;
