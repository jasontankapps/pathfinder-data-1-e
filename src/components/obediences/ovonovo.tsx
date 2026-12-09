import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={125} basicObedience={"Allow a shark to bite you and then focus on the pain while floating in seawater."} basicBenefit={"Gain a +4 profane bonus on saves against fear-based effects."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/Wood Shape› 2/day",boon2:"‹spell/Summon Monster IV› (1d3 sharks only) 2/day",boon3:"‹spell/Beast Shape IV› (sharks only) 2/day"}}} type="nascent_demon_lord" demonic={{simple:{source:"Book of the Damned - Volume 2: Lords of Chaos",sourcePage:38,boon1:"‹spell/Wood Shape› 2/day",boon2:"‹spell/Summon Monster IV› (1d3 sharks only) 2/day",boon3:"‹spell/Beast Shape IV› (sharks only) 2/day"}}} />;
};

export default Info;
