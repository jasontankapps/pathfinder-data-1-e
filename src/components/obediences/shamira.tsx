import Obediences, {Boons} from '../Obediences';

const common1:Boons = {boon1:"‹spell/Alter Self› 2/day",icons1:["magic"],boon2:"‹spell/Fire Shield› 2/day",icons2:["magic"],boon3:"‹spell/Mass Suggestion› 2/day",icons3:["magic"]};
const Info = () => {
	return <Obediences source="Book of the Damned" sourcePage={125} basicObedience="Engage in sexual acts (either alone or with a partner) in the presence of a sleeping intelligent creature without waking that creature." basicBenefit="Gain a +4 profane bonus on saves against charm effects." benefitIcons={["def"]} fiendish={{simple:common1}} type="nascent_demon_lord" demonic={{simple:{source:"Book of the Damned - Volume 2: Lords of Chaos",sourcePage:39,...common1}}} />;
};

export default Info;
