import Obediences from '../Obediences';

const Info = ({deity}:{deity:string}) => {
	return <Obediences deity={deity} source="Chronicle of the Righteous" sourcePage={6} basicObedience={"Recite the Obeisance of Glorious Preservation from memory while weaving a small basket from willow branches and filling the basket with food, money, or other sources of comfort to give to the poor at your next opportunity."} basicBenefit={"Gain a +4 sacred bonus on saving throws against spells that deal non-energy hit point damage."} benefitIcons={["def"]} celestial={{simple:{boon1:"**Comfort of Faith (Sp)** ‹spell/sanctuary› 3/day, ‹spell/align weapon« (law or good only)› 2/day, or ‹spell/magic circle against chaos« or evil› 1/day",icons1:["magic"],boon2:"**Demanding Presence (Sp)** You can cast ‹feat/silenced› ‹spell/dictum› once per day.",icons2:["magic"],boon3:"**Divine Gaze (Su)** Your eyes become the golden eyes of a crow. You gain darkvision out to a range of 60 feet (or, if you already have darkvision, extend your current range by 60 feet). Once per day as a <strong className=\"hl\">standard action</strong>, you can shower yourself and any allies within 30 feet with divine light from your eyes, granting each affected target a +4 sacred bonus to AC, a +4 resistance bonus on all saving throws, and SR 25 for 1 round per HD you possess.",icons3:[]}}} />;
};

export default Info;
