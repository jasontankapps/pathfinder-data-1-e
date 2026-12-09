import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={115} basicObedience={"Set an occupied building on fire, and watch it burn."} basicBenefit={"Gain a +4 profane bonus on saves against fire effects."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/flaming sphere› 2/day",boon2:"‹spell/wall of fire› 2/day",boon3:"‹spell/contagious flame› 2/day"}}} type="daemon_harbinger" />;
};

export default Info;
