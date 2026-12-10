import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={123} basicObedience={"Consume rotten or spoiled food, then vomit it up where as many people as possible will find it."} basicBenefit={"Gain a +4 profane bonus on saving throws against disease."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/command undead› 2/day",icons1:["magic"],boon2:"‹spell/animate dead› 2/day",icons2:["magic"],boon3:"‹spell/create undead› 2/day",icons3:["magic"]}}} type="malebranche" />;
};

export default Info;
