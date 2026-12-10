import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={118} basicObedience={"Carve the flesh of a deceased creature into pieces, then reassemble them into a new form."} basicBenefit={"Gain a +4 profane bonus on saving throws against polymorph effects."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹feat/extended› ‹spell/alter self› 1/day",icons1:["magic"],boon2:"‹spell/phase door› 1/day",icons2:["magic"],boon3:"‹spell/shapechange› 1/day",icons3:["magic"]}}} type="infernal_duke" />;
};

export default Info;
