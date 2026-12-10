import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={123} basicObedience={"Weave a fabric of lies glorifying yourself and your malebranche liege, but never name him, instead hinting at glorious truths your faith reveals."} basicBenefit={"Gain a +4 profane bonus on saving throws against language-dependent effects."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/detect thoughts› 2/day",icons1:["magic"],boon2:"‹spell/poison› 2/day",icons2:["magic"],boon3:"‹spell/veil› 2/day",icons3:["magic"]}}} type="malebranche" />;
};

export default Info;
