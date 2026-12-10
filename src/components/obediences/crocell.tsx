import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={118} basicObedience={"Dissect a rat or another vermin, and carve the patterns you see in its bared viscera."} basicBenefit={"Gain a +4 profane bonus on saving throws against illusions."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/major image› 1/day",icons1:["magic"],boon2:"‹spell/prismatic spray› 1/day",icons2:["magic"],boon3:"‹spell/world wave› 1/day",icons3:["magic"]}}} type="infernal_duke" />;
};

export default Info;
