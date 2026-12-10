import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={125} basicObedience={"Meditate while carving complex runes into the flesh of a frozen creature, or while naked in freezing environs."} basicBenefit={"Gain a +4 profane bonus on saving throws against cold effects."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/Chill Metal› 2/day",icons1:["magic"],boon2:"‹spell/Ice Storm› 2/day",icons2:["magic"],boon3:"‹spell/Freezing Sphere› 2/day",icons3:["magic"]}}} type="nascent_demon_lord" demonic={{simple:{source:"Book of the Damned - Volume 2: Lords of Chaos",sourcePage:39,boon1:"‹spell/Chill Metal› 2/day",icons1:["magic"],boon2:"‹spell/Ice Storm› 2/day",icons2:["magic"],boon3:"‹spell/Freezing Sphere› 2/day",icons3:["magic"]}}} />;
};

export default Info;
