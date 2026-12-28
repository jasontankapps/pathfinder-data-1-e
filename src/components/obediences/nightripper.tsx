import Obediences, {Boons} from '../Obediences';

const common1:Boons = {boon1:"‹spell/Spiritual Weapon› 2/day",icons1:["magic"],boon2:"‹spell/Phantasmal Killer› 2/day",icons2:["magic"],boon3:"‹spell/Harm› 2/day",icons3:["magic"]};
const Info = () => {
	return <Obediences source="Book of the Damned" sourcePage={124} basicObedience="Perform a series of cuts upon the flesh while periodically auto-asphyxiating." basicBenefit="Gain a +4 profane bonus on all effects linked to slashing damage." benefitIcons={["def"]} fiendish={{simple:common1}} type="nascent_demon_lord" demonic={{simple:{source:"Book of the Damned - Volume 2: Lords of Chaos",sourcePage:38,...common1}}} />;
};

export default Info;
