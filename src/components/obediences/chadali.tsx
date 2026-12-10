import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Chronicle of the Righteous" sourcePage={10} basicObedience={"Deliberately lose yourself in a strange place. If there is nowhere for you to lose yourself, blindfold yourself and wander boldly for 200 steps."} basicBenefit={"Gain a +4 sacred bonus to AC against attacks of opportunity provoked by casting spells or using spell-like abilities."} benefitIcons={["def"]} celestial={{simple:{boon1:"**Confident Step (Sp)** ‹spell/pass without trace› 3/day, ‹spell/aid› 2/day, or ‹spell/protection from energy› 1/day",icons1:["magic"],boon2:"**Serendipitous Reaction (Su)** Three times per day, you can knock aside a ranged attack that would have otherwise hit you, as if you had the ‹feat/Deflect Arrows› feat. You need not be aware of the attack to use this ability. If you already have Deflect Arrows, you may use this feat an unlimited number of times per day, and can use it even if you are unaware of an attack.",icons2:[],boon3:"**Quickstep (Su)** Once per day, when you would be reduced to 0 or fewer hit points for any reason, you can choose to ignore up to 10 points of damage from the attack or effect that so damaged you, possibly putting you back above 0 hit points.",icons3:[]}}} />;
};

export default Info;
