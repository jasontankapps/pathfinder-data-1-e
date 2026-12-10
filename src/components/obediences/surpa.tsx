import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={131} basicObedience={"Speak the names of one or more individuals who have wronged you or your family and describe how you will one day brutally murder them."} basicBenefit={"Gain a +4 profane bonus on saving throws against fear effects."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/death knell› 2/day",icons1:["magic"],boon2:"‹spell/inflict critical wounds› 2/day",icons2:["magic"],boon3:"‹spell/harm› 2/day",icons3:["magic"]}}} type="rakshasa_immortal" />;
};

export default Info;
