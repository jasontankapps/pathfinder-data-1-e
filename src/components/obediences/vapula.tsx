import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={118} basicObedience={"Carve Vapula's symbol onto six coins of different mintings."} basicBenefit={"Gain a +4 profane bonus on ‹skill/Appraise› checks."} benefitIcons={["boost"]} fiendish={{simple:{boon1:"‹spell/arcane sight› 1/day",icons1:["magic"],boon2:"‹spell/plane shift› 1/day",icons2:["magic"],boon3:"‹spell/foresight› 1/day",icons3:["magic"]}}} type="infernal_duke" />;
};

export default Info;
