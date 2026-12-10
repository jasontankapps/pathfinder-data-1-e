import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={115} basicObedience={"Work on crafting an ever-expanding manifesto of your hatreds and intolerances."} basicBenefit={"Gain a +4 profane bonus on saving throws against conjuration effects."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/death knell› 2/day",icons1:["magic"],boon2:"‹spell/divine power› 2/day",icons2:["magic"],boon3:"‹spell/transformation› 2/day",icons3:["magic"]}}} type="daemon_harbinger" />;
};

export default Info;
