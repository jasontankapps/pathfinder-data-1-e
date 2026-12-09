import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={118} basicObedience={"Pray over an unburied corpse."} basicBenefit={"Gain a +4 profane bonus on saving throws against death effects."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/stinking cloud› 1/day",boon2:"‹spell/finger of death› 1/day",boon3:"‹spell/crushing hand› 1/day"}}} type="infernal_duke" />;
};

export default Info;
