import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={133} basicObedience={"Torment or berate another sentient creature to instill a sense worthlessness."} basicBenefit={"Gain a +4 profane bonus on ‹skill/Intimidate› checks."} benefitIcons={["boost"]} fiendish={{simple:{boon1:"‹spell/death knell› 2/day",icons1:["magic"],boon2:"‹spell/fear› 2/day",icons2:["magic"],boon3:"‹spell/harm› 2/day",icons3:["magic"]}}} type="sahkil_tormentor" />;
};

export default Info;
