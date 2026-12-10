import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={118} basicObedience={"Use your weapon to utterly destroy something fragile."} basicBenefit={"Gain a +4 profane bonus on saving throws against spells and abilities that deal ability damage or drain."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/magic vestment› 1/day",icons1:["magic"],boon2:"‹spell/finger of death› 1/day",icons2:["magic"],boon3:"‹spell/fiery body› 1/day",icons3:["magic"]}}} type="infernal_duke" />;
};

export default Info;
