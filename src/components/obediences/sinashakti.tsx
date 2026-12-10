import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Chronicle of the Righteous" sourcePage={24} basicObedience={"Sit cross-legged at dawn and light a candle before your face. Laugh uproariously until the force of your laughter blows out the candle. When you rise, step out with your right foot first."} basicBenefit={"Gain a +4 sacred bonus on saving throws against spells and effects that would hinder your movement speed."} benefitIcons={["def"]} celestial={{simple:{boon1:"**Joyful Step (Sp)** ‹spell/longstrider› 3/day, ‹spell/forest friend› 2/day, or ‹spell/good hope› 1/day",icons1:["magic"],boon2:"**Infectious Joy (Su)** Your delightful demeanor is so contagious that enemies find it hard to resist your charms. The save DC of your mind-affecting effects increases by 1, or by 2 against intelligent foes of the same race as you.",icons2:[],boon3:"**Familiar Journey (Sp)** You can cast ‹spell/word of recall› once per day, except you may target up to six willing creatures within 30 feet to travel with you; these creatures need not be touching you.",icons3:["magic"]}}} />;
};

export default Info;
