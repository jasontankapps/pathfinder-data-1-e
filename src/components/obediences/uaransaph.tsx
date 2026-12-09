import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={115} basicObedience={"Shoot a creature from the sky, or push one to its death from a great height."} basicBenefit={"Gain a +4 profane bonus on attack rolls against flying creatures."} benefitIcons={["boost"]} fiendish={{simple:{boon1:"‹spell/create pit› 2/day",boon2:"‹feat/extended› ‹spell/fly› 2/day",boon3:"‹spell/hungry pit› 2/day"}}} type="daemon_harbinger" />;
};

export default Info;
