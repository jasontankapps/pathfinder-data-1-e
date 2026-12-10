import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Chronicle of the Righteous" sourcePage={12} basicObedience={"Don a jeweled ring on each finger and strike a practice dummy bare-handed until the impression of the rings is left in your skin."} basicBenefit={"Gain a +4 sacred bonus on grapple checks and to CMD."} benefitIcons={["boost","def"]} celestial={{simple:{boon1:"**Martial Excellence (Sp)** ‹spell/divine favor› 3/day, ‹spell/spiritual weapon› 2/day, or ‹spell/greater magic weapon› 1/day",icons1:["magic"],boon2:"**Strong Arm (Su)** As a <strong className=\"hl\">swift action</strong>, you can ‹misc/increase the damage die› of your weapon by one step for a number of rounds per day equal to your HD. These rounds need not be consecutive.",icons2:[],boon3:"**Falayna's Rings (Su)** Once per day, you can summon a floating array of giant iron rings that provide cover or attack foes, as if you had cast ‹spell/crushing hand›.",icons3:[]}}} />;
};

export default Info;
