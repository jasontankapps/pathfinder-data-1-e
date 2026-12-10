import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={118} basicObedience={"Mix volatile chemicals together, smash them at your feet, and pray."} basicBenefit={"Gain a +4 profane bonus on saving throws against disease and poisons."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/haste› 1/day",icons1:["magic"],boon2:"‹spell/epidemic› 1/day",icons2:["magic"],boon3:"‹spell/transmute blood to acid› 1/day",icons3:["magic"]}}} type="infernal_duke" />;
};

export default Info;
