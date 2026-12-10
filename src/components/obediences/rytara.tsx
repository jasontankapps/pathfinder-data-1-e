import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={111} basicObedience={"Think back upon a frightful memory and immerse yourself in growing terror."} basicBenefit={"Gain a +4 profane bonus on saving throws against fear effects."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/arcane sight› 1/day",icons1:["magic"],boon2:"‹spell/phantasmal revenge› 1/day",icons2:["magic"],boon3:"‹spell/weird› 1/day",icons3:["magic"]}}} type="asura_rana" />;
};

export default Info;
