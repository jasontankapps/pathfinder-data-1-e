import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Chronicle of the Righteous" sourcePage={6} basicObedience={"Pray while holding a heavy shield over your head for an hour."} basicBenefit={"Gain a +4 sacred bonus on Strength checks and Strength-based skill checks."} benefitIcons={["boost"]} celestial={{simple:{boon1:"**Divine Defense (Sp)** ‹spell/shield of faith› 3/day, ‹spell/shield other› 2/day, or ‹spell/magic vestment› 1/day",icons1:["magic"],boon2:"**Greaves of Gold (Su)** You gain a +10 sacred bonus to your CMD when an opponent attempts to ‹rule/bull rush› you. You may always attempt attacks of opportunity when a creature attempts to bull rush you, even if your opponent has the ‹feat/Improved Bull Rush› feat or a similar ability. In addition, you may attempt an attack of opportunity whenever a charging opponent enters a space you threaten.",icons2:[],boon3:"**Living Aurum (Sp)** You can cast ‹spell/iron body› once per day. Instead of iron, though, your body is transformed into living gold. In addition, you gain SR equal to 11 + your HD against spells cast by evil creatures while under the effect of this spell-like ability.",icons3:["def","magic"]}}} />;
};

export default Info;
