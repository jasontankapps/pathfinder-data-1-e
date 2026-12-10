import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={115} basicObedience={"Drown a warm-blooded animal no smaller than a rat, and then consume the corpse while it still drips with water."} basicBenefit={"Gain a +4 profane bonus on saving throws against disease effects."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/summon swarm› (rats only) 2/day",icons1:["magic"],boon2:"‹spell/vermin shape II› 2/day",icons2:["magic"],boon3:"‹spell/swarm skin› 2/day",icons3:["magic"]}}} type="daemon_harbinger" />;
};

export default Info;
