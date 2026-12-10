import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={115} basicObedience={"Publicly self-flagellate without acknowledging others' reactions."} basicBenefit={"Gain a +4 profane bonus on saving throws against effects that damage, drain, or penalize ability scores."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/inflict moderate wounds› 2/day",icons1:["magic"],boon2:"‹spell/modify memory› 2/day",icons2:["magic"],boon3:"‹spell/harm› 2/day",icons3:["magic"]}}} type="daemon_harbinger" />;
};

export default Info;
