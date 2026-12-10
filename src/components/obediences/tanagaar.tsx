import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Chronicle of the Righteous" sourcePage={25} basicObedience={"Find and observe a mouse or rat from no more than 30 feet away. Continue watching the mouse, unseen, for 100 breaths. Catch the mouse and release it in an area where owls hunt."} basicBenefit={"Gain a +4 sacred bonus on saving throws against effects that would hinder your sight or hearing."} benefitIcons={["def"]} celestial={{simple:{boon1:"**Forest Dweller (Sp)** ‹spell/calm animals› 3/day, ‹spell/eagle eye› 2/day, or ‹spell/deeper darkness› 1/day",icons1:["magic"],boon2:"**Owl's Eye (Su)** You gain darkvision out to a range of 60 feet. If you already have darkvision, increase its range by an additional 60 feet.",icons2:[],boon3:"**Hunter's Edge (Su)** You gain ‹ability/sneak attack› +3d6. This increase to sneak attack damage stacks with sneak attack damage you may have from other sources. Whenever you deal sneak attack damage with a piercing weapon, you deal +2 points of damage per sneak attack die.",icons3:[]}}} />;
};

export default Info;
