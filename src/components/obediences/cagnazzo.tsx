import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={123} basicObedience={"Swear a lengthy blood oath against an enemy."} basicBenefit={"Gain a +4 profane bonus on saving throws against fear effects."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/death knell› 2/day",boon2:"‹spell/fear› 2/day",boon3:"‹spell/harm› 2/day"}}} type="malebranche" />;
};

export default Info;
