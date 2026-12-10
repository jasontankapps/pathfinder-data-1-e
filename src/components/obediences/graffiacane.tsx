import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={123} basicObedience={"Release a cloud of wasps in the midst of a peaceful situation."} basicBenefit={"Gain a +4 profane bonus on saves against spells and effects that would cause the nauseated condition."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/summon swarm› 2/day",icons1:["magic"],boon2:"‹spell/giant vermin› 2/day",icons2:["magic"],boon3:"‹spell/mislead› 2/day",icons3:["magic"]}}} type="malebranche" />;
};

export default Info;
