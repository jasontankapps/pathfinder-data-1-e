import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={125} basicObedience={"Engage in sexual acts (either alone or with a partner) in the presence of a sleeping intelligent creature without waking that creature."} basicBenefit={"Gain a +4 profane bonus on saves against charm effects."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/Alter Self› 2/day",boon2:"‹spell/Fire Shield› 2/day",boon3:"‹spell/Mass Suggestion› 2/day"}}} type="nascent_demon_lord" demonic={{simple:{source:"Book of the Damned - Volume 2: Lords of Chaos",sourcePage:39,boon1:"‹spell/Alter Self› 2/day",boon2:"‹spell/Fire Shield› 2/day",boon3:"‹spell/Mass Suggestion› 2/day"}}} />;
};

export default Info;
