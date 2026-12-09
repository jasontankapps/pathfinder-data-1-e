import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={124} basicObedience={"Perform a series of cuts upon the flesh while periodically auto-asphyxiating."} basicBenefit={"Gain a +4 profane bonus on all effects linked to slashing damage."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/Spiritual Weapon› 2/day",boon2:"‹spell/Phantasmal Killer› 2/day",boon3:"‹spell/Harm› 2/day"}}} type="nascent_demon_lord" demonic={{simple:{source:"Book of the Damned - Volume 2: Lords of Chaos",sourcePage:38,boon1:"‹spell/Spiritual Weapon› 2/day",boon2:"‹spell/Phantasmal Killer› 2/day",boon3:"‹spell/Harm› 2/day"}}} />;
};

export default Info;
