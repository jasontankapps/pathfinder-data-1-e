import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={131} basicObedience={"Filet a slab of raw meat and then eat the slices one by one, being sure to sing while your mouth is full."} basicBenefit={"Gain a +4 profane bonus on saving throws against disease."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/bull's strength› 2/day",boon2:"‹spell/inflict critical wounds› 2/day",boon3:"‹spell/blade barrier› 2/day"}}} type="rakshasa_immortal" />;
};

export default Info;
