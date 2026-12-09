import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={115} basicObedience={"Pray over the body of one who died of sickness."} basicBenefit={"Gain a +4 profane bonus on saving throws against death effects."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/death knell› 2/day",boon2:"‹spell/crushing despair› 2/day",boon3:"‹spell/harm› 2/day"}}} type="daemon_harbinger" />;
};

export default Info;
