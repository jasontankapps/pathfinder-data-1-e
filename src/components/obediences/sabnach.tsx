import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={118} basicObedience={"Toss random handfuls of nails, caltrops, or other destructive materials onto ground behind you where you expect others to tread."} basicBenefit={"Gain a +4 profane bonus on ‹skill/Heal› checks to provide first aid."} benefitIcons={["aid"]} fiendish={{simple:{boon1:"‹spell/ray of exhaustion› 1/day",icons1:["magic"],boon2:"‹spell/arcane cannon› 1/day",icons2:["magic"],boon3:"‹spell/clashing rocks› 1/day",icons3:["magic"]}}} type="infernal_duke" />;
};

export default Info;
