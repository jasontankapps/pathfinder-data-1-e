import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Chronicle of the Righteous" sourcePage={23} basicObedience={"Lay a heavy rope across your shoulders and meditate on the strengths and weaknesses of your true self. Remove the rope and continue to meditate on the feeling of lightness that comes with the loss of an unnecessary burden."} basicBenefit={"Gain a +4 sacred bonus on saving throws against effects that damage, drain, or penalize ability scores."} benefitIcons={["def"]} celestial={{simple:{boon1:"**The Tender's Path (Sp)** ‹spell/remove fear› 3/day, ‹spell/calm emotions› 2/day, or ‹spell/sands of time› 1/day",icons1:["magic"],boon2:"**Elder's Wisdom (Su)** You immediately age into the next ‹rule/age« category›, though you take only the mental bonuses for the next age category and none of the physical penalties. If you are venerable when you receive this boon, gain a +2 sacred bonus to your Wisdom instead.",icons2:[],boon3:"**Liberation (Sp)** You can cast ‹spell/freedom› once per day.",icons3:["magic"]}}} />;
};

export default Info;
