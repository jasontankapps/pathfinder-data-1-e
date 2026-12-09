import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={115} basicObedience={"Pray atop a hill at night, preferably during a thunderstorm."} basicBenefit={"Gain a +4 profane bonus on saving throws against lightning effects."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/thunder fire› 2/day",boon2:"‹spell/ball lightning› 2/day",boon3:"‹spell/chain lightning› 2/day"}}} type="daemon_harbinger" />;
};

export default Info;
