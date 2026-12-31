import Obediences from '../Obediences';

const Info = () => {
	return <Obediences source="Concordance of Rivals" sourcePage={12} basicObedience="Hear confessions of the dying or spend at least 1 hour burying the dead after a battle. If there are no dying or dead people in the area, spend the hour uttering prayers for the last dead person you encountered." basicBenefit="Gain a +4 insight bonus on saving throws against spells that affect multiple creatures." benefitIcons={["def"]} monitor={{simple:{boon1:"**Ruled by Passion (Sp)** ‹spell/remove fear› 3/day, ‹spell/aid› 2/day, or ‹spell/detect desires› 1/day",icons1:["magic"],boon2:"**Death's Lover (Ex)** You gain ‹skill/Diplomacy› and ‹skill/Sense Motive› as class skills, and you gain a bonus on checks using these skills equal to ‹misc/half› your Hit Dice.",icons2:["boost","skill"],boon3:"**Hands of Death (Su)** Once per day, you can call upon a whirling mass of daggers and swords that functions as a ‹spell/blade barrier›. This effect lasts only 1 round per Hit Die, but you can direct it to move up to 30 feet or reshape itself from a wall to circle once each round as a <strong className=\"hl\">move action</strong>.",icons3:["boost","magic"]}}} />;
};

export default Info;
