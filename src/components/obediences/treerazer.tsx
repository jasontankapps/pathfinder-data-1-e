import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={125} basicObedience={"Feast on rotting flesh infested with hallucinogenic or poisonous fungus, then meditate upon the harrowing visions they provide."} basicBenefit={"Gain a +4 profane bonus on saving throws against disease and infestations."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/Chill Metal› 2/day",icons1:["magic"],boon2:"‹spell/Ice Storm› 2/day",icons2:["magic"],boon3:"‹spell/Freezing Sphere› 2/day",icons3:["magic"]}}} type="nascent_demon_lord" />;
};

export default Info;
