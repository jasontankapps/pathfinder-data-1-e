import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Book of the Damned" sourcePage={124} basicObedience={"Engage in acts of necrophilia."} basicBenefit={"Gain a +4 profane bonus on saves against negative energy effects."} benefitIcons={["def"]} fiendish={{simple:{boon1:"‹spell/Command Undead› 2/day",icons1:["magic"],boon2:"‹spell/Animate Dead› 2/day",icons2:["magic"],boon3:"‹spell/Move Earth› 2/day",icons3:["magic"]}}} type="nascent_demon_lord" demonic={{simple:{source:"Book of the Damned - Volume 2: Lords of Chaos",sourcePage:38,boon1:"‹spell/Command Undead› 2/day",icons1:["magic"],boon2:"‹spell/Animate Dead› 2/day",icons2:["magic"],boon3:"‹spell/Move Earth› 2/day",icons3:["magic"]}}} />;
};

export default Info;
