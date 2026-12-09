import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={115} basicObedience={"Meditate while pondering various natural disasters such as earthquakes, mudslides, and wildfires."} basicBenefit={"Gain a +4 profane bonus on saving throws related to natural disasters."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/summon swarm› 2/day",boon2:"‹spell/volcanic storm› 2/day",boon3:"‹spell/summon monster VI› 2/day"}}} type="daemon_harbinger" />;
};

export default Info;
