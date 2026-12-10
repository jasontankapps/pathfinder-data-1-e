import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={123} basicObedience={"Stand on smoldering coals. Recount how the heat and flames harden your resolve and make you a stronger follower of your liege."} basicBenefit={"Gain a +4 profane bonus on saving throws against fire effects."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/flaming sphere› 2/day",icons1:["magic"],boon2:"‹spell/wall of fire› 2/day",icons2:["magic"],boon3:"‹spell/contagious flame› 2/day",icons3:["magic"]}}} type="malebranche" />;
};

export default Info;
