import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={118} basicObedience={"Drown a living creature in any amount of fetid water."} basicBenefit={"Gain a +4 profane bonus on saving throws against divinations."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/water breathing› 1/day",boon2:"‹spell/circle of clarity› 1/day",boon3:"‹spell/weird› 1/day"}}} type="infernal_duke" />;
};

export default Info;
