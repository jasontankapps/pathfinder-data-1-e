import Obediences, {Boons} from '../Obediences';

const common1:Boons = {boon1:"‹spell/Enthrall› 2/day",icons1:["magic"],boon2:"‹spell/Giant Vermin› 2/day",icons2:["magic"],boon3:"‹spell/Mass Suggestion› 2/day",icons3:["magic"]};
const Info = () => {
	return <Obediences source="Book of the Damned" sourcePage={124} basicObedience="Meditate while within a swarm of ants." basicBenefit="Gain a +4 profane bonus on saves against charm effects." benefitIcons={["def"]} fiendish={{simple:common1}} type="nascent_demon_lord" demonic={{simple:{source:"Book of the Damned - Volume 2: Lords of Chaos",sourcePage:38,...common1}}} />;
};

export default Info;
