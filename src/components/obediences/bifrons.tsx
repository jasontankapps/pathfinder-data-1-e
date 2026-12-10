import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={118} basicObedience={"Recite a pattern that occurred the previous day that foretells some horrendous doom."} basicBenefit={"Gain a +4 profane bonus on saving throws against curse spells and effects."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/arcane sight› 1/day",icons1:["magic"],boon2:"‹spell/greater scrying› 1/day",icons2:["magic"],boon3:"‹spell/foresight› 1/day",icons3:["magic"]}}} type="infernal_duke" />;
};

export default Info;
