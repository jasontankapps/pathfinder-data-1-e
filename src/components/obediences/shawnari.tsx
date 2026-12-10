import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={133} basicObedience={"Pray alone for an hour in a hidden place."} basicBenefit={"Gain a +4 profane bonus on ‹skill/Stealth› checks."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/invisibility› 2/day",icons1:["magic"],boon2:"‹spell/modify memory› 2/day",icons2:["magic"],boon3:"‹spell/repulsion› 2/day",icons3:["magic"]}}} type="sahkil_tormentor" />;
};

export default Info;
