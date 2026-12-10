import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={118} basicObedience={"Slice slivers of flesh from a living creature, and consume them one by one."} basicBenefit={"Gain a +4 profane bonus on saves against effects that cause the nauseated condition."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/ray of exhaustion› 1/day",icons1:["magic"],boon2:"‹spell/waves of exhaustion› 1/day",icons2:["magic"],boon3:"‹spell/storm of vengeance› 1/day",icons3:["magic"]}}} type="infernal_duke" />;
};

export default Info;
