import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Concordance of Rivals" sourcePage={14} basicObedience={"Spend 1 hour systematically diagraming one of your everyday tasks or upcoming projects in painstaking detail and technical language."} basicBenefit={"Gain a +4 sacred or profane bonus on attack rolls to confirm critical hits and on ‹skill/Knowledge (engineering)› checks."} benefitIcons={["boost"]} monitor={{simple:{boon1:"**Discerning Mind (Sp)** ‹spell/identify› 3/day, ‹spell/investigative mind› 2/day, or ‹spell/blink› 1/day",icons1:["magic"],boon2:"**Combat Calculus (Ex)** Three times per day as a <strong className=\"hl\">move action</strong>, you can trace a series of mathematical calculations in the air. The next attack you make before the beginning of your next turn gains the benefits of ‹spell/true strike›, ignores an amount of hardness and damage reduction equal to your Hit Dice, and deals additional damage as though it the weapon had the ‹magic-enh/axiomatic› weapon special ability.",icons2:[],boon3:"**Revise Reality (Sp)** You can cast ‹spell/limited wish› once per day. This ability is equivalent to a 9th-level spell.",icons3:["magic"]}}} />;
};

export default Info;
