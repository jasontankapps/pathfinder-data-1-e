import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={123} basicObedience={"Brandish your unholy symbol and recount the tactics you will use to conquer your enemies."} basicBenefit={"Gain a +4 profane bonus on saving throws against mind-affecting effects."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/align weapon› (lawful or evil only) 2/day",icons1:["magic"],boon2:"‹spell/crushing despair› 2/day",icons2:["magic"],boon3:"‹spell/transformation› 2/day",icons3:["magic"]}}} type="malebranche" />;
};

export default Info;
