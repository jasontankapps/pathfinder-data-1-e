import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Chronicle of the Righteous" sourcePage={20} basicObedience={"Play a practical joke on an unsuspecting target. If no suitable targets are nearby, write down an original joke and leave it tucked in a place where someone may someday find it."} basicBenefit={"Gain a +4 sacred bonus to AC during surprise rounds, regardless of whether or not you participate in the surprise round."} benefitIcons={["def"]} celestial={{simple:{boon1:"**Prankster (Sp)** ‹spell/lesser confusion› 3/day, ‹spell/invisibility› 2/day, or ‹spell/suggestion› 1/day",icons1:["magic"],boon2:"**Clever Ruse (Sp)** You can cast ‹feat/enlarged› ‹spell/mislead› three times per day. This ability is the equivalent of a 7th-level spell.",icons2:[],boon3:"**Element of Surprise (Su)** Whenever you roll initiative, any allies within 30 feet of you who are also rolling initiative can choose to use the result of your roll instead of theirs. Your allies still add their own modifiers to your roll to calculate their initiative order. Alternatively, you may choose to use another ally's roll instead of your own.",icons3:[]}}} />;
};

export default Info;
