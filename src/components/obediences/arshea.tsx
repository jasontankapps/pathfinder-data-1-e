import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Chronicle of the Righteous" sourcePage={7} basicObedience={"Achieve sexual release by yourself or with one or more partners. Praise the most beautiful aspects of yourself and any partners aloud, and offer a prayer to Arshea while still naked."} basicBenefit={"Gain a +4 sacred bonus on Charisma checks and Charisma-based skill checks when interacting with an intelligent creature who could be sexually attracted to you."} benefitIcons={["boost"]} celestial={{simple:{boon1:"**Arshea's Charmer (Sp)** ‹spell/disguise self› 3/day, ‹spell/mirror image› 2/day, or ‹spell/charm monster› 1/day",icons1:["magic"],boon2:"**Flawless Form (Su)** Gain an armor bonus equal to your Charisma modifier (minimum +1) whenever you wear revealing clothing and no armor.",icons2:[],boon3:"**Liberation (Sp)** You can cast ‹spell/freedom› once per day.",icons3:[]}}} />;
};

export default Info;
