import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={127} basicObedience={"While blindfolded, turn your back to the setting sun and concentrate on what the world might be like should the sun fail to rise the next day."} basicBenefit={"Gain a +4 profane bonus on saving throws against blindness and vision-based effects."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/blindness/deafness› 2/day",icons1:["magic"],boon2:"‹spell/greater invisibility› 2/day",icons2:["magic"],boon3:"‹spell/mislead› 2/day",icons3:["magic"]}}} type="oni_daimyo" />;
};

export default Info;
