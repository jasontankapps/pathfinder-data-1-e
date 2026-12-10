import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={115} basicObedience={"Willingly play host to a parasite."} basicBenefit={"Gain a +4 profane bonus on saving throws against disease."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/skinsend› 2/day",icons1:["magic"],boon2:"‹spell/fleshworm infestation› 2/day",icons2:["magic"],boon3:"‹spell/swarm skin› 2/day",icons3:["magic"]}}} type="daemon_harbinger" />;
};

export default Info;
