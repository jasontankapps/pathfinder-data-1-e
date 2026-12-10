import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Concordance of Rivals" sourcePage={9} basicObedience={"Spend an hour in a dark space barely large enough for you to fit and cast your thoughts out from your body."} basicBenefit={"Gain a +4 insight bonus on ‹skill/Perception› checks to spot portents and traps; this expanded insight also allows you to disable magic traps as if you had the rogue's ‹ability/trapfinding› ability."} benefitIcons={["boost","def","power"]} monitor={{simple:{boon1:"**The Coming Storm (Sp)** ‹spell/doom› 3/day, ‹spell/scare› 2/day, or ‹spell/rain of frogs› 1/day",icons1:["magic"],boon2:"**Insight into Disaster (Ex)** You gain a bonus equal to your Wisdom modifier on initiative checks and Reflex saves.",icons2:[],boon3:"**Call Down the Wrath (Sp)** You can cast ‹feat/extended› ‹spell/control weather› once per day.",icons3:[]}}} />;
};

export default Info;
